import * as fs from 'node:fs'
import * as process from 'node:process'
import * as drizzleKit from 'drizzle-kit'

if (fs.existsSync('.env.local')) {
  process.loadEnvFile('.env.local')
}

const migrationUrl = process.env.DATABASE_URL_UNPOOLED

export default drizzleKit.defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  ...(migrationUrl ? { dbCredentials: { url: migrationUrl } } : {}),
})
