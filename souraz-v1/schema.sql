CREATE TABLE IF NOT EXISTS rfqs (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 reference TEXT NOT NULL UNIQUE,
 name TEXT NOT NULL,
 email TEXT NOT NULL,
 company TEXT,
 country TEXT NOT NULL,
 category TEXT NOT NULL,
 product TEXT NOT NULL,
 product_url TEXT,
 quantity TEXT,
 budget TEXT,
 timeline TEXT,
 details TEXT,
 attachments TEXT,
 created_at TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'new'
);
CREATE INDEX IF NOT EXISTS idx_rfqs_created_at ON rfqs(created_at);
CREATE INDEX IF NOT EXISTS idx_rfqs_email ON rfqs(email);
