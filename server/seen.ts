import type { PluginContext } from '@hodi-app/plugin-sdk/server'

type Database = PluginContext['db']

// When the server's admin last opened Serveur › Signalements: the articles a profile reported after it are new to
// them, and counted beside the section's name. What Hodi spots alone is not counted: nobody waits on it.
const seenAt = (db: Database) => Number(db.query('SELECT at FROM plugin_diagnostic_seen WHERE id = 1')[0]?.at ?? 0)

export const markSeen = (db: Database, now: number) =>
  db.run('INSERT OR REPLACE INTO plugin_diagnostic_seen (id, at) VALUES (1, ?)', [now])

export const unseenArticles = (db: Database) =>
  Number(
    db.query(
      'SELECT COUNT(DISTINCT article_id) AS count FROM plugin_diagnostic_reports WHERE auto = 0 AND created_at > ?',
      [seenAt(db)]
    )[0]?.count ?? 0
  )
