# Design Document: MERN Interview Guide

## Overview

The deliverable is a single, self-contained Markdown file — `MERN_INTERVIEW_GUIDE.md` — placed at the repository root. The "system" being designed is the document itself: its structure, content organisation strategy, information hierarchy, and the properties that can be verified to prove the document meets its quantitative and structural requirements.

Because the deliverable is static documentation rather than executable software, the architecture section describes the document's information architecture (IA), the components section describes the major sections and their interfaces (headings, tables, question schema), the data models section describes the question record schema, and the correctness properties section defines verifiable predicates over the document's content.

The guide targets MERN Stack developers preparing for technical interviews at 13 leading Indian product companies. It must work equally well as a linear read-through and as a quick-reference lookup during focused study sessions.

---

## Architecture

### Document Information Architecture

The guide follows a two-level information architecture:

**Level 1 — Reference Sections** (technology-agnostic, reusable across companies):
- Difficulty Tier Legend
- Common Interview Round Types Overview
- Question Banks (DSA, JavaScript, React, Node.js, MongoDB, System Design, Behavioral)
- Preparation Roadmap

**Level 2 — Company Sections** (company-specific, ordered by market prominence):
- One section per company (13 total)
- Each section references common round types and question banks rather than duplicating content

This two-level split prevents verbatim duplication across company sections (Requirement 2.4) while keeping the document self-contained (Requirement 12.5).

### Navigation Strategy

A navigable Table of Contents at the top links to every H2 section via Markdown anchor links. Within long sections (e.g., DSA Question Bank), H3 topic headings act as sub-anchors. The comparison table in the Company Overview section gives a quick at-a-glance summary before diving into per-company details.

### Section Order

```
H1  MERN Interview Guide
H2  Table of Contents
H2  How to Use This Guide
H2  Difficulty Tier Legend
H2  Common Interview Round Types
H2  Company Overview & Comparison
  H3  Comparison Table (all 13 companies)
  H3  Flipkart
  H3  Amazon India
  H3  Google India
  H3  Microsoft India
  H3  Zomato
  H3  Swiggy
  H3  Zepto
  H3  CRED
  H3  PhonePe
  H3  Razorpay
  H3  Paytm
  H3  Myntra
  H3  Meesho
H2  DSA Question Bank
  H3  Arrays & Strings
  H3  Linked Lists
  H3  Trees & Graphs
  H3  Dynamic Programming
  H3  Sliding Window / Two Pointers
  H3  Stacks & Queues
  H3  Recursion & Backtracking
  H3  Sorting & Searching
  H3  Company Tier DSA Focus
H2  JavaScript Question Bank
  H3  Core JS
  H3  ES6+ Features
  H3  Browser APIs
  H3  Performance Optimisation
  H3  Coding Challenges
H2  React Question Bank
  H3  Hooks & Lifecycle
  H3  State Management
  H3  Rendering Behaviour
  H3  Performance
  H3  React Router
  H3  Testing Basics
  H3  Machine Coding Prompts
H2  Node.js Question Bank
  H3  Event Loop & Non-Blocking I/O
  H3  Streams & Buffers
  H3  Clustering & Worker Threads
  H3  Express Middleware Patterns
  H3  REST API Design
  H3  Error Handling
  H3  Authentication (JWT & Sessions)
  H3  Security Best Practices
  H3  Testing with Jest / Supertest
H2  MongoDB Question Bank
  H3  Schema Design
  H3  Aggregation Pipeline
  H3  Indexing Strategies
  H3  Transactions
  H3  Replication & Sharding
  H3  Performance Tuning
  H3  Mongoose ODM Patterns
H2  System Design Question Bank
  H3  HLD Problems
  H3  LLD Problems
  H3  Company-Domain Problems
H2  Behavioral / HR Question Bank
  H3  STAR Framework Explanation
  H3  Amazon Leadership Principles Mapping
  H3  Questions by Theme
H2  Preparation Roadmap
  H3  Junior Track (0–2 yrs)
  H3  Mid-Senior Track (2–5 yrs)
  H3  Senior Track (5+ yrs)
```

---

## Components and Interfaces

### 1. Table of Contents Component

**Structure:** A Markdown ordered or unordered list immediately below the H1 title. Each item is a Markdown anchor link in the form `[Section Name](#section-anchor)`.

**Interface contract:**
- Every H2 heading in the document MUST have a corresponding ToC entry.
- Anchor slugs MUST follow GitHub Flavored Markdown conventions (lowercase, spaces replaced with hyphens, special characters stripped).

### 2. Difficulty Tier Legend

**Structure:** A small Markdown table or definition list defining the three tags.

| Tag | Experience Level | Typical Target Roles |
|-----|-----------------|----------------------|
| `[Junior]` | 0–2 years | SDE-I / Fresher |
| `[Mid]` | 2–5 years | SDE-II / SSE |
| `[Senior]` | 5+ years | SDE-III / Staff / Lead |

### 3. Company Section Component

Each of the 13 company subsections (H3 under the H2 "Company Overview") contains:

1. **Company Note** — 2–4 sentences on distinctive interview culture or emphasis.
2. **Round List** — An ordered Markdown list or table with columns: Round Name, Duration, Format, Primary Evaluation Areas.
3. **Reference Link** — Points back to the relevant Question Bank sections rather than repeating questions.

### 4. Comparison Table Component

A single Markdown table with these columns:

| Company | Rounds | Primary Focus | Machine Coding | System Design | Bar Raiser / Culture |
|---------|--------|---------------|---------------|---------------|----------------------|

All 13 companies appear as rows.

### 5. Question Record Schema

Every question in every Question Bank follows this schema:

```
#### [Emoji] Question Text [DifficultyTag]

**💡 Answer Hint:** Key concepts or approach. Time complexity where relevant.
```

- `Emoji` is one of: 🧠 (Conceptual), 💻 (Coding), 🏗️ (Design), 🤝 (Behavioral)
- `DifficultyTag` is one of: `[Junior]`, `[Mid]`, `[Senior]`
- Answer Hint is always present and non-empty
- Code snippets within hints use fenced code blocks with a language specifier

**Example:**

```markdown
#### 💻 Implement a debounce function from scratch `[Mid]`

**💡 Answer Hint:** Return a wrapper function that clears and resets a `setTimeout` on every call.
Only invokes the original function after the delay has elapsed without another call.

```javascript
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
```
```

### 6. Machine Coding Prompt Schema

Each of the 8+ machine coding prompts under the React section follows:

```
#### 💻 [Prompt Title] `[DifficultyTag]`

**Scenario:** Brief description of what to build.
**Key Requirements:** Bulleted list of functional requirements.
**Evaluation Criteria:** What interviewers look for.
```

### 7. Preparation Roadmap Component

Three tier subsections (H3), each containing:
- Recommended focus topics with suggested hours per week
- Milestones (e.g., "Week 1–2: Core JS + Arrays", "Week 3–4: React Hooks + Node.js basics")
- Callouts for topics that are disproportionately important at that level

---

## Data Models

### Question Bank Minimums

| Section | Minimum Questions | Primary Emoji Types |
|---------|------------------|---------------------|
| DSA | 40 | 💻, 🧠 |
| JavaScript | 35 | 🧠, 💻 |
| React | 35 | 🧠, 💻, 🏗️ |
| Node.js | 30 | 🧠, 💻 |
| MongoDB | 25 | 🧠, 💻 |
| System Design | 20 | 🏗️ |
| Behavioral | 20 | 🤝 |
| **Total** | **≥ 205** | |

### DSA Topic Distribution

| Topic | Min Questions | Common Difficulty |
|-------|-------------|-------------------|
| Arrays & Strings | 6 | Junior–Mid |
| Linked Lists | 4 | Junior–Mid |
| Trees & Graphs | 6 | Mid–Senior |
| Dynamic Programming | 6 | Mid–Senior |
| Sliding Window / Two Pointers | 5 | Mid |
| Stacks & Queues | 4 | Junior–Mid |
| Recursion & Backtracking | 5 | Mid–Senior |
| Sorting & Searching | 4 | Junior |

### Company Coverage Model

| Field | Type | Constraint |
|-------|------|-----------|
| companyName | string | One of the 13 required companies |
| roundCount | integer | 3–8 rounds |
| distinctiveNote | string | Non-empty, ≥ 1 sentence |
| rounds | Round[] | Ordered list of rounds |
| primaryFocusAreas | string[] | ≥ 2 focus areas |

### Round Model

| Field | Type | Values |
|-------|------|--------|
| roundName | string | e.g., "Online Assessment", "Machine Coding" |
| duration | string | e.g., "60–90 min" |
| format | string | "phone screen" / "video" / "on-site" / "async" |
| evaluationAreas | string[] | ≥ 1 area |

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees. For a static document, properties are predicates over the document's parsed content that can be evaluated programmatically.*

### Property 1: Table of Contents Completeness

*For any* H2 heading present in the document, a corresponding anchor link with the matching slug MUST appear in the Table of Contents section.

**Validates: Requirements 1.2**

### Property 2: All 13 Companies Present

*For any* company in the required set {Flipkart, Amazon India, Google India, Microsoft India, Zomato, Swiggy, Zepto, CRED, PhonePe, Razorpay, Paytm, Myntra, Meesho}, a heading containing that company's name MUST exist in the document.

**Validates: Requirements 2.1**

### Property 3: Comparison Table Contains All Companies

*For any* company in the required set of 13, that company's name MUST appear as a row in the comparison table.

**Validates: Requirements 2.3**

### Property 4: Every Company Section Has Round Listings

*For any* company section, that section MUST contain a structured list or table that describes at least 3 interview rounds.

**Validates: Requirements 3.1, 3.2**

### Property 5: Section Minimum Question Counts

*For each* Question Bank section, the count of distinct questions (H4 headings or list items matching the question schema) MUST meet or exceed the minimum: DSA ≥ 40, JavaScript ≥ 35, React ≥ 35, Node.js ≥ 30, MongoDB ≥ 25, System Design ≥ 20, Behavioral ≥ 20.

**Validates: Requirements 4.1, 5.1, 6.1, 7.1, 8.1, 9.1, 10.1**

### Property 6: Every Question Has Exactly One Difficulty Tag

*For any* question found in any Question Bank section, that question's text or heading MUST contain exactly one of the strings `[Junior]`, `[Mid]`, or `[Senior]`.

**Validates: Requirements 4.2, 5.2, 6.2, 7.2, 8.2, 9.2, 11.2**

### Property 7: Every Question Has a Non-Empty Answer Hint

*For any* question found in any Question Bank section, there MUST be a non-empty `**💡 Answer Hint:**` block following the question heading.

**Validates: Requirements 4.4, 5.4, 6.4, 7.4, 8.4, 9.4, 10.5**

### Property 8: Every Question Has an Emoji Type Indicator

*For any* question found in any Question Bank section, the question heading MUST start with one of the four emoji indicators: 🧠, 💻, 🏗️, or 🤝.

**Validates: Requirements 12.4**

### Property 9: Required Topic Subsections Exist Per Section

*For each* Question Bank section, all required topic subsections (H3 headings) MUST be present:
- DSA: Arrays & Strings, Linked Lists, Trees & Graphs, Dynamic Programming, Sliding Window / Two Pointers, Stacks & Queues, Recursion & Backtracking, Sorting & Searching
- JavaScript: Core JS, ES6+ Features, Browser APIs, Performance Optimisation, Coding Challenges
- React: Hooks & Lifecycle, State Management, Rendering Behaviour, Performance, React Router, Testing Basics, Machine Coding Prompts
- Node.js: Event Loop & Non-Blocking I/O, Streams & Buffers, Clustering & Worker Threads, Express Middleware, REST API Design, Error Handling, Authentication, Security, Testing
- MongoDB: Schema Design, Aggregation Pipeline, Indexing Strategies, Transactions, Replication & Sharding, Performance Tuning, Mongoose ODM
- System Design: HLD Problems, LLD Problems (both non-empty)

**Validates: Requirements 4.3, 5.3, 6.3, 7.3, 8.3, 9.3**

### Property 10: DSA Answer Hints Include Time Complexity

*For any* DSA question, its Answer Hint MUST include a time complexity expression (a string matching the pattern `O(` followed by any characters and a closing `)` ).

**Validates: Requirements 4.4**

### Property 11: React Machine Coding Subsection Has ≥ 8 Prompts

*For any* parsing of the React section's Machine Coding Prompts subsection, the count of distinct prompts MUST be ≥ 8.

**Validates: Requirements 6.5**

### Property 12: System Design Has ≥ 3 Company-Domain Questions

*For any* parsing of the System Design section, at least 3 questions MUST be identifiable as company-domain-specific (i.e., referencing a domain such as food delivery, payment processing, e-commerce flash sale, or real-time order tracking).

**Validates: Requirements 9.5**

### Property 13: Behavioral Questions Cover STAR

*For any* parsing of the Behavioral section, a section explaining the STAR framework MUST exist and be non-empty.

**Validates: Requirements 10.2**

### Property 14: Preparation Roadmap Has Three Tiers

*For any* parsing of the Preparation Roadmap section, subsections (H3) for all three tiers — Junior, Mid-Senior, and Senior — MUST be present.

**Validates: Requirements 11.3**

### Property 15: Heading Hierarchy is Consistent

*For any* heading in the document: (a) exactly one H1 exists at the document root, (b) no heading level is skipped (e.g., no H4 appears directly under H2), (c) H2 is used for all major sections.

**Validates: Requirements 12.1**

### Property 16: All Code Blocks Have a Language Specifier

*For any* fenced code block in the document (delimited by triple backticks), the opening fence MUST be followed immediately by a language identifier (e.g., `javascript`, `json`, `bash`). No "bare" ` ``` ` fence without a specifier is permitted.

**Validates: Requirements 12.2**

### Property 17: Substantive Word Count ≥ 4,000

*For any* content measurement of the document after stripping Markdown syntax tokens (headings, table pipes, code fence delimiters, link syntax), the remaining word count MUST be ≥ 4,000.

**Validates: Requirements 12.6**

---

## Error Handling

Since the deliverable is a static document rather than software, "error handling" refers to content quality guardrails:

### Unverified Information
- Round counts and structures sourced from public candidate reports MUST be clearly labelled as "Reported by candidates; may vary by role" rather than presented as definitive.
- Where official company sources confirm a process, that source is noted inline.

### Ambiguous Company Information
- Companies with limited public interview process data (e.g., Zepto, Meesho as relatively newer entrants) will have their sections note that the process is evolving and similar to peers in the same company tier.

### Duplicate Content Risk
- Company sections that share a common pattern (e.g., Zomato/Swiggy both use the food-tech startup model) will contain a cross-reference note ("Swiggy follows a similar process to Zomato — see above") rather than duplicating content verbatim, satisfying Requirement 2.4.

### Code Snippet Accuracy
- All code snippets in answer hints are illustrative, minimal examples. Each is clearly labelled with the language and prefaced by "Example:" to distinguish illustrative code from production code.

---

## Testing Strategy

The deliverable is a static Markdown document. Property-based testing in the traditional software sense (generating random inputs, running a function, asserting output) applies here in an adapted form: the "input" is the parsed document AST, and the properties are predicates over that AST.

### Unit Tests (Example-Based)

These verify specific structural requirements with concrete assertions:

- **ToC structure test**: Parse the document, find the ToC section, assert it contains exactly 13 company anchor links plus all major section links.
- **Comparison table test**: Parse the document, find the first Markdown table, assert it has 13 data rows.
- **STAR framework test**: Assert the Behavioral section contains the word "STAR" and a definition-style explanation.
- **Amazon LP test**: Assert the Amazon section contains a numbered list of Leadership Principles.
- **Difficulty legend test**: Assert a section defining all three tags ([Junior], [Mid], [Senior]) exists.

### Property Tests (Universal Assertion)

These verify universal properties across all questions in the document — they correspond directly to the Correctness Properties above. Each test uses a Markdown parser to enumerate the full question set, then asserts the predicate holds for every element.

**Recommended library:** [`fast-check`](https://github.com/dubzzz/fast-check) (JavaScript/TypeScript) or Python's [`hypothesis`](https://hypothesis.works/) for the document parsing and property assertions.

**Note on PBT applicability:** Because the document is static (not procedurally generated), these tests do not use randomised input generation in the traditional PBT sense. Instead, they are *universal assertion tests* — they assert a property holds for every item in the document's question set. The document is parsed once; the property is checked against every question found. This is the correct adaptation of PBT for static content verification.

| Property | Test ID | Assertion |
|----------|---------|-----------|
| Every question has exactly one difficulty tag | P6 | `questions.every(q => difficultyTagCount(q) === 1)` |
| Every question has a non-empty answer hint | P7 | `questions.every(q => answerHint(q).length > 0)` |
| Every question has an emoji indicator | P8 | `questions.every(q => hasEmojiIndicator(q))` |
| DSA hints include time complexity | P10 | `dsaQuestions.every(q => /O\(/.test(answerHint(q)))` |
| All section minimums met | P5 | `sectionCounts.every(([s, min]) => count(s) >= min)` |
| All required topic headings exist | P9 | `requiredTopics.every(t => headings.includes(t))` |
| All code blocks have language specifier | P16 | `codeBlocks.every(b => b.lang !== '')` |
| All 13 companies present as headings | P2 | `companies.every(c => headings.includes(c))` |

**Test configuration:** Each universal property check runs as a single pass over the full question set (205+ questions). No iteration count applies — the test either passes for all questions or fails with the first non-compliant question as the counterexample.

**Tag format for test files:**
```
// Feature: mern-interview-guide, Property 6: every-question-has-exactly-one-difficulty-tag
// Feature: mern-interview-guide, Property 7: every-question-has-non-empty-answer-hint
```

### Integration / Smoke Tests

- **File exists smoke test**: Assert `MERN_INTERVIEW_GUIDE.md` exists at the repository root.
- **Valid Markdown smoke test**: Run a Markdown linter (e.g., `markdownlint`) to confirm no syntax errors (unclosed fences, broken tables).
- **Word count smoke test**: Strip Markdown tokens, count words, assert ≥ 4,000.
- **README unchanged test**: Assert `Client/README.md` hash is unchanged after guide creation.

### Test Implementation Notes

The tests should be implemented as a Node.js script using:
- `marked` or `remark` for Markdown AST parsing
- `fs.readFileSync` to load the document
- `assert` or `jest` for assertions

A suggested test file path: `scripts/verify-mern-guide.test.js`
