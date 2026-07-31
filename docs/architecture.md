# Architecture recommendation

- **Next.js 15 + React 19 + TypeScript:** App Router, streaming server rendering, and route-level code splitting. Keep language preferences in a tiny client context (or Zustand with persistence) so toggles update visible cards immediately.
- **PostgreSQL + Prisma:** UTF-8 native storage, normalized lexical/sense records, `pg_trgm` and full-text indexes for search, and object storage/CDN URLs for audio rather than database blobs.
- **Vercel:** Edge caching for static curriculum/media metadata, serverless API routes for SRS writes, and Vercel Blob or S3/R2 for MP3/Opus assets. Use signed URLs for licensed recordings.
- **Typography:** Subset Noto Sans TC, Noto Serif TC (Songti-style), and a licensed KaiTi-compatible handwriting face by Unicode range. Preload only the active UI subset; use `font-display: swap` and measure real LCP via Vercel Speed Insights.
- **SRS:** Store FSRS-style stability/difficulty parameters on `ReviewCard`, schedule a due timestamp transactionally after every recall rating, and keep the scheduler pure/testable.

## Curriculum mapping

Use `CurriculumPlacement` rather than forcing equivalence: Mandarin stores HSK 1–9; Taiwanese Hokkien stores MOE A/B/C. The presentation layer maps each MOE band to UI ranges (A → HSK 1–3, B → 4–6, C → 7–9) while preserving the authoritative source standard.

## Notes on linguistic correctness

Character conversion is sense-specific: one simplified character can map to several traditional forms. Store the selected form on each sense, not in a global conversion table. Likewise, tone sandhi must be marked from a parsed syntactic/lexical phrase boundary; the demo component receives explicit base/spoken syllables, which protects exceptions and the 8-tone inventory.
