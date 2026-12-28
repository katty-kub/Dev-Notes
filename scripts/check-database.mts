import * as neonHttp from 'drizzle-orm/neon-http'

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  console.error('DATABASE_URL is missing')
  process.exit(1)
}

try {
  const db = neonHttp.drizzle(databaseUrl)
  const { rows } = await db.execute(
    'SELECT current_database() AS database_name, 1 AS connection_ok',
  )

  if (rows[0]?.database_name !== 'devnotes' || rows[0]?.connection_ok !== 1) {
    throw new Error('Unexpected database or query result')
  }

  process.stdout.write('devnotes: connection_ok = 1\n')
} catch {
  console.error('Neon connection check failed. Verify DATABASE_URL in .env.local.')
  process.exitCode = 1
}
