# LearnChi

LearnChi teaches practical Mandarin and Filipino-Chinese Hokkien. The Mandarin path includes 67 original HSK 1–9 scenarios, with business and travel practice at every level. Each lesson has vocabulary and flashcards, a language pattern, a model dialogue, two listening questions, a reading task, a lesson check, and a three-turn simulation. In simulations, learners use a fictional reference such as a booking, quotation, or packing slip, respond to the other person, and retry after a clarification. A final prompt changes the situation so they can formulate a new reply. Learners can switch between Simplified and Traditional characters and between Pinyin and Zhuyin. Audio uses the browser's Mandarin speech synthesis.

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

The Mandarin path draws on the tasks, topics, vocabulary, and grammar of the **November 2025 HSK 3.0 examination syllabus**. The official cumulative targets for HSK 1–6 are 300, 500, 1,000, 2,000, 3,600, and 5,400 entries. The joint HSK 7–9 exam has one shared syllabus with 11,000 cumulative entries. LearnChi groups advanced scenarios into three practice tiers. It teaches selected vocabulary in context, with additional terms useful for each scenario. Dialogues, passages, and exercises are original practice material.

- [Chinese Testing International HSK 3.0 syllabus and level references](https://www.chinesetest.cn/syllabus)
- [Chinese Testing International HSK 3.0 competency profile](https://hsk.cn-bj.ufileos.com/3.0/HSK3.0%E8%80%83%E8%AF%95%E8%83%BD%E5%8A%9B%E6%8F%8F%E8%BF%B0.pdf)
- [Chinese Testing International Business Chinese Test A task descriptions](https://www.chinesetest.cn/userfiles/upload/1418807632666.pdf) informed the work scenarios.
- [Chinese Testing International Business Chinese Test B task descriptions](https://www.chinesetest.cn/userfiles/upload/1418807904263.pdf) informed the advanced work scenarios and documents.
- [Official joint HSK 7–9 exam](https://www.chinesetest.cn/HSK/7-9?lang=en)
- [University of Oxford Elementary Chinese Grammar](https://www.ctcfl.ox.ac.uk/media/pages/pdf/lang-work_grammar-database_grammar-database-for-hard-copy.pdf) provided a cross-check for common patterns.
- [China Railway ticketing FAQ](https://www.12306.cn/en/faq.html?item=1) and [Air China conditions of carriage](https://webresource.airchina.com.cn/en-US/content/trans_conditions/dcpb/?hySource=airchina-pc) provided examples of the details travelers confirm at a ticket counter and a transfer desk.
- [Columbia University procurement receiving policy](https://universitypolicies.columbia.edu/content/procurement-receiving-policy) informed the packing-slip and shortage-report examples.
- The [University of Virginia sample purchase order](https://suppliers.uvafinance.virginia.edu/sites/uvafinance/files/2022-01/SampleUVAPO_v3.pdf) and [Hong Kong Polytechnic University purchase order terms](https://www.polyu.edu.hk/fo/docdrive/Suppliers_and_Visitors/Purchasing_Policy_and_Information/PO_Term.pdf?t=0) informed the supplier-document and invoice reconciliation exercises.

The Mandarin content lives in `src/lib/hsk/`. Each level file contains both character forms, pronunciation guides, and answer keys. The corresponding interaction file is keyed by lesson ID. Keep audio scripts in Simplified Mandarin for the browser's `zh-CN` voice. When adding a simulation, give the learner a concrete constraint and enough information to make each decision. Write the clarification the other person would actually ask and the outcome that follows when the learner resolves it.
