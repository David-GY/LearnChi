# Lingua Taiwan

A production-oriented starting point for a Mandarin + Taiwanese Hokkien learning app.

## Run

1. Install Node 20+ and pnpm.
2. Run `pnpm install` and then `pnpm test`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` before Prisma commands.

The initial implementation is in `src/components/WordCard.tsx`; its linguistic and global-toggle tests are in `src/components/WordCard.test.tsx`. The normalized database model is in `prisma/schema.prisma`.

## Deliberate boundaries

- A production tone-sandhi service requires an MOE-reviewed lexicon and syntactic segmentation; this component displays parser output safely.
- Browser unit tests cannot prove real-device LCP or 60 FPS. Add Playwright + Web Vitals/Speed Insights and mobile-device performance CI before release.
