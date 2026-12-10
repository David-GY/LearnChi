# LearnChi

LearnChi teaches practical Mandarin and Filipino-Chinese Hokkien. The HSK 1–4 Mandarin path includes 24 original scenarios for work, daily life, and travel. Each scenario has vocabulary and flashcards, a grammar pattern, a model dialogue, role-play, two listening questions, a reading task, and a lesson check. Learners can switch between Simplified and Traditional characters and between Pinyin and Zhuyin. Listening uses the browser's Mandarin speech synthesis.

## Run locally

Install Node.js 22 or 24 and pnpm, then run:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The current learning interface runs without a database. The Prisma schema describes an optional data layer and needs a `DATABASE_URL` for migrations.

## Check a change

```sh
pnpm test
pnpm lint
pnpm build
```

## Curriculum references

The HSK 1–4 path follows the tasks, topics, vocabulary, and grammar of the **November 2025 HSK 3.0 examination syllabus**. The official cumulative targets are 300, 500, 1,000, and 2,000 vocabulary entries. LearnChi teaches selected vocabulary in context and labels higher-level and scenario-specific flashcards. Dialogue, passages, and exercises are original practice material.

- [Chinese Testing International HSK 3.0 syllabus and level references](https://www.chinesetest.cn/syllabus)
- [Chinese Testing International HSK 3.0 competency profile](https://hsk.cn-bj.ufileos.com/3.0/HSK3.0%E8%80%83%E8%AF%95%E8%83%BD%E5%8A%9B%E6%8F%8F%E8%BF%B0.pdf)
- [Chinese Testing International Business Chinese Test A task descriptions](https://www.chinesetest.cn/userfiles/upload/1418807632666.pdf) informed the work scenarios.
- [University of Oxford Elementary Chinese Grammar](https://www.ctcfl.ox.ac.uk/media/pages/pdf/lang-work_grammar-database_grammar-database-for-hard-copy.pdf) provided a cross-check for common patterns.

The authored HSK 1–4 content lives in `src/lib/hsk/`. Each level file contains both character forms, pronunciation guides, and answer keys. Keep audio scripts in Simplified Mandarin for the browser's `zh-CN` voice. When adding an exercise, include plausible distractors and an explanation that points to the detail or grammar that resolves it.
