/**
 * Progress store backed by Cloudflare D1.
 * The table is created on first use, so no migration step is needed.
 */

const SCHEMA = `CREATE TABLE IF NOT EXISTS progress (
  id TEXT PRIMARY KEY,
  state TEXT NOT NULL,
  updated_at INTEGER NOT NULL
)`;

let schemaReady = null;

function ensureSchema(db) {
  schemaReady ??= db.prepare(SCHEMA).run().catch((cause) => {
    schemaReady = null; // retry on the next request
    throw cause;
  });
  return schemaReady;
}

export function createD1Store(db) {
  return {
    async get(id) {
      await ensureSchema(db);
      const row = await db.prepare('SELECT state, updated_at FROM progress WHERE id = ?').bind(id).first();
      return row ? { state: row.state, updatedAt: row.updated_at } : null;
    },
    async put(id, state, updatedAt) {
      await ensureSchema(db);
      await db
        .prepare(
          `INSERT INTO progress (id, state, updated_at) VALUES (?1, ?2, ?3)
           ON CONFLICT(id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`,
        )
        .bind(id, state, updatedAt)
        .run();
    },
  };
}
