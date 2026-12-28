# DevNotes

Notes app for developers. The UI is in Czech.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, ESLint, Prettier.

## Getting started

Requires Node 26 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | What it does                   |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Start the dev server           |
| `npm run build`        | Build for production           |
| `npm run start`        | Run the production build       |
| `npm run lint`         | Check code with ESLint         |
| `npm run typecheck`    | Check types with TypeScript    |
| `npm run format`       | Format all files with Prettier |
| `npm run format:check` | Check formatting with Prettier |

## Database (Neon + Drizzle)

The app still reads notebooks and notes from mock data. The database connection is used for the connection check and for migrations only.

### Environment variables

Create `.env.local` in the project root (Git ignores it) with two variables:

| Variable                | What it is for                                                |
| ----------------------- | ------------------------------------------------------------- |
| `DATABASE_URL`          | Pooled connection string, used by the app for queries         |
| `DATABASE_URL_UNPOOLED` | Direct (unpooled) connection string, used by Drizzle Kit only |

Copy both from Neon Console → **Connect** for your development branch and the `devnotes` database (turn off **Connection pooling** for the unpooled one). Never share the real values in chat, issues or PRs.

### Check the connection

```bash
node --env-file=.env.local scripts/check-database.mts
```

Expected output: `devnotes: connection_ok = 1`

### Migrations

| Command                    | What it does                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| `npx drizzle-kit generate` | Only creates a SQL migration file in `drizzle/`. It does not touch the database            |
| `npx drizzle-kit migrate`  | Runs pending migrations in the database and records them in `drizzle.__drizzle_migrations` |

To confirm a migration was applied, run this in the Neon SQL Editor on the same branch and database:

```sql
SELECT count(*) FROM drizzle.__drizzle_migrations;
```

Running `migrate` again does not add a new row.

## AI agents

Rules for AI coding agents are in [AGENTS.md](AGENTS.md).
