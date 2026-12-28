//! The text inside PDFs, stored so search can look in it (`attachment_text`, migration 0011).
//! Extracting the text is the importer's job; this module only keeps track of what is indexed.
use crate::Result;
use rusqlite::{params, Connection};

/// A PDF whose text has not been read yet.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Pending {
    pub attachment_id: i64,
    pub hash: String,
}

/// Up to `limit` PDFs of papers that are not in the Trash and have no text row yet, newest first.
pub fn pending(conn: &Connection, limit: usize) -> Result<Vec<Pending>> {
    let mut stmt = conn.prepare(
        "SELECT a.id, a.content_hash FROM attachments a JOIN items i ON i.id = a.item_id
         WHERE a.kind = 'pdf' AND i.deleted_at IS NULL
           AND NOT EXISTS (SELECT 1 FROM attachment_text t WHERE t.attachment_id = a.id)
         ORDER BY a.id DESC LIMIT ?1",
    )?;
    let rows = stmt.query_map([limit as i64], |r| {
        Ok(Pending {
            attachment_id: r.get(0)?,
            hash: r.get(1)?,
        })
    })?;
    Ok(rows.collect::<std::result::Result<_, _>>()?)
}

/// Stores a PDF's text (empty when none could be read, so it isn't tried again).
pub fn save(conn: &Connection, attachment_id: i64, body: &str) -> Result<()> {
    conn.execute(
        "INSERT INTO attachment_text(attachment_id, body) VALUES (?1, ?2)
         ON CONFLICT(attachment_id) DO UPDATE SET body = excluded.body",
        params![attachment_id, body],
    )?;
    Ok(())
}

/// Forgets all stored text, so every PDF is read again.
pub fn clear(conn: &Connection) -> Result<()> {
    conn.execute("DELETE FROM attachment_text", [])?;
    Ok(())
}

/// How far indexing has got.
#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Serialize)]
pub struct Progress {
    /// PDFs whose text is searchable.
    pub indexed: usize,
    /// PDFs in the library (outside the Trash).
    pub total: usize,
}

pub fn progress(conn: &Connection) -> Result<Progress> {
    let n = |sql: &str| -> Result<usize> { Ok(conn.query_row(sql, [], |r| r.get::<_, i64>(0))? as usize) };
    let total = n("SELECT count(*) FROM attachments a JOIN items i ON i.id = a.item_id
                   WHERE a.kind = 'pdf' AND i.deleted_at IS NULL")?;
    let indexed = n("SELECT count(*) FROM attachments a JOIN items i ON i.id = a.item_id
                     JOIN attachment_text t ON t.attachment_id = a.id
                     WHERE a.kind = 'pdf' AND i.deleted_at IS NULL")?;
    Ok(Progress { indexed, total })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::db::Db;

    fn db_with_pdf() -> (Db, i64) {
        let mut db = Db::open_in_memory().unwrap();
        let item = db
            .tx(|c| {
                crate::items::insert_item(
                    c,
                    &crate::model::ItemInput {
                        title: "A".into(),
                        ..Default::default()
                    },
                )
            })
            .unwrap();
        db.conn
            .execute(
                "INSERT INTO attachments(item_id, kind, content_hash) VALUES (?1, 'pdf', 'abc')",
                [item],
            )
            .unwrap();
        let att = db.conn.last_insert_rowid();
        (db, att)
    }

    #[test]
    fn pending_until_saved_and_index_follows_the_text() {
        let (db, att) = db_with_pdf();
        assert_eq!(pending(&db.conn, 10).unwrap().len(), 1);
        assert_eq!(progress(&db.conn).unwrap(), Progress { indexed: 0, total: 1 });
        save(&db.conn, att, "the quick brown fox").unwrap();
        assert!(pending(&db.conn, 10).unwrap().is_empty());
        assert_eq!(progress(&db.conn).unwrap(), Progress { indexed: 1, total: 1 });
        let hit = |q: &str| -> i64 {
            db.conn
                .query_row(
                    "SELECT count(*) FROM attachment_text_fts WHERE attachment_text_fts MATCH ?1",
                    [q],
                    |r| r.get(0),
                )
                .unwrap()
        };
        assert_eq!(hit("brown"), 1);
        // replacing the text replaces the index entry
        save(&db.conn, att, "lazy dog").unwrap();
        assert_eq!(hit("brown"), 0);
        assert_eq!(hit("lazy"), 1);
        // deleting the PDF removes it
        db.conn.execute("DELETE FROM attachments", []).unwrap();
        assert_eq!(hit("lazy"), 0);
    }

    #[test]
    fn trashed_papers_are_not_pending() {
        let (db, _) = db_with_pdf();
        db.conn
            .execute("UPDATE items SET deleted_at = '2026-01-01'", [])
            .unwrap();
        assert!(pending(&db.conn, 10).unwrap().is_empty());
    }
}
