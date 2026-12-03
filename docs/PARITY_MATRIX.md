# Provisional parity matrix
Derived from canonical FEATURE_INVENTORY.json. Scoped tests are not acceptance. Independent visual parity unknown.

| ID | Capability | Status | Evidence | Next action |
|---|---|---|---|---|
| F001 | Homepage | TESTED | CI local browser | Independent visual comparison |
| F002 | Catalog search | TESTED | CI local browser | Difficulty filters and full subject availability |
| F003 | Learning paths | PARTIALLY IMPLEMENTED | Catalog and journey references tested | Complete all path curriculum and verify all journeys |
| F004 | Course deep links | TESTED | CI local browser | Direct route negative tests |
| F005 | Python course | TESTED | CI runtime and route count | Learning objectives and complete concept parity audit |
| F006 | Python field guides | TESTED | CI 8 passed | Verify gating and content |
| F007 | Python challenge packs | TESTED | CI 8 passed | Verify all solutions and negative cases |
| F008 | SQL course | TESTED | CI 7: 27 SQL reference solutions | Tutorials, supplements and semantic review |
| F009 | JavaScript course | PARTIALLY IMPLEMENTED | CI 9 and 10: 24 new JS solutions passed, 32 total lessons | Implement DOM/events and guided projects; verify full source parity. |
| F010 | HTML/CSS classroom | TESTED | CI 9 and 10: 36 HTML/CSS reference solutions, responsive media-query checks and script removal in Chromium | Independently audit remaining learning objectives and visual parity. |
| F011 | Other language runtimes | NOT STARTED | None | Choose isolated runtime with quotas |
| F012 | Editor text input | TESTED | CI draft reload | Syntax highlight, line numbers, keyboard accessibility |
| F013 | Run code | TESTED | CI Python, JS and SQL runtime | Verify timeout and cross-browser |
| F014 | Submit code | TESTED | CI reference and wrong answer tests | Trusted server assessment and anti-tamper |
| F015 | Reset code | IMPLEMENTED | Code present | Dedicated browser regression |
| F016 | Hints | IMPLEMENTED | Code present | Dedicated browser and content test |
| F017 | Next lesson | IMPLEMENTED | Code present | Dedicated navigation test |
| F018 | Output/errors | TESTED | CI syntax and wrong result tests | Resource limits and structured result tables |
| F019 | Input/stdin | NOT STARTED | None | Define stdin contracts and input controls |
| F020 | Review filtering | TESTED | CI 8 passed | Verify all filters and empty state |
| F021 | Daily challenge | NOT STARTED | None | Implement original archive and rules |
| F022 | Leaderboard | NOT STARTED | None | Trusted grading and identity required |
| F023 | Project catalog | TESTED | CI browser navigation | Expand guided tutorial collection |
| F024 | Checkpoint gating | TESTED | CI locked and submit journey | Server enforcement |
| F025 | Final gating | TESTED | CI unit gate test | Browser final submission and server enforcement |
| F026 | Project assessment | TESTED | CI five reference solutions | Add richer project rubrics and reviews |
| F027 | Project tutorials | PARTIALLY IMPLEMENTED | Five project prompts | Expand step-by-step library and search |
| F028 | File tabs | IMPLEMENTED | Code present | Dedicated tab persistence tests |
| F029 | Live preview | TESTED | CI preview heading | Cross-browser and security probes |
| F030 | File CRUD and folders | NOT STARTED | None | Virtual file system and validation |
| F031 | Project snapshots | NOT STARTED | None | Durable storage and history |
| F032 | Publishing and remix | NOT STARTED | None | Hosting origin and permissions |
| F033 | Local XP | TESTED | CI duplicate award test | Server transaction and abuse protection |
| F034 | Chapter badges | TESTED | Project progression unit tests | Cross-device persistence |
| F035 | Streaks | NOT STARTED | None | Persist daily activity |
| F036 | Avatar customization | NOT STARTED | None | Design asset set and preferences |
| F037 | Registration/login/logout | PARTIALLY IMPLEMENTED | CI 10: PGlite schema and account lifecycle tests passed; live API status ready:false and session HTTP 503; account browser regression added | Verify browser regression, provision approved isolated DB, migrate, configure preview, test live. |
| F038 | Session and role controls | PARTIALLY IMPLEMENTED | CI 10: PGlite schema and account lifecycle tests passed; live API status ready:false and session HTTP 503; account browser regression added | Verify browser regression, provision approved isolated DB, migrate, configure preview, test live. |
| F039 | Database and migrations | PARTIALLY IMPLEMENTED | CI 10: PGlite schema and account lifecycle tests passed; live API status ready:false and session HTTP 503; account browser regression added | Verify browser regression, provision approved isolated DB, migrate, configure preview, test live. |
| F040 | Cross-device sync | PARTIALLY IMPLEMENTED | CI 10: PGlite schema and account lifecycle tests passed; live API status ready:false and session HTTP 503; account browser regression added | Verify browser regression, provision approved isolated DB, migrate, configure preview, test live. |
| F041 | Contextual tutoring | NOT STARTED | None | Approved model service and budget |
| F042 | Community discussions | NOT STARTED | None | Auth, data, moderation |
| F043 | Project showcases/events | NOT STARTED | None | Project publishing and roles |
| F044 | Mentor reviews | NOT STARTED | None | Review queue and roles |
| F045 | Credentials | NOT STARTED | None | Trusted grading and review |
| F046 | Classrooms | NOT STARTED | None | Roles and data isolation |
| F047 | Internal entitlement controls | NOT STARTED | Preview protected at hosting layer only | App authorization; no commercial payment collection |
| F048 | Content operations | NOT STARTED | Build-time authored SQL content | Admin, review workflow |
| F049 | Moderation/audit | NOT STARTED | None | Role and audit services |
| F050 | Responsive checks | TESTED | CI home width check | All screens and devices |
| F051 | Accessibility | PARTIALLY IMPLEMENTED | Labels and focus CSS present | Automated and manual audit |
| F052 | Runtime security | PARTIALLY IMPLEMENTED | Sandbox code and basic tests | Resource exhaustion, escape and adversarial testing |
| F053 | Protected deployment | PARTIALLY IMPLEMENTED | Preview READY and HTTP 200 | Deployed browser and unauthorized request test |
| F054 | Repository confidentiality | BLOCKED | 31 tracked files scanned clean in CI 7 revision | Owner make repo private; history remediation separate |
| F055 | Independent acceptance | BLOCKED | No independent inspector | Authorized interactive access and independent QA |
| C01 | Intermediate Java | NOT STARTED | No playable content | Investigate and implement complete original course |
| C02 | Generative AI | NOT STARTED | No playable content | Investigate and implement complete original course |
| C04 | HTML | PARTIALLY IMPLEMENTED | CI 9 and 10: 18 HTML solutions in browser | Complete content and projects against authorized scope. |
| C05 | CSS | PARTIALLY IMPLEMENTED | CI 9 and 10: 18 CSS solutions in browser | Complete content and projects against authorized scope. |
| C07 | Command Line | NOT STARTED | No playable content | Investigate and implement complete original course |
| C08 | Git & GitHub | NOT STARTED | No playable content | Investigate and implement complete original course |
| C09 | React | NOT STARTED | No playable content | Investigate and implement complete original course |
| C10 | Intermediate Python | NOT STARTED | No playable content | Investigate and implement complete original course |
| C11 | NumPy | NOT STARTED | No playable content | Investigate and implement complete original course |
| C13 | Intermediate JavaScript | NOT STARTED | No playable content | Investigate and implement complete original course |
| C14 | p5.js | NOT STARTED | No playable content | Investigate and implement complete original course |
| C15 | C++ | NOT STARTED | No playable content | Investigate and implement complete original course |
| C16 | Java | NOT STARTED | No playable content | Investigate and implement complete original course |
| C17 | Node.js | NOT STARTED | No playable content | Investigate and implement complete original course |
| C18 | Data Structures & Algorithms | NOT STARTED | No playable content | Investigate and implement complete original course |
| C19 | Phaser | NOT STARTED | No playable content | Investigate and implement complete original course |
| C20 | Pandas | NOT STARTED | No playable content | Investigate and implement complete original course |
| C21 | Machine Learning | NOT STARTED | No playable content | Investigate and implement complete original course |
| C22 | GitHub Copilot | NOT STARTED | No playable content | Investigate and implement complete original course |
| C23 | Lua | NOT STARTED | No playable content | Investigate and implement complete original course |
| C24 | Matplotlib | NOT STARTED | No playable content | Investigate and implement complete original course |
| C25 | C# | NOT STARTED | No playable content | Investigate and implement complete original course |
| C26 | UI/UX Design | NOT STARTED | No playable content | Investigate and implement complete original course |
| F010.01 | HTML editor: sanitize markup and remove scripts/unsafe attributes | TESTED | CI 9 and 10 wrong markup/script removal | Retain scoped evidence and verify full live integration where applicable. |
| F010.02 | HTML assessment: selector, text, attributes and counts | TESTED | CI 9 and 10 all 18 HTML solutions | Retain scoped evidence and verify full live integration where applicable. |
| F010.03 | CSS assessment: computed style at deterministic viewport widths | TESTED | CI 9 and 10 all 18 CSS solutions | Retain scoped evidence and verify full live integration where applicable. |
| F010.04 | Web lesson controls: Run, Submit, Reset, hints and navigation | PARTIALLY IMPLEMENTED | CI 9 and 10 Submit/Reset/hint tested; dedicated Run and next navigation pending | Retain scoped evidence and verify full live integration where applicable. |
| F037.01 | Invite validation and password hashing | TESTED | CI 10 account lifecycle | Retain scoped evidence and verify full live integration where applicable. |
| F037.02 | Session expiry, secure cookie and sign-out | TESTED | CI 10 account lifecycle | Retain scoped evidence and verify full live integration where applicable. |
| F038.01 | Request-origin protection and account isolation | TESTED | CI 10 origin and cross-account tests | Retain scoped evidence and verify full live integration where applicable. |
| F039.01 | PostgreSQL schema migration | TESTED | CI 10 embedded Postgres migration | Retain scoped evidence and verify full live integration where applicable. |
| F040.01 | Snapshot version conflict and validation | TESTED | CI 10 snapshot lifecycle and malformed payload | Retain scoped evidence and verify full live integration where applicable. |
| F040.02 | Browser account save/restore and stale snapshot recovery | IMPLEMENTED | New exact-head browser regression pending | Retain scoped evidence and verify full live integration where applicable. |