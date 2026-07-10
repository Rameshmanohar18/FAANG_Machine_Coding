# Implementation Plan: MERN Interview Guide

## Overview

Create the `MERN_INTERVIEW_GUIDE.md` file at `f:\MERN-RAMESH-LEARNING\Projects\FAANG_Machine_Coding_Vercel\MERN_INTERVIEW_GUIDE.md` as a complete, self-contained Markdown reference for MERN Stack developers. The implementation is incremental: each task writes one major section of the guide, and a final verification script confirms all correctness properties hold. The verification script is written in Node.js using `marked` for Markdown AST parsing.

## Tasks

- [ ] 1. Scaffold the guide file — H1, ToC, legend, and common rounds overview
  - [ ] 1.1 Create the file at the correct path with H1 heading, "How to Use This Guide" section, and Difficulty Tier Legend table (`[Junior]`, `[Mid]`, `[Senior]`)
    - Write the H1 title, introductory paragraph, and the three-tier legend table
    - Use consistent Markdown heading hierarchy (H1 title, H2 major sections)
    - _Requirements: 1.1, 1.3, 11.1_
  - [ ] 1.2 Write the Table of Contents with anchor links to every H2 section
    - Include an anchor link for every H2 section that will exist in the completed guide
    - Follow GitHub Flavored Markdown anchor slug conventions (lowercase, hyphens)
    - _Requirements: 1.2, 12.1_
  - [ ] 1.3 Write the "Common Interview Round Types" section (H2)
    - Describe all common round types: Online Assessment, Machine Coding, DSA Technical, LLD, HLD, Behavioral/HR
    - Include format, typical duration range, and primary evaluation focus for each round type
    - _Requirements: 3.3_

- [ ] 2. Write the Company Overview section
  - [ ] 2.1 Write the Company Comparison Table
    - Create an H2 "Company Overview & Comparison" section
    - Add a Markdown table with columns: Company, Rounds, Primary Focus, Machine Coding, System Design, Bar Raiser / Culture
    - Include all 13 required companies as rows: Flipkart, Amazon India, Google India, Microsoft India, Zomato, Swiggy, Zepto, CRED, PhonePe, Razorpay, Paytm, Myntra, Meesho
    - _Requirements: 2.1, 2.3, 12.3_
  - [ ] 2.2 Write company H3 sections for Tier-1 companies (Flipkart, Amazon India, Google India, Microsoft India)
    - Each H3 section must contain: distinctive company note (2–4 sentences), ordered round list with round name/duration/format/evaluation areas, and a reference link back to relevant Question Bank sections
    - Amazon section must list the 16 Leadership Principles and map behavioral questions to them
    - Google section must note algorithmic/DSA emphasis
    - _Requirements: 2.1, 2.2, 3.1, 3.2, 10.4_
  - [ ] 2.3 Write company H3 sections for Tier-2 companies (Zomato, Swiggy, Zepto, CRED)
    - Each H3 section must contain: distinctive company note, ordered round list, reference links
    - Note Zomato/Swiggy shared food-tech pattern with a cross-reference instead of duplication
    - _Requirements: 2.1, 2.2, 2.4, 3.1, 3.2_
  - [ ] 2.4 Write company H3 sections for Tier-3 companies (PhonePe, Razorpay, Paytm, Myntra, Meesho)
    - Each H3 section must contain: distinctive company note, ordered round list, reference links
    - Note where company processes are evolving or similar to peers (Zepto/Meesho as newer entrants)
    - _Requirements: 2.1, 2.2, 2.4, 3.1, 3.2_

- [ ] 3. Write the DSA Question Bank section (≥ 40 questions)
  - [ ] 3.1 Write DSA subsections: Arrays & Strings (≥ 6 Qs) and Linked Lists (≥ 4 Qs)
    - Each question follows schema: `#### [Emoji] Question text [DifficultyTag]` + `**💡 Answer Hint:**` including time complexity `O(...)`
    - Use 💻 emoji for coding questions, 🧠 for conceptual
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 12.4_
  - [ ] 3.2 Write DSA subsections: Trees & Graphs (≥ 6 Qs) and Dynamic Programming (≥ 6 Qs)
    - Each question must include Answer Hint with time complexity expression
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 12.4_
  - [ ] 3.3 Write DSA subsections: Sliding Window / Two Pointers (≥ 5 Qs), Stacks & Queues (≥ 4 Qs), Recursion & Backtracking (≥ 5 Qs), Sorting & Searching (≥ 4 Qs)
    - Each question must include Answer Hint with time complexity expression
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 12.4_
  - [ ] 3.4 Write the "Company Tier DSA Focus" subsection
    - Note which DSA topics are most frequently tested at each company tier (e.g., DP at Google/Amazon, Sliding Window at startups)
    - _Requirements: 4.5_

- [ ] 4. Checkpoint — verify DSA section before proceeding
  - Ensure all 8 DSA topic H3 subsections are present, all questions have difficulty tags, all Answer Hints include `O(` time complexity, and total DSA question count ≥ 40. Ask the user if any questions arise.

- [ ] 5. Write the JavaScript Question Bank section (≥ 35 questions)
  - [ ] 5.1 Write JS subsections: Core JS (closures, prototypes, `this`, hoisting, event loop) and ES6+ Features (promises, async/await, generators, destructuring, modules)
    - Each question follows the schema with emoji indicator, difficulty tag, and Answer Hint with code snippet where appropriate
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 12.4_
  - [ ] 5.2 Write JS subsections: Browser APIs and Performance Optimisation
    - Include answer hints explaining key concepts or API behaviour
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 12.4_
  - [ ] 5.3 Write JS Coding Challenges subsection (≥ 5 coding challenge questions)
    - Each coding challenge question must include a brief solution outline or expected output
    - Use 💻 emoji; include fenced code blocks with `javascript` language specifier
    - _Requirements: 5.1, 5.2, 5.3, 5.5, 12.2, 12.4_

- [ ] 6. Write the React Question Bank section (≥ 35 questions)
  - [ ] 6.1 Write React subsections: Hooks & Lifecycle and State Management (Context API, Redux, Zustand)
    - Each question has emoji indicator, difficulty tag, and Answer Hint with concise code example where appropriate
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 12.4_
  - [ ] 6.2 Write React subsections: Rendering Behaviour (reconciliation, virtual DOM, keys) and Performance (React.memo, lazy loading, code splitting)
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 12.4_
  - [ ] 6.3 Write React subsections: React Router and Testing Basics
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 12.4_
  - [ ] 6.4 Write React Machine Coding Prompts subsection (≥ 8 prompts)
    - Each prompt follows the Machine Coding schema: `#### 💻 [Prompt Title] [DifficultyTag]` + Scenario + Key Requirements + Evaluation Criteria
    - Prompts must be relevant to the listed companies (e.g., OTP login UI, product listing with filters, real-time cart)
    - _Requirements: 6.1, 6.5, 12.4_

- [ ] 7. Checkpoint — verify React section before proceeding
  - Ensure Machine Coding subsection has ≥ 8 prompts, all React questions have difficulty tags and Answer Hints, and total React question count ≥ 35. Ask the user if any questions arise.

- [ ] 8. Write the Node.js Question Bank section (≥ 30 questions)
  - [ ] 8.1 Write Node.js subsections: Event Loop & Non-Blocking I/O and Streams & Buffers
    - Each question has emoji indicator, difficulty tag, and Answer Hint with brief code outline where relevant
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 12.4_
  - [ ] 8.2 Write Node.js subsections: Clustering & Worker Threads and Express Middleware Patterns
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 12.4_
  - [ ] 8.3 Write Node.js subsections: REST API Design, Error Handling, and Authentication (JWT & Sessions)
    - Authentication questions must cover both JWT and session-based approaches
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 12.4_
  - [ ] 8.4 Write Node.js subsections: Security Best Practices and Testing with Jest/Supertest
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 12.4_

- [ ] 9. Write the MongoDB Question Bank section (≥ 25 questions)
  - [ ] 9.1 Write MongoDB subsections: Schema Design (embedding vs referencing) and Aggregation Pipeline
    - Each question has emoji indicator, difficulty tag, and Answer Hint explaining correct approach or trade-offs
    - Include aggregation pipeline code examples with `javascript` language specifier
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 12.2, 12.4_
  - [ ] 9.2 Write MongoDB subsections: Indexing Strategies, Transactions, and Replication & Sharding
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 12.4_
  - [ ] 9.3 Write MongoDB subsections: Performance Tuning and Mongoose ODM Patterns
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 12.4_

- [ ] 10. Write the System Design Question Bank section (≥ 20 questions)
  - [ ] 10.1 Write HLD Problems subsection (≥ 8 questions)
    - Questions must be tagged `[Mid]` or `[Senior]`; Answer Hints outline key components: API design, DB choice, caching, scalability
    - Include at least 3 company-domain questions: flash sale system (Flipkart/Meesho), real-time order tracking (Zomato/Swiggy), payment gateway (Razorpay/PhonePe)
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 12.4_
  - [ ] 10.2 Write LLD Problems subsection (≥ 8 questions)
    - Each question includes Answer Hint with key classes/interfaces and design patterns to mention
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 12.4_
  - [ ] 10.3 Write Company-Domain Problems subsection (≥ 4 questions)
    - Questions reference specific company domains from the 13 listed companies
    - _Requirements: 9.1, 9.3, 9.5_

- [ ] 11. Checkpoint — verify System Design section before proceeding
  - Ensure HLD and LLD subsections are both non-empty, total System Design question count ≥ 20, and ≥ 3 company-domain questions are identifiable. Ask the user if any questions arise.

- [ ] 12. Write the Behavioral / HR Question Bank section (≥ 20 questions)
  - [ ] 12.1 Write STAR Framework Explanation subsection
    - Define each STAR component (Situation, Task, Action, Result) with a brief example
    - _Requirements: 10.2, 12.5_
  - [ ] 12.2 Write Amazon Leadership Principles Mapping subsection
    - List all 16 Amazon Leadership Principles and map representative behavioral questions to each
    - _Requirements: 10.4_
  - [ ] 12.3 Write behavioral questions by theme (≥ 20 questions covering conflict resolution, ownership, failure and learning, cross-functional collaboration, prioritisation, career motivation)
    - Each question uses 🤝 emoji, a difficulty tag, and an Answer Hint with the key theme and STAR-structured sample answer outline
    - _Requirements: 10.1, 10.3, 10.5, 12.4_

- [ ] 13. Write the Preparation Roadmap section
  - [ ] 13.1 Write Junior Track (0–2 yrs) subsection
    - Include recommended focus topics with suggested hours/week, weekly milestones, and callouts for disproportionately important topics at this level
    - _Requirements: 11.3, 11.4_
  - [ ] 13.2 Write Mid-Senior Track (2–5 yrs) subsection
    - Include weekly milestones covering System Design introduction and deeper React/Node topics
    - _Requirements: 11.3, 11.4_
  - [ ] 13.3 Write Senior Track (5+ yrs) subsection
    - Include milestones emphasising HLD, LLD, Leadership Principles, and advanced optimisation
    - Note that System Design questions are rarely asked for Junior roles at startups
    - _Requirements: 11.3, 11.4_

- [ ] 14. Final checkpoint — review the complete guide structure
  - Ensure all H2 sections exist and ToC anchor links match actual headings. Verify the heading hierarchy has exactly one H1, no skipped levels, and H2 is used for all major sections. Verify substantive word count is approaching ≥ 4,000 words. Ask the user if any questions arise.

- [ ] 15. Set up the verification script and write structural unit tests
  - [ ] 15.1 Create `scripts/verify-mern-guide.test.js` and install dependencies (`marked`, `jest`)
    - Initialise the test file; import `fs`, `path`, and `marked`; add a smoke test asserting `MERN_INTERVIEW_GUIDE.md` exists at the correct path
    - Add a word count smoke test: strip Markdown tokens, count words, assert ≥ 4,000
    - _Requirements: 1.1, 12.6_
  - [ ]* 15.2 Write unit test: ToC contains all 13 company anchor links and all major H2 section links
    - Parse document, find ToC section, assert 13 company links and required section links exist
    - **Validates: Property 1 (ToC Completeness), Property 2 (All 13 Companies Present)**
    - _Requirements: 1.2, 2.1_
  - [ ]* 15.3 Write unit test: Comparison table contains all 13 company rows
    - Parse document, find first Markdown table, assert 13 data rows
    - **Validates: Property 3 (Comparison Table Contains All Companies)**
    - _Requirements: 2.3_
  - [ ]* 15.4 Write unit test: Every company section has ≥ 3 round listings
    - For each of the 13 company H3 sections, assert a structured list/table with ≥ 3 rounds
    - **Validates: Property 4 (Every Company Section Has Round Listings)**
    - _Requirements: 3.1, 3.2_

- [ ] 16. Write property tests for universal question-level correctness
  - [ ]* 16.1 Write property test: every question has exactly one difficulty tag
    - Enumerate all H4 question headings across all Question Bank sections; assert each contains exactly one of `[Junior]`, `[Mid]`, `[Senior]`
    - **Property 6: Every Question Has Exactly One Difficulty Tag**
    - **Validates: Requirements 4.2, 5.2, 6.2, 7.2, 8.2, 9.2, 11.2**
  - [ ]* 16.2 Write property test: every question has a non-empty Answer Hint
    - For each H4 question heading, assert the following block contains `**💡 Answer Hint:**` with non-empty content
    - **Property 7: Every Question Has a Non-Empty Answer Hint**
    - **Validates: Requirements 4.4, 5.4, 6.4, 7.4, 8.4, 9.4, 10.5**
  - [ ]* 16.3 Write property test: every question has an emoji type indicator
    - For each question heading, assert it starts with one of 🧠, 💻, 🏗️, 🤝
    - **Property 8: Every Question Has an Emoji Type Indicator**
    - **Validates: Requirements 12.4**
  - [ ]* 16.4 Write property test: all DSA Answer Hints include time complexity
    - For each DSA question, assert its Answer Hint contains `O(` followed by a closing `)`
    - **Property 10: DSA Answer Hints Include Time Complexity**
    - **Validates: Requirements 4.4**

- [ ] 17. Write property tests for section-level and structural correctness
  - [ ]* 17.1 Write property test: section minimum question counts are met
    - Count distinct H4 questions per section; assert DSA ≥ 40, JS ≥ 35, React ≥ 35, Node.js ≥ 30, MongoDB ≥ 25, System Design ≥ 20, Behavioral ≥ 20
    - **Property 5: Section Minimum Question Counts**
    - **Validates: Requirements 4.1, 5.1, 6.1, 7.1, 8.1, 9.1, 10.1**
  - [ ]* 17.2 Write property test: all required topic H3 subsections exist
    - Assert all 8 DSA topics, 5 JS topics, 7 React topics, 9 Node.js topics, 7 MongoDB topics, and both System Design subsections (HLD, LLD) are present as H3 headings
    - **Property 9: Required Topic Subsections Exist Per Section**
    - **Validates: Requirements 4.3, 5.3, 6.3, 7.3, 8.3, 9.3**
  - [ ]* 17.3 Write property test: React Machine Coding subsection has ≥ 8 prompts
    - Parse the Machine Coding Prompts subsection; count distinct prompts; assert ≥ 8
    - **Property 11: React Machine Coding Subsection Has ≥ 8 Prompts**
    - **Validates: Requirements 6.5**
  - [ ]* 17.4 Write property test: System Design has ≥ 3 company-domain questions
    - Scan System Design section for domain keywords (food delivery, payment, e-commerce, flash sale, order tracking); assert ≥ 3 matches
    - **Property 12: System Design Has ≥ 3 Company-Domain Questions**
    - **Validates: Requirements 9.5**
  - [ ]* 17.5 Write property test: Behavioral section contains non-empty STAR explanation
    - Assert the Behavioral section contains a subsection with "STAR" in the heading and non-empty body content
    - **Property 13: Behavioral Questions Cover STAR**
    - **Validates: Requirements 10.2**
  - [ ]* 17.6 Write property test: Preparation Roadmap has all three tier subsections
    - Assert H3 headings for Junior, Mid-Senior, and Senior tracks exist under the Preparation Roadmap H2
    - **Property 14: Preparation Roadmap Has Three Tiers**
    - **Validates: Requirements 11.3**
  - [ ]* 17.7 Write property test: all fenced code blocks have a language specifier
    - Scan all triple-backtick fences; assert each opening fence is followed immediately by a non-empty language identifier
    - **Property 16: All Code Blocks Have a Language Specifier**
    - **Validates: Requirements 12.2**
  - [ ]* 17.8 Write property test: heading hierarchy is consistent (one H1, no skipped levels, H2 for major sections)
    - Parse all headings; assert exactly one H1, no heading level is skipped, H2 used for all major sections
    - **Property 15: Heading Hierarchy is Consistent**
    - **Validates: Requirements 12.1**

- [ ] 18. Final verification run
  - Run `npx jest scripts/verify-mern-guide.test.js --run` and confirm all tests pass. Fix any content gaps identified by failing tests (insufficient question counts, missing subsections, bare code fences, etc.).
  - _Requirements: All_

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP pass
- The deliverable is a Markdown file — all content tasks produce sections of `MERN_INTERVIEW_GUIDE.md`
- Every question must follow the schema: `#### [Emoji] Question text [DifficultyTag]` + `**💡 Answer Hint:**`
- All fenced code blocks must include a language specifier (`javascript`, `json`, `bash`, etc.) — never bare triple backticks
- Round/process data from candidate reports must be labelled "Reported by candidates; may vary by role"
- The verification script lives at `scripts/verify-mern-guide.test.js` relative to the repository root
- Property tests are universal assertion tests over the parsed document AST — they do not use randomised input generation

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3"] },
    { "id": 1, "tasks": ["2.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "2.4"] },
    { "id": 3, "tasks": ["3.1", "3.2", "3.3"] },
    { "id": 4, "tasks": ["3.4", "5.1", "5.2"] },
    { "id": 5, "tasks": ["5.3", "6.1", "6.2"] },
    { "id": 6, "tasks": ["6.3", "6.4", "8.1"] },
    { "id": 7, "tasks": ["8.2", "8.3", "9.1"] },
    { "id": 8, "tasks": ["8.4", "9.2", "10.1"] },
    { "id": 9, "tasks": ["9.3", "10.2", "12.1"] },
    { "id": 10, "tasks": ["10.3", "12.2", "13.1"] },
    { "id": 11, "tasks": ["12.3", "13.2", "13.3"] },
    { "id": 12, "tasks": ["15.1"] },
    { "id": 13, "tasks": ["15.2", "15.3", "15.4", "16.1"] },
    { "id": 14, "tasks": ["16.2", "16.3", "16.4", "17.1"] },
    { "id": 15, "tasks": ["17.2", "17.3", "17.4", "17.5"] },
    { "id": 16, "tasks": ["17.6", "17.7", "17.8"] }
  ]
}
```
