# Requirements Document

## Introduction

This feature involves creating a comprehensive, standalone `MERN_INTERVIEW_GUIDE.md` file at the project root that serves as a complete reference for MERN Stack developers preparing for technical interviews at top product-based companies in India. The guide covers the interview process structure, round-by-round breakdowns, curated question banks for each technology area (JavaScript, React, Node.js, MongoDB, System Design, DSA), difficulty tiers (Junior / Mid-Senior / Senior), and company-specific notes for companies like Flipkart, Amazon India, Google India, Microsoft India, Zomato, Swiggy, Zepto, CRED, PhonePe, Razorpay, Paytm, Myntra, and Meesho.

The "implementation" is the documentation itself — the deliverable is a well-structured, content-rich Markdown file.

---

## Glossary

- **Guide**: The `MERN_INTERVIEW_GUIDE.md` Markdown file to be created
- **MERN Stack**: A full-stack JavaScript technology set comprising MongoDB, Express.js, React, and Node.js
- **DSA**: Data Structures and Algorithms — a core technical interview domain
- **System Design**: A round that evaluates a candidate's ability to architect scalable, distributed systems
- **Behavioral Round**: An interview round assessing soft skills, leadership, conflict resolution, and culture fit (also called HR round)
- **Machine Coding Round**: A timed round where candidates build a small working UI or feature from scratch
- **LLD**: Low-Level Design — a round assessing object-oriented or component-level design skills
- **HLD**: High-Level Design — a round assessing system architecture and scalability
- **Junior**: A candidate with 0–2 years of professional experience
- **Mid-Senior**: A candidate with 2–5 years of professional experience
- **Senior**: A candidate with 5+ years of professional experience
- **Company_Section**: A dedicated section within the Guide covering a single company's interview process
- **Round_Section**: A subsection within a Company_Section or shared section detailing the structure and questions for one interview round
- **Question_Bank**: A curated, categorised list of interview questions within a Round_Section
- **Difficulty_Tag**: A label (`[Junior]`, `[Mid]`, `[Senior]`) attached to each question indicating the expected experience level
- **Answer_Hint**: A brief explanation or key points attached to a question to aid preparation

---

## Requirements

### Requirement 1: Guide File Creation

**User Story:** As a MERN Stack developer preparing for interviews, I want a single, self-contained Markdown file, so that I can use it as a complete offline reference without navigating multiple sources.

#### Acceptance Criteria

1. THE Guide SHALL be created as a standalone Markdown file named `MERN_INTERVIEW_GUIDE.md` at the repository root (i.e., `f:\MERN-RAMESH-LEARNING\Projects\FAANG_Machine_Coding_Vercel\MERN_INTERVIEW_GUIDE.md`); THE Guide SHALL be considered complete once it exists at the correct path with the correct filename and valid Markdown format
2. THE Guide SHALL contain a navigable Table of Contents with anchor links to every major section
3. THE Guide SHALL open and render correctly in standard Markdown viewers (GitHub, VS Code Preview)
4. THE Guide SHALL NOT modify or replace the existing `Client/README.md` file

---

### Requirement 2: Company Coverage

**User Story:** As a candidate targeting specific product companies, I want company-specific interview information, so that I can tailor my preparation to each company's known process.

#### Acceptance Criteria

1. THE Guide SHALL include a dedicated Company_Section for each of the following companies: Flipkart, Amazon India, Google India, Microsoft India, Zomato, Swiggy, Zepto, CRED, PhonePe, Razorpay, Paytm, Myntra, Meesho
2. WHEN a company is known to have a distinctive interview process or emphasis, THE Guide SHALL include a company-specific note describing that distinction (e.g., Amazon's Leadership Principles focus, Google's emphasis on algorithms)
3. THE Guide SHALL include a summary comparison table listing each company, the number of rounds, and primary focus areas
4. WHEN multiple companies share a common interview pattern, THE Guide SHALL acknowledge that pattern rather than duplicating identical content verbatim

---

### Requirement 3: Interview Round Structure

**User Story:** As a candidate, I want a clear breakdown of how many rounds each company conducts and what each round covers, so that I can set accurate expectations and prepare stage by stage.

#### Acceptance Criteria

1. EACH Company_Section SHALL include a Round_Section listing the sequential interview rounds for that company (e.g., Online Assessment → Technical Round 1 → Technical Round 2 → System Design → Bar Raiser / HR)
2. EACH Round_Section SHALL state the round name, typical duration, interview format (phone screen / video / on-site / async), and primary evaluation areas
3. THE Guide SHALL include a shared overview section that describes common round types used across companies (Online Assessment, Machine Coding, DSA, LLD, HLD, Behavioral)
4. IF a company's round count or structure is confirmed via official company sources to vary by role level (Junior vs Senior), THE Guide SHALL note that variation; unverified or candidate-reported variations SHALL NOT be presented as definitive facts

---

### Requirement 4: DSA Question Bank

**User Story:** As a candidate, I want a curated set of DSA questions relevant to MERN Stack developer interviews at Indian product companies, so that I can practice the right topics efficiently.

#### Acceptance Criteria

1. THE Guide SHALL include a dedicated DSA Question_Bank section containing at least 40 questions
2. EACH DSA question SHALL carry a Difficulty_Tag (`[Junior]`, `[Mid]`, or `[Senior]`)
3. THE DSA Question_Bank SHALL be organised by topic: Arrays & Strings, Linked Lists, Trees & Graphs, Dynamic Programming, Sliding Window / Two Pointers, Stacks & Queues, Recursion & Backtracking, and Sorting & Searching
4. EACH DSA question SHALL include an Answer_Hint stating the recommended algorithm or approach and its time complexity
5. THE Guide SHALL note which DSA topics are most frequently tested at each company tier (e.g., DP is heavier at Google/Amazon; Sliding Window is common at startups)

---

### Requirement 5: JavaScript Question Bank

**User Story:** As a candidate, I want a comprehensive set of JavaScript interview questions, so that I can demonstrate deep language knowledge during technical screening rounds.

#### Acceptance Criteria

1. THE Guide SHALL include a JavaScript Question_Bank section containing at least 35 questions
2. EACH JavaScript question SHALL carry a Difficulty_Tag
3. THE JavaScript Question_Bank SHALL cover: Core JS (closures, prototypes, `this`, hoisting, event loop), ES6+ features (promises, async/await, generators, destructuring, modules), Browser APIs, performance optimisation, and common JavaScript coding problems
4. EACH JavaScript question SHALL include an Answer_Hint with key concepts or a short illustrative code snippet where appropriate
5. THE Guide SHALL include at least 5 JavaScript coding challenge questions with expected output or a brief solution outline

---

### Requirement 6: React Question Bank

**User Story:** As a candidate, I want a comprehensive set of React interview questions, so that I can articulate component architecture, state management, and performance optimisation clearly.

#### Acceptance Criteria

1. THE Guide SHALL include a React Question_Bank section containing at least 35 questions
2. EACH React question SHALL carry a Difficulty_Tag
3. THE React Question_Bank SHALL cover: Component lifecycle & hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, custom hooks), state management (Context API, Redux, Zustand), rendering behaviour (reconciliation, virtual DOM, keys), performance (React.memo, lazy loading, code splitting), React Router, and testing basics
4. EACH React question SHALL include an Answer_Hint with key concepts or a concise code example where appropriate
5. THE Guide SHALL include a Machine Coding subsection with at least 8 React machine coding prompts similar to those asked at the listed companies, each with a difficulty tag and key requirements to fulfil

---

### Requirement 7: Node.js Question Bank

**User Story:** As a candidate, I want a comprehensive set of Node.js interview questions, so that I can demonstrate server-side JavaScript knowledge in backend-focused rounds.

#### Acceptance Criteria

1. THE Guide SHALL include a Node.js Question_Bank section containing at least 30 questions
2. EACH Node.js question SHALL carry a Difficulty_Tag
3. THE Node.js Question_Bank SHALL cover: Event loop & non-blocking I/O, streams & buffers, clustering & worker threads, Express.js middleware patterns, REST API design, error handling, authentication (JWT, sessions), security best practices, and testing with Jest/Supertest
4. EACH Node.js question SHALL include an Answer_Hint with key concepts or a brief code outline

---

### Requirement 8: MongoDB Question Bank

**User Story:** As a candidate, I want a set of MongoDB interview questions, so that I can demonstrate database design and query optimisation skills.

#### Acceptance Criteria

1. THE Guide SHALL include a MongoDB Question_Bank section containing at least 25 questions
2. EACH MongoDB question SHALL carry a Difficulty_Tag
3. THE MongoDB Question_Bank SHALL cover: Schema design (embedding vs referencing), aggregation pipeline, indexing strategies, transactions, replication & sharding, performance tuning, and Mongoose ODM patterns
4. EACH MongoDB question SHALL include an Answer_Hint explaining the correct approach or trade-offs

---

### Requirement 9: System Design Question Bank

**User Story:** As a mid-to-senior candidate, I want system design questions tailored to MERN Stack and Indian product company contexts, so that I can practice designing scalable architectures.

#### Acceptance Criteria

1. THE Guide SHALL include a System Design Question_Bank section containing at least 20 questions
2. EACH system design question SHALL carry a Difficulty_Tag (predominantly `[Mid]` or `[Senior]`)
3. THE System Design Question_Bank SHALL include both HLD problems (e.g., design a food delivery platform, design a payment gateway) and LLD problems (e.g., design a rate limiter, design a notification service)
4. EACH system design question SHALL include an Answer_Hint outlining the key components to address (e.g., API design, database choice, caching layer, scalability approach)
5. THE Guide SHALL include at least 3 system design questions specific to domains relevant to the listed companies (e.g., flash sale system for Flipkart/Meesho, real-time order tracking for Zomato/Swiggy, payment processing for Razorpay/PhonePe)

---

### Requirement 10: Behavioral / HR Question Bank

**User Story:** As a candidate, I want a set of behavioral and HR questions with guidance, so that I can prepare structured answers using frameworks like STAR.

#### Acceptance Criteria

1. THE Guide SHALL include a Behavioral Question_Bank section containing at least 20 questions
2. THE Guide SHALL include a brief explanation of the STAR (Situation, Task, Action, Result) answer framework within the Behavioral section
3. THE Behavioral Question_Bank SHALL cover: conflict resolution, ownership, failure and learning, cross-functional collaboration, prioritisation under pressure, and career motivation
4. WHEN a company is known to use a specific behavioral framework (e.g., Amazon's 16 Leadership Principles), THE Guide SHALL list that framework and map relevant questions to it
5. EACH behavioral question SHALL include an Answer_Hint with the key theme to address and a STAR-structured sample answer outline

---

### Requirement 11: Difficulty Stratification

**User Story:** As a candidate at a specific career stage, I want questions clearly tagged by difficulty level, so that I can focus on the questions most relevant to my experience level.

#### Acceptance Criteria

1. THE Guide SHALL define the three difficulty tiers in a legend section: `[Junior]` (0–2 yrs), `[Mid]` (2–5 yrs), `[Senior]` (5+ yrs)
2. EVERY question in every Question_Bank SHALL carry exactly one Difficulty_Tag
3. THE Guide SHALL include a "Preparation Roadmap" section providing a recommended study plan for each difficulty tier, including suggested time allocation per topic
4. WHEN a topic is disproportionately important at a given difficulty level, THE Guide SHALL call that out explicitly (e.g., "System Design questions are rarely asked for Junior roles at startups")

---

### Requirement 12: Content Quality and Usability

**User Story:** As a reader, I want the guide to be well-structured and easy to navigate, so that I can find information quickly during focused study sessions.

#### Acceptance Criteria

1. THE Guide SHALL use consistent Markdown heading hierarchy (H1 for title, H2 for major sections, H3 for subsections, H4 for individual questions or topics)
2. THE Guide SHALL use code blocks (triple backtick with language specifier) for all code snippets and expected outputs
3. THE Guide SHALL use tables for structured comparisons (company overview table, round structure tables)
4. THE Guide SHALL include emoji indicators or clear labels to distinguish question types (e.g., 🧠 Conceptual, 💻 Coding, 🏗️ Design, 🤝 Behavioral); ALL questions in every Question_Bank SHALL carry at least one such indicator to ensure consistent navigation throughout the Guide
5. THE Guide SHALL be self-contained — all referenced concepts SHALL be explained within the document without requiring external links to understand the material
6. THE total word count of the Guide SHALL be sufficient to provide genuine depth (target: at least 4,000 words of substantive content across all sections)
