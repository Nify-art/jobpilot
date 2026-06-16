# Memory — Database Schema & Storage Configuration

Last updated: 2026-06-16T20:22:00+01:00

## What was built

- **Database DDL Schema:** Created `supabase/migrations/04_db_schema.sql` defining `profiles`, `agent_runs`, `jobs`, and `agent_logs` tables.
- **Trigger & Function:** Set up an automatic trigger to update the `updated_at` timestamp on modifications to `profiles`.
- **Row-Level Security (RLS):** Configured RLS policies for all tables, restricting row queries and writes using `auth.uid()`.
- **Performance Indexes:** Built B-tree indexes for all foreign keys (`user_id`, `run_id`).
- **Private Storage Bucket:** Initialized the private `resumes` bucket inside InsForge to store candidates' PDF files.
- **Administrative Deployment:** Built a Node setup script (`scripts/setup-db.js`) to apply the schema DDL and provision storage buckets, which was executed and cleaned up along with the verification scripts to secure credentials.

## Decisions made

- **API-based DDL execution:** Due to lack of CLI migration tools, wrote a custom JS script targeting the InsForge raw SQL endpoint (`/api/database/advance/rawsql`) with the service API key.
- **Verification via Metadata APIs:** Queried the tables status and bucket properties programmatically to ensure RLS is correctly enforced and storage matches standard specifications.
- **Strict cleanup of credentials:** Removed setup and verification files containing administrative keys from the workspace immediately after verification.

## Problems solved

- **Node fetch in CLI:** Handled deprecation of external HTTP libraries in Node 24 by using native global `fetch()` instead.
- **PK mapping validation:** Verified the `auth.uid()` function exists on the schema to establish secure RLS criteria.

## Current state

- The database tables, schemas, RLS rules, triggers, indexes, and storage bucket are fully functional in InsForge.
- Next.js development server builds with zero typescript/lint errors.
- Phase 1 (Foundation) has been successfully finalized.

## Next session starts with

- **05 Profile Page — Full UI:** Building the profile configuration layout, form fields, completion indicator, and resume upload container with mock data.

## Open questions

*None.*
