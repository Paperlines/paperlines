//! Reads the text of PDFs for the search index (`core::fulltext` keeps what was read).
//! The app reads in the background (`read` without the database lock, then `core::fulltext::save`);
//! the CLI calls `index` and waits.
use crate::Library;
use paperlines_core::attachments::stored_path;
use paperlines_core::fulltext::{self, Pending, Progress};
use paperlines_core::Result;
use std::path::Path;

/// The text of one stored PDF. A file that is missing or unreadable gives an empty text, which
/// still marks it as done so it isn't tried at every start.
pub fn read(pdfs: &Path, p: &Pending) -> String {
    paperlines_import::pdf::full_text(&stored_path(pdfs, &p.hash)).unwrap_or_default()
}

/// Reads and stores up to `limit` PDFs that aren't indexed yet; returns how many it did.
pub fn index(lib: &mut Library, limit: usize, mut each: impl FnMut(&Progress)) -> Result<usize> {
    let todo = fulltext::pending(&lib.db.conn, limit)?;
    for p in &todo {
        let body = read(&lib.paths.pdfs, p);
        lib.db.tx(|c| fulltext::save(c, p.attachment_id, &body))?;
        each(&fulltext::progress(&lib.db.conn)?);
    }
    Ok(todo.len())
}
