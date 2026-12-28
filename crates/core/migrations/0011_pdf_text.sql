-- The text of each PDF, so a search finds words that are only inside the paper. A row exists
-- once an attachment has been read (an empty body means nothing could be extracted); the
-- attachments without a row are the ones still to index.
CREATE TABLE attachment_text(
  attachment_id INTEGER PRIMARY KEY REFERENCES attachments(id) ON DELETE CASCADE,
  body TEXT NOT NULL
);

CREATE VIRTUAL TABLE attachment_text_fts USING fts5(
  body,
  content = 'attachment_text',
  content_rowid = 'attachment_id',
  tokenize = 'unicode61 remove_diacritics 2'
);

CREATE TRIGGER attachment_text_ai AFTER INSERT ON attachment_text BEGIN
  INSERT INTO attachment_text_fts(rowid, body) VALUES (new.attachment_id, new.body);
END;
CREATE TRIGGER attachment_text_ad AFTER DELETE ON attachment_text BEGIN
  INSERT INTO attachment_text_fts(attachment_text_fts, rowid, body) VALUES ('delete', old.attachment_id, old.body);
END;
CREATE TRIGGER attachment_text_au AFTER UPDATE ON attachment_text BEGIN
  INSERT INTO attachment_text_fts(attachment_text_fts, rowid, body) VALUES ('delete', old.attachment_id, old.body);
  INSERT INTO attachment_text_fts(rowid, body) VALUES (new.attachment_id, new.body);
END;
