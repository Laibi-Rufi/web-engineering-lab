# Web Engineering Lab 09

This Next.js subproject stores office-hours data in PGlite and uses Drizzle for queries and migrations.

## Run locally

From the `web` folder:

```sh
npm ci
npx drizzle-kit migrate
npx tsx scripts/seed.mts
npx tsx scripts/break-rules.mts
npx tsx scripts/book.mts
npx tsx scripts/explain.mts
npx tsx scripts/n-plus-one.mts
npm run dev
```

Open http://localhost:3000/office-hours. Stop the development server before running any database script. PGlite uses the local `data/pgdata` directory and only one process should open it at a time.

The checked-in migrations already include the feedback index. To reproduce the before-index plan on a fresh database, run the explain script after applying only the initial migration and before applying the second migration. The measured plans are in [DB-NOTES.md](DB-NOTES.md).

## Verification

```sh
npm run typecheck
npm run build
```

The Office Hours screenshot is in [evidence/office-hours.jpg](evidence/office-hours.jpg). The database files are local and excluded from Git.
