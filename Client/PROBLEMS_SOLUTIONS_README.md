# 🏆 FAANG Machine Coding Problems — All 120 Solutions & Approaches

> A complete reference guide for all 120 React machine coding problems in this repo.  
> Every entry covers: **what it builds**, **core React concepts used**, **key approach/algorithm**, and **interview companies**.

---

## 📋 Table of Contents

| Range | Problems |
|-------|----------|
| [P01–P10](#p01p10-foundations) | Infinite Scroll, DnD Board, Search+Filters, Form Builder, Dashboard, Modal, File Upload, Data Grid, Notifications, Timer |
| [P11–P20](#p11p20-games--tools) | Memory Game, Workflow Builder, Expense Tracker, Approval Workflow, Stock Watchlist, Support Tickets, Rich Text Editor, Calendar, Network Diagram, Code Review |
| [P21–P30](#p21p30-e-commerce--fintech) | Product Listing, Payment Checkout, Social Feed, Portfolio Tracker, Network Monitor, Agile Board, Customer Chat, Social Scheduler, Invoice Generator, Transaction History |
| [P31–P40](#p31p40-iot--enterprise) | Device Manager, Survey Builder, CRM Pipeline, Code Playground, Ride Booking, UPI Payment, Trading Dashboard, LinkedIn Profile, Fantasy Cricket, Browser DevTools |
| [P41–P50](#p41p50-infra--dev-tools) | Data Backup, Loan Calculator, Job Board, Mutual Fund SIP, API Tester, Video Streaming, Collaborative Doc, Food Delivery, JSON Visualiser, Change Management |
| [P51–P60](#p51p60-itsm--security) | SLA Dashboard, IT Asset Inventory, Incident Timeline, Grade Book, Course Enrollment, Quiz Engine, Firewall Rules, Packet Analyser, VPN Session Manager, Password Vault |
| [P61–P70](#p61p70-hr--e-commerce) | Employee Directory, Leave Request, Payslip Generator, Recruitment Pipeline, Attendance Tracker, Product Comparison, Flash Sale, Wishlist, Theme Switcher, File Organiser |
| [P71–P80](#p71p80-ux--devops) | Onboarding Wizard, Widget Dashboard, Log Viewer, Notification Preferences, Collaborative Notes, Kanban Swimlanes, Sprint Planner, Code Review Diff, CI/CD Pipeline, Markdown Editor |
| [P81–P90](#p81p90-observability--auth) | Feature Flag Manager, Error Monitoring, Server Health Monitor, Cloud Cost Explorer, DNS Record Manager, Security Audit Log, 2FA Setup, Role & Permission Manager, API Key Manager, OAuth Consent |
| [P91–P100](#p91p100-analytics--project-mgmt) | Spreadsheet Grid, Heatmap Calendar, Realtime Analytics Chart, Order Management, Shopping Cart, Gantt Chart, Retrospective Board, Org Chart Visualiser, Time Tracker, Expense Report |
| [P101–P110](#p101p110-developer-tools) | Regex Tester, JSON Formatter, Color Palette Generator, Design Token Editor, Accessibility Checker, Webhook Inspector, Env Variables Manager, Meeting Room Booking, Team Chat Interface, Poll & Survey Creator |
| [P111–P120](#p111p120-enterprise-platform) | Document Version Control, Video Call Lobby, OKR Tracker, Performance Review, Training Tracker, Product Review & Rating, Loyalty Dashboard, Deployment Tracker, A/B Test Manager, Knowledge Base CMS |

---

## Legend

| Symbol | Meaning |
|--------|---------|
| 🧠 | Core concept / algorithm |
| ⚛️ | React hooks used |
| 🏢 | Asked at company |
| ⚠️ | Common interview trap |
| 💡 | Key insight |

---

---

## P01–P10: Foundations

---

### P01 — Infinite Scroll Photo Grid

🏢 **Asked at:** Meta, Google, Flipkart

**What it builds:** A responsive photo grid that automatically loads more items as you scroll to the bottom, with skeleton loaders and error handling.

**🧠 Core Approach — IntersectionObserver Sentinel**

```js
// A tiny invisible div is placed at the bottom of the list
// IntersectionObserver fires when it enters the viewport
const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting && !loading && hasMore) setPage(p => p + 1);
  },
  { threshold: 0.5 }
);
observer.observe(loaderRef.current);
```

**State Management:**
- `photos` — accumulated array (never replaced, always appended)
- `page` — current page number, incremented by observer
- `loading` — boolean guard prevents duplicate fetches
- `hasMore` — set to `false` when API returns fewer than `limit` items

**⚠️ Interview Trap:** Using `loading` in the observer dependency array causes stale closure bugs. Fix: check `loading` inside the fetch function, not the observer.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`, `useCallback`

**💡 Key Insight:** The `loading` guard (`if (loading || !hasMore) return`) is critical. Without it, rapid scrolling triggers parallel fetch calls and creates duplicates.

---

### P02 — Trello-style Board with Native DnD

🏢 **Asked at:** Atlassian, ServiceNow, Intuit

**What it builds:** A Kanban board with multiple columns, draggable cards, add/delete cards, and priority labels. No external DnD library.

**🧠 Core Approach — Native HTML5 DnD API**

```js
// Track the dragging card in a ref (not state — avoids re-renders)
const dragging = useRef(null);

const onDragStart = (col, id) => { dragging.current = { col, id }; };

const onDrop = (destCol) => {
  const { col: srcCol, id } = dragging.current;
  const card = board[srcCol].find(c => c.id === id);
  setBoard(b => ({
    ...b,
    [srcCol]: b[srcCol].filter(c => c.id !== id),
    [destCol]: [...b[destCol], card],
  }));
};
```

**State Shape:** `board` is an object keyed by column name: `{ "Todo": [...cards], "In Progress": [...cards] }`

**⚠️ Interview Trap:** Storing drag state in `useState` causes excessive re-renders during drag. Use `useRef` for ephemeral drag data.

**⚛️ Hooks:** `useState`, `useRef`

**💡 Key Insight:** The `dragOver` state (column currently being hovered) is the only visual feedback needed. Everything else (which card, source column) lives in a ref.

---

### P03 — Product Search with Filters + Sort

🏢 **Asked at:** Amazon, Flipkart, Intuit

**What it builds:** A product listing page with debounced text search, multi-select category checkboxes, price range slider, star rating filter, and sort with direction toggle.

**🧠 Core Approach — useMemo Derived State**

```js
const results = useMemo(() => {
  let list = PRODUCTS.filter(p => {
    if (debouncedSearch && !p.name.toLowerCase().includes(debouncedSearch.toLowerCase())) return false;
    if (categories.length && !categories.includes(p.category)) return false;
    if (p.price > maxPrice) return false;
    if (p.rating < minRating) return false;
    return true;
  });
  list.sort((a, b) => { /* sort logic */ });
  return list;
}, [debouncedSearch, categories, maxPrice, minRating, sortBy, sortDir]);
```

**Debounce Implementation (without external lib):**
```js
function useDebounce(value, delay) {
  const [dv, setDv] = useState(value);
  useMemo(() => {
    const t = setTimeout(() => setDv(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return dv;
}
```

**⚠️ Interview Trap:** Running filter logic directly in render (not in `useMemo`) re-runs on every keystroke even when unrelated state changes.

**⚛️ Hooks:** `useState`, `useMemo`, `useCallback`

---

### P04 — Dynamic Form Builder with Validation

🏢 **Asked at:** ServiceNow, Intuit, Salesforce

**What it builds:** A form builder where you can add/remove/reorder fields of different types (text, email, number, select, checkbox, textarea), edit labels, set validation rules, and preview the live form.

**🧠 Core Approach — Field Schema + Validator Registry**

```js
// Each field is an object describing itself
{ id, label, type, required, minLen, options }

// Validator runs on blur and on submit
function validate(field, value) {
  if (field.required && !value) return "This field is required";
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email";
  if (field.minLen && value.length < field.minLen) return `Min ${field.minLen} characters`;
  return null;
}
```

**Touch Pattern (validate on blur, not on change):**
- `touched` state tracks which fields the user has left
- Errors only show for touched fields (until submit)
- On submit, all fields are force-touched and re-validated

**⚛️ Hooks:** `useState`, `useCallback`

**💡 Key Insight:** The `renderInput` function that switches on `field.type` to return different JSX is the key switch dispatcher pattern asked in interviews.

---

### P05 — Real-Time Metrics Dashboard

🏢 **Asked at:** ServiceNow, Datadog, New Relic, Intuit

**What it builds:** A live metrics dashboard with 4 KPI cards (CPU, Memory, Req/sec, Error Rate), SVG sparklines per metric, threshold alerts, pause/resume, and time window selector.

**🧠 Core Approach — SVG Sparkline + setInterval**

```js
function Sparkline({ data, color, max }) {
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - (v / max) * height; // flip Y axis (SVG 0,0 is top-left)
    return `${x},${y}`;
  });
  // Area fill + line
}
```

**Threshold Alert Logic:**
```js
METRICS.forEach(m => {
  if (val > m.threshold) newAlerts.push(`⚠ ${m.label} at ${val.toFixed(1)}`);
});
```

**⚠️ Interview Trap:** `setInterval` in `useEffect` with a stale closure on `tick`. Fix: either put `tick` in the dependency array (with `useCallback`) or use a ref for the latest values.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`, `useCallback`

---

### P06 — Fully Accessible Modal (WCAG 2.1 AA)

🏢 **Asked at:** Google, Meta, Microsoft (accessibility focus rounds)

**What it builds:** A modal dialog with full WCAG compliance: focus trap, Escape key close, aria attributes, scroll lock, focus restoration on close, backdrop click, portal rendering.

**🧠 Core Approach — Focus Trap**

```js
const handleKeyDown = (e) => {
  if (e.key === "Escape") { onClose(); return; }
  if (e.key !== "Tab") return;
  const focusable = [...overlayRef.current.querySelectorAll(FOCUSABLE)];
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus(); // wrap backwards
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus(); // wrap forwards
  }
};
```

**Accessibility Checklist:**
- `role="dialog"` + `aria-modal="true"` on the dialog div
- `aria-labelledby` pointing to the title `id`
- `aria-describedby` pointing to the content `id`
- Store trigger element in ref before open → restore on close
- `document.body.style.overflow = "hidden"` on open, restore on close
- `createPortal(modal, document.body)` to escape stacking contexts

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`, `useCallback`

---

### P07 — File Uploader with Progress

🏢 **Asked at:** Dropbox, Google Drive team, ServiceNow

**What it builds:** A drag-and-drop file upload zone with file type/size validation, simulated per-file upload progress bars, image previews, and cancel support.

**🧠 Core Approach — Simulated Progress via setInterval per File**

```js
const processFiles = (rawFiles) => {
  const newFiles = [...rawFiles].map(file => {
    let error = null;
    if (!ALLOWED.includes(file.type)) error = "File type not allowed";
    else if (file.size > MAX_SIZE)    error = "File exceeds 5MB limit";
    return { id: nextId++, ...fileMetadata, error, progress: 0, status: error ? "error" : "pending" };
  });
  setFiles(prev => [...prev, ...newFiles]);
  // Start interval per valid file
  newFiles.filter(f => !f.error).forEach(f => {
    let progress = 0;
    timers.current[f.id] = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) { clearInterval(timers.current[f.id]); /* set done */ }
      else { /* update progress in state */ }
    }, 200);
  });
};
```

**Drag & Drop Events:**
- `onDragOver` → `e.preventDefault()` (required to enable drop) + set `dragging` state
- `onDragLeave` → clear `dragging` state
- `onDrop` → `e.preventDefault()` + read `e.dataTransfer.files`

**Memory Cleanup:** `URL.revokeObjectURL(preview)` when removing a file to prevent memory leaks.

**⚛️ Hooks:** `useState`, `useRef`, `useCallback`

---

### P08 — Editable Data Grid

🏢 **Asked at:** ServiceNow, Salesforce, Intuit

**What it builds:** A spreadsheet-like data table with inline cell editing (double-click), column sort, per-column text filters, row checkbox selection, bulk delete with undo, add row, and CSV export.

**🧠 Core Approach — Inline Edit with Ref Focus**

```js
const startEdit = (rowId, col, val) => {
  setEditing({ rowId, col });
  setEditVal(String(val));
  setTimeout(() => inputRef.current?.focus(), 0); // defer so input is rendered first
};

const commitEdit = () => {
  setRows(prev => prev.map(r => {
    if (r.id !== editing.rowId) return r;
    let val = editVal;
    if (col.type === "number") val = Number(editVal);
    return { ...r, [editing.col]: val };
  }));
  setEditing(null);
};
```

**CSV Export:**
```js
const exportCSV = () => {
  const header = COLUMNS.map(c => c.label).join(",");
  const body   = rows.map(r => COLUMNS.map(c => r[c.key]).join(",")).join("\n");
  const blob   = new Blob([header + "\n" + body], { type: "text/csv" });
  // create anchor, click it, revoke URL
};
```

**Undo Delete:** Store deleted rows in separate state. "Undo" appends them back.

**⚛️ Hooks:** `useState`, `useMemo`, `useRef`

---

### P09 — Notification Center

🏢 **Asked at:** Meta, Slack, ServiceNow

**What it builds:** A bell icon with unread badge, dropdown panel with filter tabs (all/unread/mentions/system), mark-read, delete, relative timestamps, and outside-click close.

**🧠 Core Approach — Outside-Click Detection**

```js
useEffect(() => {
  const handler = (e) => {
    if (open && !panelRef.current?.contains(e.target) && !btnRef.current?.contains(e.target))
      setOpen(false);
  };
  document.addEventListener("mousedown", handler);
  return () => document.removeEventListener("mousedown", handler);
}, [open]);
```

**Relative Timestamp:**
```js
function timeAgo(date) {
  const diff = (Date.now() - date) / 1000;
  if (diff < 60)    return `${Math.floor(diff)}s ago`;
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
```

**Filter Logic:** Single `filter` state string ("all"/"unread"/"mentions"/"system") drives `Array.filter()` on the notifications array.

**⚛️ Hooks:** `useState`, `useRef`, `useEffect`, `useCallback`

---

### P10 — Timer + Stopwatch + Countdown

🏢 **Asked at:** Google, Amazon, Razorpay

**What it builds:** A dual widget — a stopwatch with lap tracking (fastest/slowest highlighted) and a countdown timer with circular SVG progress. Both use drift-free timing.

**🧠 Core Approach — requestAnimationFrame + Date.now() (NOT setInterval)**

```js
// WHY: setInterval drifts. requestAnimationFrame + Date.now() is always accurate.
const tick = () => {
  setElapsed(baseRef.current + (Date.now() - startRef.current));
  rafRef.current = requestAnimationFrame(tick);
};
const start = () => {
  startRef.current = Date.now();   // record wall-clock start time
  rafRef.current = requestAnimationFrame(tick);
};
const pause = () => {
  cancelAnimationFrame(rafRef.current);
  baseRef.current += Date.now() - startRef.current; // accumulate elapsed
};
```

**Lap Highlight:**
```js
const minLap = Math.min(...lapDiffs); // fastest
const maxLap = Math.max(...lapDiffs); // slowest
// Apply green for fastest, red for slowest
```

**SVG Circular Progress:**
```js
// strokeDashoffset controls how much of the circle is filled
strokeDasharray={`${2 * Math.PI * 60}`}   // full circumference
strokeDashoffset={`${circumference * (1 - pct/100)}`}
transform="rotate(-90 70 70)"             // start from top
```

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`, `useCallback`

---

## P11–P20: Games & Tools

---

### P11 — Memory Card Game

🏢 **Asked at:** Google, Meta (UI/game logic rounds)

**What it builds:** A 4×4 (or 6×4) grid card matching game. Flip two cards, check for match. Mismatched cards flip back after 1 second. Tracks moves, matches, and time elapsed.

**🧠 Core Approach — Locked State Prevents Rapid Clicking**

```js
const flip = (id) => {
  if (locked) return; // prevent clicking a 3rd card while 2 are flipped
  // ...
  if (newSelected.length === 2) {
    setLocked(true); // lock the board
    setTimeout(() => {
      // check match, update state
      setLocked(false); // unlock after delay
    }, a.emoji === b.emoji ? 400 : 1000);
  }
};
```

**Deck Creation:**
```js
const deck = [...emojis, ...emojis]           // duplicate for pairs
  .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
  .sort(() => Math.random() - 0.5)            // Fisher-Yates shuffle
  .map((card, i) => ({ ...card, id: i }));    // reassign sequential IDs
```

**⚠️ Interview Trap:** Not using `locked` state causes bugs when users click faster than the flip animation.

**⚛️ Hooks:** `useState`, `useEffect`, `useCallback`, `useRef`

---

### P12 — Visual Workflow Builder

🏢 **Asked at:** ServiceNow, Zapier, Workato

**What it builds:** A node-based workflow editor with 5 step types (Trigger, Condition, Action, Delay, Notification). Steps can be dragged to reorder, configured, validated, simulated with async execution, and exported as JSON.

**🧠 Core Approach — Async Simulation Loop**

```js
const runWorkflow = async () => {
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    setSteps(s => s.map(x => x.id === step.id ? { ...x, status: "running" } : x));
    const delay = step.type === "delay" ? step.config.seconds * 1000 : 800;
    await new Promise(r => setTimeout(r, delay)); // simulate async work
    setSteps(s => s.map(x => x.id === step.id ? { ...x, status: "done" } : x));
    if (failed) break; // early exit on error
  }
};
```

**Drag-to-Reorder:**
```js
const onDrop = (idx) => {
  const arr = [...steps];
  const [moved] = arr.splice(dragIdx.current, 1); // remove from source
  arr.splice(idx, 0, moved);                       // insert at destination
  setSteps(arr);
};
```

**⚛️ Hooks:** `useState`, `useRef`, `useCallback`

---

### P13 — Expense Tracker with Budget Alerts

🏢 **Asked at:** Intuit (TurboTax/QuickBooks), JP Morgan, Wells Fargo

**What it builds:** Full personal finance tracker — add/edit/delete income & expense transactions, category tagging with monthly budget bars, alert when >80% spent, summary cards, and sort/filter.

**🧠 Core Approach — Derived Budget State with useMemo**

```js
const catSpend = useMemo(() => {
  const map = {};
  txns.filter(t => t.type === "expense").forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return map;
}, [txns]);

// In render:
const pct = Math.min(100, (catSpend[cat] || 0) / budget * 100);
const color = pct >= 100 ? "red" : pct >= 80 ? "orange" : "green";
```

**Edit Flow:** `editing` state holds the ID of the row being edited. The same form component doubles as add + edit — it initializes `form` state from the selected transaction.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P14 — Multi-Level Approval Workflow

🏢 **Asked at:** ServiceNow, VMware, Broadcom, JP Morgan

**What it builds:** Request submission with dynamic approval chains (Manager → Director → CFO based on amount). Each approver can Approve/Reject with comments. Full audit trail per request.

**🧠 Core Approach — Dynamic Approval Chain by Amount**

```js
const APPROVAL_LEVELS = [
  { role: "Manager",  threshold: 0      },
  { role: "Director", threshold: 50000  },
  { role: "CFO",      threshold: 200000 },
];

const getRequiredLevels = (amount) =>
  APPROVAL_LEVELS.filter(l => amount >= l.threshold);
// Amount ₹30,000 → only Manager
// Amount ₹80,000 → Manager + Director
// Amount ₹250,000 → Manager + Director + CFO
```

**Decide Logic:** When level `i` approves, advance `currentLevel` to `i+1`. If `i+1 === levels.length`, request is fully approved.

**Audit Trail:** Every decision (submit, approve, reject) pushes an entry to `req.auditTrail` with actor, timestamp, and comment.

**⚛️ Hooks:** `useState`, `useEffect`, `useCallback`

---

### P15 — Stock Watchlist with Live Prices

🏢 **Asked at:** JP Morgan, Wells Fargo, Goldman Sachs, Broadcom

**What it builds:** A live stock watchlist with simulated price feed, per-stock sparklines (SVG), price alert notifications, portfolio value tracker, sort, and add/remove stocks.

**🧠 Core Approach — Stateful Price Simulation**

```js
const tick = () => {
  setPrices(prev => {
    const next = {};
    Object.keys(prev).forEach(sym => {
      const change = (Math.random() - 0.48) * prev[sym] * 0.015; // slight upward bias
      next[sym] = Math.max(1, prev[sym] + change);
    });
    // Check price alerts
    Object.entries(alerts).forEach(([sym, threshold]) => {
      if (prev[sym] < threshold && next[sym] >= threshold)
        setFiredAlerts(a => [`🔔 ${sym} crossed $${threshold}!`, ...a]);
    });
    return next;
  });
};
```

**Portfolio Value:** `watchlist.reduce((sum, sym) => sum + holdings[sym] * prices[sym], 0)`

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`, `useCallback`

---

### P16 — IT Support Ticket System

🏢 **Asked at:** ServiceNow, VMware, Broadcom

**What it builds:** Full ITSM ticket lifecycle (Open → In Progress → Resolved → Closed), SLA countdown timers, bulk actions, comment threads, priority color-coding, and dashboard summary.

**🧠 Core Approach — Live SLA Timer Component**

```js
function SLABadge({ priority, createdAt }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 10000); // update every 10s
    return () => clearInterval(t);
  }, []);
  const remaining = SLA_HOURS[priority] * 3600000 - (now - createdAt);
  const pct = Math.min(100, ((now - createdAt) / (SLA_HOURS[priority] * 3600000)) * 100);
}
```

**Bulk Actions Pattern:** `bulkSelected` array of IDs → batch update with `tickets.map(t => bulkSelected.includes(t.id) ? { ...t, ...changes } : t)`

**⚛️ Hooks:** `useState`, `useMemo`, `useEffect`

---

### P17 — Rich Text Editor (No Library)

🏢 **Asked at:** Intuit, ServiceNow, VMware

**What it builds:** A fully functional rich text editor using `contentEditable` + `document.execCommand`. Supports bold, italic, underline, headings, lists, alignment, text color, undo/redo, word count, and HTML export.

**🧠 Core Approach — contentEditable + execCommand**

```js
const exec = (cmd, val = null) => {
  document.execCommand(cmd, false, val); // false = no UI prompt
  editorRef.current?.focus();           // re-focus after command
};
// Usage:
exec("bold");                          // toggles bold on selection
exec("formatBlock", "h2");            // wraps selection in <h2>
exec("foreColor", "#ef4444");         // sets text color
```

**Word Count:**
```js
const text = editorRef.current?.innerText || "";
const words = text.trim() ? text.trim().split(/\s+/).length : 0;
```

**⚠️ Interview Trap:** `execCommand` is deprecated in modern specs but still fully functional in all browsers — this is the correct answer for "no external library" constraint.

**⚛️ Hooks:** `useRef`, `useState`, `useCallback`, `useEffect`

---

### P18 — Calendar Scheduler

🏢 **Asked at:** ServiceNow, VMware, Intuit, Broadcom

**What it builds:** A monthly calendar view with navigation, click-to-add events, event type color-coding (Meeting/Deadline/Holiday/Personal), today highlight, and event count dots per day.

**🧠 Core Approach — Calendar Grid Construction**

```js
const daysInMonth = new Date(year, month + 1, 0).getDate(); // day 0 of next month = last day of this month
const firstDay    = new Date(year, month, 1).getDay();       // 0=Sun, 1=Mon...

// Build cells array: null for empty leading days, then 1..daysInMonth
const cells = [];
for (let i = 0; i < firstDay; i++) cells.push(null);  // empty offset
for (let d = 1; d <= daysInMonth; d++) cells.push(d);
// Render in a 7-column grid
```

**Event Storage:** `{ [dateStr]: [...events] }` map built with `useMemo` from flat events array.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P19 — Interactive Network Diagram

🏢 **Asked at:** VMware, Broadcom, ServiceNow (infrastructure teams)

**What it builds:** An SVG node graph with draggable nodes, add/remove nodes and edges, node type icons, status indicators, hover-to-highlight connected nodes, and auto-layout.

**🧠 Core Approach — SVG Drag with Mouse Events**

```js
const onMouseDown = (e, id) => {
  const rect = svgRef.current.getBoundingClientRect();
  const node = nodes.find(n => n.id === id);
  setDragging({
    id,
    offsetX: e.clientX - rect.left - node.x, // cursor offset from node center
    offsetY: e.clientY - rect.top  - node.y,
  });
};

const onMouseMove = (e) => {
  if (!dragging) return;
  const rect = svgRef.current.getBoundingClientRect();
  setNodes(prev => prev.map(n =>
    n.id === dragging.id
      ? { ...n, x: e.clientX - rect.left - dragging.offsetX,
                 y: e.clientY - rect.top  - dragging.offsetY }
      : n
  ));
};
// Attach mousemove/mouseup to window (not SVG) to prevent losing drag on fast movement
```

**⚛️ Hooks:** `useState`, `useRef`, `useCallback`, `useEffect`

---

### P20 — Code Review / Diff Viewer

🏢 **Asked at:** VMware, Broadcom, GitHub-style companies

**What it builds:** A unified diff viewer with line-level inline comments, reply threads, overall review decision (Approve/Request Changes/Comment), and change statistics.

**🧠 Core Approach — Simple Diff Algorithm**

```js
function computeDiff(oldLines, newLines) {
  const result = [];
  let oi = 0, ni = 0;
  while (oi < oldLines.length || ni < newLines.length) {
    if (oi >= oldLines.length)            result.push({ type: "add",    content: newLines[ni++] });
    else if (ni >= newLines.length)       result.push({ type: "remove", content: oldLines[oi++] });
    else if (oldLines[oi] === newLines[ni]) { result.push({ type: "same", content: oldLines[oi] }); oi++; ni++; }
    else { result.push({ type: "remove", content: oldLines[oi++] });
           result.push({ type: "add",    content: newLines[ni++] }); }
  }
  return result;
}
```

**Comment Key:** `"${type}-${oldLine}-${newLine}"` uniquely identifies each diff line for comment storage.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P21–P30: E-Commerce & Fintech

---

### P21 — Product Listing Page (Meesho/Flipkart)

🏢 **Asked at:** Meesho, Flipkart

**What it builds:** E-commerce product listing with grid/list view toggle, multi-select filters (category, brand, price range, rating), sort options, add-to-cart/wishlist, skeleton loading, active filter chips.

**🧠 Core Approach:** `useMemo` for filtered+sorted results. Filter chips derived from active filter state. Cart count badge via `cart.length`. Grid/list toggle changes CSS `gridTemplateColumns`.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P22 — Payment Checkout Flow

🏢 **Asked at:** PayPal, Visa, Mastercard, Razorpay, Stripe

**What it builds:** A multi-step checkout (Cart → Address → Payment → Confirmation) with cart quantity management, address form validation, payment method selection (card/UPI/wallet), card number masking, and success animation.

**🧠 Core Approach — Step Machine**

```js
const [step, setStep] = useState(0); // 0=Cart, 1=Address, 2=Payment, 3=Confirm
// Each step validates before advancing
const next = () => { if (validateStep(step)) setStep(s => s + 1); };
```

**Card Number Formatting:**
```js
const formatCard = (val) => val.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
// "4111111111111111" → "4111 1111 1111 1111"
```

**⚛️ Hooks:** `useState`, `useCallback`

---

### P23 — Social Media Feed

🏢 **Asked at:** Sprinklr, Freshworks, Meta

**What it builds:** A Twitter/LinkedIn-style post feed with like/comment/share/bookmark, post creation with emoji picker, optimistic UI updates, infinite scroll, filter tabs (All/Following/Trending), and @mention/#hashtag highlighting.

**🧠 Core Approach — Optimistic UI**

```js
const handleLike = (postId) => {
  setFeed(prev => prev.map(p => p.id === postId
    ? { ...p, likes: p.likes + 1, liked: true } // optimistic update
    : p
  ));
  // API call would go here; on failure, revert:
  // setFeed(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes - 1, liked: false } : p));
};
```

**Mention/Hashtag Highlight:** Regex replace `@\w+` and `#\w+` with styled `<span>` elements.

**⚛️ Hooks:** `useState`, `useCallback`

---

### P24 — Investment Portfolio Tracker

🏢 **Asked at:** Fidelity, JP Morgan, Zerodha, Groww

**What it builds:** Add/remove stock holdings, live price simulation, P&L per holding, SVG pie chart for allocation, sector breakdown, gain/loss percentages, CSV export.

**🧠 Core Approach — SVG Pie Chart**

```js
// Convert allocation percentages to SVG arc paths using trigonometry
let cumulative = 0;
allocations.map(({ symbol, pct }) => {
  const startAngle = cumulative * 2 * Math.PI;
  const endAngle   = (cumulative + pct) * 2 * Math.PI;
  const x1 = 50 + 40 * Math.cos(startAngle); // 50,50 center, r=40
  const y1 = 50 + 40 * Math.sin(startAngle);
  const x2 = 50 + 40 * Math.cos(endAngle);
  const y2 = 50 + 40 * Math.sin(endAngle);
  const largeArc = pct > 0.5 ? 1 : 0;
  cumulative += pct;
});
```

**⚛️ Hooks:** `useState`, `useEffect`, `useMemo`

---

### P25 — Network / Infrastructure Monitor

🏢 **Asked at:** Cisco, Intel, VMware, Broadcom

**What it builds:** Live server health grid (CPU/Memory/Disk/Network metrics per server), status levels (healthy/warning/critical/offline), alert log with severity, uptime tracker, topology map.

**🧠 Core Approach:** `setInterval` ticks update all servers' metrics simultaneously. Status derived from metric thresholds. Alert log appended with new alerts each tick, capped to last N entries.

**⚛️ Hooks:** `useState`, `useEffect`, `useCallback`, `useRef`

---

### P26 — Agile Sprint Board

🏢 **Asked at:** Atlassian (Jira team), Thoughtworks, ServiceNow

**What it builds:** Full sprint board with 5 columns, story points, drag-and-drop tickets (native DnD), burndown chart (SVG), sprint velocity tracker, create/edit/delete tickets, epic grouping, and filters.

**🧠 Core Approach:** Same native DnD pattern as P02, but with story point tracking. Burndown chart plots ideal remaining points (linear decline) vs actual remaining points per day.

**⚛️ Hooks:** `useState`, `useMemo`, `useRef`

---

### P27 — Customer Support Chat Widget

🏢 **Asked at:** Freshworks, Zoho, Intercom, Zendesk

**What it builds:** Floating chat widget with bot auto-replies, typing indicator, suggested quick replies, conversation history, file attachment simulation, satisfaction rating, and agent handoff.

**🧠 Core Approach — Decision Tree Bot**

```js
const BOT_FLOWS = {
  default: { reply: "Hi! How can I help?", suggestions: ["Track order", "Return"] },
  "Track order": { reply: "Please share your order ID.", suggestions: ["Order delayed", "Wrong item"] },
};
// Current message selects the next flow node
const handleUserMessage = (msg) => {
  const flow = BOT_FLOWS[msg] || BOT_FLOWS.default;
  setTimeout(() => addBotMessage(flow.reply, flow.suggestions), 1000); // typing delay
};
```

**⚛️ Hooks:** `useState`, `useRef`, `useEffect`, `useCallback`

---

### P28 — Social Media Post Scheduler

🏢 **Asked at:** Sprinklr, Hootsuite, Buffer

**What it builds:** Post composer with per-platform character limits, date/time scheduler, multi-platform selection, content calendar week grid, draft/schedule/publish states, and per-platform preview.

**🧠 Core Approach:** Platform config object drives character limit display and color. Calendar week grid maps days to scheduled posts. Status machine: `draft → scheduled → published`.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P29 — Invoice Generator

🏢 **Asked at:** Intuit (QuickBooks), Zoho Books, Freshbooks, Walmart

**What it builds:** Full invoice creator — add/remove line items, auto-calculate subtotal/tax/discount/total, client info form, invoice numbering, multiple GST tax rates, print/download, and overdue detection.

**🧠 Core Approach — Derived Financial Calculations**

```js
const totals = useMemo(() => {
  const subtotal = lines.reduce((s, l) => s + l.qty * l.rate, 0);
  const taxTotal = lines.reduce((s, l) => s + (l.qty * l.rate * l.tax / 100), 0);
  const discount = invoice.discountType === "%" 
    ? subtotal * invoice.discount / 100 
    : invoice.discount;
  return { subtotal, taxTotal, discount, total: subtotal + taxTotal - discount };
}, [lines, invoice]);
```

**⚛️ Hooks:** `useState`, `useMemo`, `useRef`

---

### P30 — Transaction History & Analytics

🏢 **Asked at:** Visa, Mastercard, PayPal, Walmart Pay, Fidelity

**What it builds:** Transaction list with search, filters (type/date range/amount/status), spending by category bar chart (SVG), monthly trend line (SVG), CSV export, fraud flag, dispute flow, and pagination.

**🧠 Core Approach:** Multi-dimensional filter pipeline in `useMemo`. SVG bar chart normalizes category totals to percentage of max value for bar heights. Pagination slices the filtered result array.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P31–P40: IoT & Enterprise

---

### P31 — Device Manager

🏢 **Asked at:** Cisco, HP, Intel

**What it builds:** An IoT device management panel — list devices with status, connect/disconnect, real-time metric simulation per device, filter by type/status, rename devices, and firmware version tracking.

**🧠 Core Approach:** Each device has its own metric simulation running via a shared `setInterval`. Status derived from metric thresholds. Functional `setDevices` update (not snapshot) prevents stale state in the interval callback.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P32 — Survey Builder

🏢 **Asked at:** SurveyMonkey, Zoho, ServiceNow

**What it builds:** Drag-and-drop survey question builder with multiple question types (text, multiple choice, rating, yes/no, scale), question reordering, required toggle, preview mode, and response simulation.

**🧠 Core Approach:** Same schema-driven field approach as P04 (Form Builder), extended with question type configs. Preview mode renders the final survey from the schema. Drag-to-reorder uses the same native DnD splice pattern as P12.

**⚛️ Hooks:** `useState`, `useRef`

---

### P33 — CRM Pipeline

🏢 **Asked at:** Salesforce, HubSpot, Zoho CRM

**What it builds:** A sales funnel with stages (Lead → Prospect → Proposal → Negotiation → Closed Won/Lost), deal cards with value/probability, drag-and-drop between stages, pipeline value summary, and conversion rate stats.

**🧠 Core Approach:** Same column-based DnD as P02 (Trello Board). Pipeline value = `deals.filter(d => d.stage !== "Closed Lost").reduce((s, d) => s + d.value * d.probability / 100, 0)`.

**⚛️ Hooks:** `useState`, `useRef`

---

### P34 — Code Playground (LiveEdit)

🏢 **Asked at:** CodeSandbox, Replit, Google

**What it builds:** A live HTML/CSS/JS code editor with three panes, real-time preview in an iframe, error display, reset to starter code, and download as HTML file.

**🧠 Core Approach — iframe srcDoc**

```js
// Combine HTML + CSS + JS into a single document string
const preview = `
  <html><head><style>${css}</style></head>
  <body>${html}<script>${js}<\/script></body></html>
`;
// Inject via srcDoc (sandboxed, no navigation)
<iframe srcDoc={preview} sandbox="allow-scripts" title="preview" />
```

**⚠️ Interview Trap:** Using `src` with a blob URL requires cleanup. `srcDoc` is cleaner and safer for live preview.

**⚛️ Hooks:** `useState`, `useEffect`

---

### P35 — Ride Booking (Uber/Ola)

🏢 **Asked at:** Ola, Uber, Rapido

**What it builds:** A ride booking flow — enter pickup/dropoff, select vehicle type (auto/mini/prime), show fare estimate, book ride, simulate driver assignment and live ETA countdown.

**🧠 Core Approach — State Machine for Booking Phases**

```js
// Phases: idle → selecting → confirming → searching → riding → completed
const [phase, setPhase] = useState("idle");
// Each button drives a phase transition:
// "Book Ride" → "searching" → (timeout) → "riding" → (countdown) → "completed"
```

**ETA Countdown:** `setInterval` decrements `eta` every second. When `eta === 0`, transition to "arrived" state.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P36 — UPI Payment Interface

🏢 **Asked at:** PhonePe, Google Pay, NPCI, Paytm

**What it builds:** UPI payment flow — enter UPI ID, validate format, enter amount, choose payment method (UPI/wallet/bank), enter PIN with masking, and show animated success/failure screen.

**🧠 Core Approach:** UPI ID validation regex: `/^[a-zA-Z0-9._-]+@[a-zA-Z]+$/`. PIN input uses `type="password"` with controlled input for digit-only enforcement. Simulated success/failure based on random outcome after artificial delay.

**⚛️ Hooks:** `useState`, `useCallback`

---

### P37 — Trading Dashboard

🏢 **Asked at:** Zerodha, Upstox, JP Morgan, Goldman Sachs

**What it builds:** A live stock trading interface — order book (bids/asks), place buy/sell orders, portfolio positions with live P&L, order history, candlestick chart placeholder, and market depth view.

**🧠 Core Approach:** Order matching: `placeOrder` checks if a matching opposite order exists in the order book. If match found, execute trade and update positions. Price simulation tick updates all prices and recalculates live P&L.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P38 — LinkedIn Profile Editor

🏢 **Asked at:** LinkedIn, Sprinklr

**What it builds:** A LinkedIn-style profile with editable sections (headline, summary, experience, education, skills), inline editing on click, profile completion percentage, and connection count display.

**🧠 Core Approach:** `editingSection` state tracks which section is currently being edited. "Edit" button sets section ID; "Save" clears it. Profile completion % = count of filled fields / total fields × 100.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P39 — Fantasy Cricket Team Builder

🏢 **Asked at:** Dream11, MPL, Games24x7

**What it builds:** A fantasy cricket team selection interface — pick 11 players from a pool (batsmen/bowlers/all-rounders/wicket-keeper), enforce selection limits by role, show team credits budget, captain/vice-captain selection, and team score prediction.

**🧠 Core Approach:** Selection constraints enforced in the `togglePlayer` function: check role count limits before allowing selection. Credits remaining = `100 - selected.reduce((s, p) => s + p.credits, 0)`.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P40 — Browser DevTools Panel

🏢 **Asked at:** Google (Chrome DevTools team), Microsoft (Edge team)

**What it builds:** A simplified DevTools panel with tabs (Elements/Console/Network/Performance), a collapsible DOM tree viewer, console log simulator, network request list with timing bars, and a performance flame graph.

**🧠 Core Approach:** Recursive tree rendering for DOM nodes. Console entries stored as an array with type (log/warn/error/info). Network timing bar width = `(request.duration / maxDuration) * 100%`.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P41–P50: Infra & Dev Tools

---

### P41 — Data Backup Manager

🏢 **Asked at:** HP, VMware, Broadcom

**What it builds:** Backup job management — create/schedule jobs, run simulation with progress tracking, backup history with status, storage usage visualization, restore simulation, and retention policy settings.

**🧠 Core Approach:** Each backup job runs its own simulated progress interval. `jobs` state tracks per-job progress and status. History log accumulates completed/failed runs. Storage donut chart via SVG.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P42 — Loan Calculator (EMI)

🏢 **Asked at:** HDFC Bank, ICICI Bank, Intuit, Paytm

**What it builds:** EMI calculator with principal/rate/tenure inputs, instant EMI calculation, amortization schedule table, total interest visualization, and comparison of multiple loan scenarios.

**🧠 Core Approach — EMI Formula**

```js
const calculateEMI = (principal, annualRate, tenureMonths) => {
  const r = annualRate / 12 / 100; // monthly rate
  if (r === 0) return principal / tenureMonths;
  return (principal * r * Math.pow(1 + r, tenureMonths)) /
         (Math.pow(1 + r, tenureMonths) - 1);
};
```

**Amortization:** Each month: `interest = balance × r`, `principal = EMI - interest`, `balance -= principalPaid`.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P43 — Job Board

🏢 **Asked at:** LinkedIn, Naukri, Glassdoor, Indeed

**What it builds:** Job listing board with search, filters (location/salary/type/experience), job detail view, save job, apply simulation, and job recommendation based on viewed skills.

**🧠 Core Approach:** Multi-filter pipeline in `useMemo`. Saved jobs persisted to `localStorage`. Active job detail panel uses selected job ID state + `find()` lookup.

**⚛️ Hooks:** `useState`, `useMemo`, `useEffect`

---

### P44 — Mutual Fund SIP Calculator

🏢 **Asked at:** Zerodha (Coin), Groww, HDFC AMC

**What it builds:** SIP investment calculator — monthly investment, expected return %, tenure, projected value with compound growth, comparison chart (SVG) of invested vs returns, and goal-based planning.

**🧠 Core Approach — SIP Formula**

```js
const sipFutureValue = (monthly, rateAnnual, years) => {
  const r = rateAnnual / 12 / 100;
  const n = years * 12;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
};
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P45 — API Tester (Postman-lite)

🏢 **Asked at:** Postman, ServiceNow, Apigee

**What it builds:** HTTP request builder — URL, method (GET/POST/PUT/DELETE), headers editor, request body editor, send request (real fetch), response viewer with status/headers/body/timing, and request history.

**🧠 Core Approach:**

```js
const sendRequest = async () => {
  const start = Date.now();
  const res = await fetch(url, {
    method,
    headers: Object.fromEntries(headers.filter(h => h.key).map(h => [h.key, h.value])),
    body: method !== "GET" ? body : undefined,
  });
  const data = await res.json();
  setResponse({ status: res.status, data, time: Date.now() - start });
};
```

**⚛️ Hooks:** `useState`, `useCallback`

---

### P46 — Video Streaming UI

🏢 **Asked at:** Netflix, YouTube, Hotstar

**What it builds:** Video player interface — play/pause, seek bar with buffered progress, volume slider, playback speed, fullscreen, captions toggle, quality selector, and recommendation sidebar.

**🧠 Core Approach:** Uses native HTML5 `<video>` element with event listeners (`timeupdate`, `progress`, `ended`). Seek bar progress = `currentTime / duration * 100`. Buffered range from `video.buffered.end(0)`.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P47 — Collaborative Document Editor

🏢 **Asked at:** Notion, Google Docs team, Atlassian (Confluence)

**What it builds:** A multi-user document editor simulation — real-time cursor positions of other users, conflict resolution (last-write-wins), comment threads, version history, and share permissions.

**🧠 Core Approach:** Simulates collaboration with `setInterval` that generates mock "other user" cursor movements and edits. Operational Transform (OT) basics: each change carries a position and a revision number.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P48 — Food Delivery App (Zomato/Swiggy)

🏢 **Asked at:** Zomato, Swiggy, Uber Eats

**What it builds:** Restaurant listing, menu browsing, cart management, order placement, live order tracking with status stages (Placed → Preparing → Picked Up → Delivered), and estimated delivery time countdown.

**🧠 Core Approach — Order Status Machine**

```
Placed → Preparing (30s) → Picked Up (60s) → On the Way (120s) → Delivered
```

Each stage transitions via `setTimeout`. Cart total = `items.reduce((s, i) => s + i.price * i.qty, 0) + deliveryFee`.

**⚛️ Hooks:** `useState`, `useEffect`

---

### P49 — JSON Tree Visualiser

🏢 **Asked at:** MongoDB, Postman, any API-heavy team

**What it builds:** A collapsible JSON tree viewer — paste JSON, parse and render as expandable/collapsible tree nodes with type color-coding (string/number/boolean/null/array/object), copy path, and search within values.

**🧠 Core Approach — Recursive Component**

```jsx
function JSONNode({ data, depth }) {
  const [open, setOpen] = useState(depth < 2); // auto-expand first 2 levels
  if (typeof data === "object" && data !== null) {
    return (
      <div>
        <button onClick={() => setOpen(o => !o)}>{open ? "▼" : "▶"}</button>
        {open && Object.entries(data).map(([k, v]) => (
          <div key={k} style={{ paddingLeft: 16 }}>
            <span>{k}:</span> <JSONNode data={v} depth={depth + 1} />
          </div>
        ))}
      </div>
    );
  }
  return <span style={{ color: colorByType(data) }}>{JSON.stringify(data)}</span>;
}
```

**⚛️ Hooks:** `useState`

---

### P50 — Change Management Board

🏢 **Asked at:** ServiceNow, Jira Service Management

**What it builds:** ITIL-style change management — RFC (Request for Change) submission, change types (Normal/Standard/Emergency), CAB (Change Advisory Board) approval, change calendar, rollback plan, and post-implementation review.

**🧠 Core Approach:** Similar to P14 (Approval Workflow) but with ITIL-specific concepts. Change risk calculated from impact × urgency matrix. Calendar view shows changes scheduled for each date.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P51–P60: ITSM & Security

---

### P51 — SLA Dashboard

🏢 **Asked at:** ServiceNow, Servion

**What it builds:** A live SLA compliance dashboard — tickets with priority, SLA hours remaining, breached/at-risk/healthy status, compliance percentage gauge, and filter by priority.

**🧠 Core Approach:** SLA remaining = `(createdAt + SLA_HOURS * 3600000) - Date.now()`. Color coding: green if >50% time remaining, orange if 10-50%, red if <10% or breached. Live timer via `setInterval` ticks every minute.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P52 — IT Asset Inventory

🏢 **Asked at:** HP, ServiceNow

**What it builds:** Asset tracking system — list hardware/software assets with assignee, status (Active/Expiring Soon/Expired), expiry dates, search/filter, add/edit assets, and bulk export.

**🧠 Core Approach:** Expiry status calculated from `expiryDate - today`. If within 30 days → "Expiring Soon". Expired if date is past. Color-coded status badges with matching thresholds.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P53 — Incident Timeline

🏢 **Asked at:** ServiceNow, Palo Alto Networks

**What it builds:** An ITSM incident timeline — chronological event log (Detection → Acknowledgement → Updates → Resolution), add timeline entries, incident severity display, MTTR calculation, and postmortem export.

**🧠 Core Approach:** Events stored as array with `{ time, actor, type, desc }`. Timeline rendered top-to-bottom with connecting vertical line (CSS border-left). MTTR = `resolution.time - detection.time`.

**⚛️ Hooks:** `useState`

---

### P54 — Student Grade Book

🏢 **Asked at:** PowerSchool, Google

**What it builds:** Grade tracking spreadsheet — students as rows, assignments as columns, editable grade cells, auto-calculated averages, letter grade display, class statistics (mean/median/highest/lowest), and color-coded performance.

**🧠 Core Approach:** 2D grades state: `{ [student]: { [assignment]: grade } }`. Row average = `Object.values(grades[student]).reduce((s,g) => s+g, 0) / count`. Column average = same across all students for that assignment.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P55 — Course Enrollment System

🏢 **Asked at:** PowerSchool, Altimetrik

**What it builds:** University course enrollment — course list with seats available, schedule conflict detection, credit limit enforcement, add/drop courses, waitlist when full, and enrollment summary.

**🧠 Core Approach:** Seat availability = `course.seats - enrolled count`. Schedule conflict detection: check if any enrolled course has overlapping time with the new course. Credit total enforced client-side.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P56 — Quiz / Assessment Engine

🏢 **Asked at:** Google, PowerSchool

**What it builds:** A timed quiz with multiple-choice questions, countdown timer, progress indicator, per-question navigation, instant result scoring, answer review, and performance breakdown.

**🧠 Core Approach — Timer with requestAnimationFrame**

```js
// Countdown timer — same drift-free approach as P10
const tick = () => {
  const left = endRef.current - Date.now();
  if (left <= 0) { setTimeLeft(0); setPhase("results"); }
  else { setTimeLeft(left); rafRef.current = requestAnimationFrame(tick); }
};
```

**Scoring:** `correct = questions.filter((q, i) => answers[i] === q.answer).length`

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P57 — Firewall Rule Manager

🏢 **Asked at:** Palo Alto Networks

**What it builds:** Network firewall rule management — ordered rule list (src/dst/port/action), enable/disable rules, add/delete/reorder rules, rule priority drag, traffic simulation tester, and rule export.

**🧠 Core Approach — Rule Priority Order**

Firewall rules are evaluated top-to-bottom (first match wins). Drag-to-reorder uses splice pattern from P12. Traffic test: iterate rules in order, return first matching rule's action.

```js
const testTraffic = (src, dst, port) => {
  for (const rule of rules.filter(r => r.enabled)) {
    if (matches(rule.src, src) && matches(rule.dst, dst) && matches(rule.port, port))
      return rule.action; // "Allow" or "Deny"
  }
  return "Deny"; // implicit deny all
};
```

**⚛️ Hooks:** `useState`

---

### P58 — Network Packet Analyser

🏢 **Asked at:** Palo Alto Networks, HP

**What it builds:** A Wireshark-like packet capture UI — live packet feed (simulated), protocol filtering, packet detail inspector, statistics (packets/sec, bytes/sec), capture start/stop, and protocol breakdown chart.

**🧠 Core Approach:** `setInterval` generates mock packets at a configurable rate. Each packet has `{ src, dst, protocol, length, info }`. Filter applies protocol and IP-contains check. Statistics recalculated with `useMemo` on the packets array.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P59 — VPN Session Manager

🏢 **Asked at:** Palo Alto Networks, HP

**What it builds:** Active VPN session management — list connected users with IP/location/duration/bandwidth, disconnect individual sessions, session detail view, bandwidth usage charts, geo-location flags, and audit log.

**🧠 Core Approach:** Session duration live-updated via `setInterval`. Bandwidth in/out shown as human-readable (KB/MB/GB). `formatDur(ms)` converts milliseconds to `HH:MM:SS` string for uptime display.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P60 — Password Vault

🏢 **Asked at:** Palo Alto Networks, Google

**What it builds:** A browser-based password manager — store credentials per site, master password lock, password strength meter, copy-to-clipboard, auto-generate strong passwords, category filtering, and reveal/hide toggles.

**🧠 Core Approach — Password Generator**

```js
const genPassword = (len, useUpper, useNumbers, useSymbols) => {
  let pool = "abcdefghijklmnopqrstuvwxyz";
  if (useUpper)   pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (useNumbers) pool += "0123456789";
  if (useSymbols) pool += "!@#$%^&*";
  return Array.from({ length: len }, () => pool[Math.floor(Math.random() * pool.length)]).join("");
};
```

**Password Strength:** Score based on length + character set variety → Weak/Fair/Strong/Very Strong.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P61–P70: HR & E-Commerce

---

### P61 — Employee Directory

🏢 **Asked at:** Servion, Altimetrik, HP

**What it builds:** Company employee directory — search by name/role/department, org hierarchy view, employee profile cards with contact info, department filter, org chart tree, and "reports to" chain.

**🧠 Core Approach:** Directory filtered with `useMemo` on search + department state. Org chart is recursive: find top-level employees (no manager), then recursively render their `reports` array. Profile modal shows full details on click.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P62 — Leave Request Manager

🏢 **Asked at:** Servion, Workday, Altimetrik

**What it builds:** Employee leave management — submit leave requests (type/dates/reason), leave balance tracker per type (Annual/Sick/Casual), manager approval/rejection, calendar view of approved leaves, and balance deduction on approval.

**🧠 Core Approach:** `daysBetween(start, end) = Math.round((endDate - startDate) / 86400000) + 1`. Balance deducted only when status moves to "Approved". Leave request validation checks sufficient balance before submission.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P63 — Payslip Generator

🏢 **Asked at:** Intuit, Servion, HP

**What it builds:** Monthly payslip generator — select employee and month, display earnings breakdown (basic/HRA/allowances) and deductions (PF/tax/insurance), calculate gross/net pay, print-ready layout, and PDF export simulation.

**🧠 Core Approach:** `net = gross - totalDeductions`. Gross = `basic + HRA + allowances`. All values derived with `useMemo` from selected employee + override inputs. Print: `window.print()` with `@media print` CSS to hide controls.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P64 — Recruitment Pipeline

🏢 **Asked at:** Servion, Altimetrik, Google

**What it builds:** ATS (Applicant Tracking System) — candidate pipeline across 6 stages (Applied → Screening → Interview → Offer → Hired/Rejected), stage advancement, rejection with reason, pipeline funnel chart, and time-in-stage tracking.

**🧠 Core Approach:** Same column/stage model as P02 (Trello). Stage badge color-coded. Funnel chart: count candidates per stage, render bars proportional to count. Rejection reason dropdown shown conditionally when moving to "Rejected" stage.

**⚛️ Hooks:** `useState`

---

### P65 — Attendance Tracker

🏢 **Asked at:** PowerSchool, Servion

**What it builds:** Classroom/team attendance — daily roster with Present/Late/Absent status per person, date navigation, bulk mark-all, attendance percentage per student, monthly heatmap, and export to CSV.

**🧠 Core Approach:** Records stored as `{ [date]: { [name]: status } }`. Attendance % = `days where status === "Present"` / total days × 100. Heatmap: render calendar grid, color each cell by that day's attendance rate.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P66 — Product Comparison Tool

🏢 **Asked at:** HP, Google Shopping

**What it builds:** Side-by-side product comparison — add up to 3 products to comparison tray, tabular spec comparison, highlight best value per spec row, overall score ranking, and share comparison link.

**🧠 Core Approach:** Tray limited to 3 items. Comparison table renders specs as rows, products as columns. "Best" highlight: for numeric specs find `Math.max()` across compared products, apply green badge. For text specs, no highlight.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P67 — Flash Sale Countdown

🏢 **Asked at:** Intuit, E-Commerce companies (Flipkart Big Billion Day–style)

**What it builds:** Flash sale timer with countdown display, product list with sale price/original price/discount %, stock quantity that decrements on "Buy Now", sold-out detection, urgency indicators, and sale-ended state.

**🧠 Core Approach:** `setInterval` decrements `timeLeft` every second. When `timeLeft === 0`, sale ends and all "Buy Now" buttons disable. Stock decrement: `setProducts(p => p.map(x => x.id === id ? { ...x, stock: x.stock - 1 } : x))`.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P68 — Wishlist & Saved Items

🏢 **Asked at:** Intuit, HP, E-Commerce companies

**What it builds:** Product wishlist management — save/unsave items, move to cart, sort (price/name/date added), filter by category/availability, share wishlist, and price drop alerts.

**🧠 Core Approach:** `wishlist` is a `Set` of product IDs for O(1) add/remove/check. `useMemo` derives displayed items from wishlist + catalog + filters. Move to cart removes from wishlist, adds to cart state.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P69 — Dark/Light Theme Switcher

🏢 **Asked at:** Google, Intuit

**What it builds:** A theme switcher with 3 modes (light/dark/system), localStorage persistence, CSS custom property injection, `prefers-color-scheme` media query detection, and live preview on all component types.

**🧠 Core Approach:**

```js
// Detect system preference
const getInitTheme = () => {
  const stored = localStorage.getItem("theme-pref");
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

// Apply theme by setting CSS vars on :root
document.documentElement.setAttribute("data-theme", theme);
// CSS: [data-theme="dark"] { --bg: #000; --text: #fff; }
```

**⚛️ Hooks:** `useState`, `useEffect`

---

### P70 — Drag-and-Drop File Organiser

🏢 **Asked at:** Google Drive, HP

**What it builds:** File manager with draggable files and folder targets — drag files into folders, create/rename/delete folders, breadcrumb navigation, file type icons, multi-select with Ctrl+click, and move/copy operations.

**🧠 Core Approach:** `files` state is a flat array with `folderId` property. Dragging file to folder updates its `folderId`. Breadcrumb path computed by traversing folder parent chain. Multi-select stores selected IDs in a `Set`.

**⚛️ Hooks:** `useState`, `useRef`

---

## P71–P80: UX & DevOps

---

### P71 — Onboarding Wizard

🏢 **Asked at:** ServiceNow, Salesforce, Freshworks

**What it builds:** A multi-step onboarding flow — step progress indicator, per-step form validation before advance, back/next navigation, optional steps that can be skipped, completion percentage, and summary review before submit.

**🧠 Core Approach — Linear Step Validation**

```js
const canAdvance = () => validateStep(currentStep, formData);
// Each step has its own validation rules
// Progress bar: (currentStep / totalSteps) * 100
// Step indicator shows completed (✓) / current (●) / upcoming (○)
```

**⚛️ Hooks:** `useState`, `useCallback`

---

### P72 — Widget Dashboard (Customizable)

🏢 **Asked at:** ServiceNow, Grafana team, Salesforce

**What it builds:** A dashboard with draggable, resizable widgets (like Grafana) — add/remove widgets, drag to reorder, minimize/maximize individual widgets, save layout to localStorage, and widget type selector.

**🧠 Core Approach:** Widget positions stored as `{ id, x, y, w, h }` objects. Drag events update position. Layout saved to localStorage on every change. Minimized state toggled per widget ID in a `Set`.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P73 — Log Viewer

🏢 **Asked at:** Datadog, Splunk, ServiceNow

**What it builds:** A real-time log streaming viewer — live log generation, filter by level (INFO/WARN/ERROR/DEBUG), text search, log level count badges, auto-scroll to bottom, pause/resume stream, and export logs.

**🧠 Core Approach — Auto-Scroll Behavior**

```js
const logEndRef = useRef(null);
useEffect(() => {
  if (autoScroll) logEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [logs, autoScroll]);
// Detect manual scroll up → disable autoScroll
const onScroll = (e) => {
  const { scrollTop, scrollHeight, clientHeight } = e.target;
  setAutoScroll(scrollTop + clientHeight >= scrollHeight - 10);
};
```

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P74 — Notification Preferences

🏢 **Asked at:** Slack, ServiceNow, Freshworks

**What it builds:** A granular notification settings panel — channel toggles (email/push/SMS/in-app) per notification category, quiet hours configuration, digest frequency, do-not-disturb schedule, and save/reset preferences.

**🧠 Core Approach:** Deep nested preferences state: `{ [category]: { [channel]: boolean } }`. Immutable nested update: `setPrefs(p => ({ ...p, [cat]: { ...p[cat], [channel]: val } }))`. Dirty state detection: `JSON.stringify(current) !== JSON.stringify(saved)` enables Save button.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P75 — Collaborative Notes

🏢 **Asked at:** Notion, Confluence (Atlassian), Evernote

**What it builds:** Multi-note app with sidebar list, Markdown-supported editor, auto-save with "last saved" timestamp, shared/private notes toggle, tags, search within notes, and note export.

**🧠 Core Approach:** `useDebounce` on note content triggers auto-save after 500ms inactivity. Markdown preview rendered with regex transforms: `**text**` → `<strong>`, `# heading` → `<h1>`, etc. (without a library).

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P76 — Kanban with Swimlanes

🏢 **Asked at:** Atlassian, Thoughtworks

**What it builds:** Advanced Kanban board with horizontal swimlanes (by team/epic) — tickets within swimlanes, cross-swimlane drag, WIP (Work-in-Progress) limits per column, WIP limit violation warnings, and swimlane collapse.

**🧠 Core Approach:** 2D board structure: `{ [swimlane]: { [column]: [...tickets] } }`. WIP limit: count tickets per column across all swimlanes. Red highlight when column exceeds limit. Drag tracking: `{ swimlane, col, id }` in ref.

**⚛️ Hooks:** `useState`, `useRef`

---

### P77 — Sprint Planner

🏢 **Asked at:** Atlassian, Thoughtworks, ServiceNow

**What it builds:** Sprint planning tool — product backlog, drag tickets to sprint, capacity planning by team member, story point budgeting, sprint goal setting, velocity chart (past sprints SVG), and sprint finalization.

**🧠 Core Approach:** `sprintCapacity` = sum of member capacities. `sprintLoad` = sum of story points in sprint backlog. Overloaded state: `sprintLoad > sprintCapacity`. Velocity chart renders last N sprints as bar chart.

**⚛️ Hooks:** `useState`, `useMemo`, `useRef`

---

### P78 — Code Review Diff (Enhanced)

🏢 **Asked at:** GitHub, GitLab, Bitbucket

**What it builds:** Enhanced diff viewer — side-by-side or unified view toggle, multiple file diffs, comment resolution tracking, approve with conditions, pull request metadata, and merge readiness checklist.

**🧠 Core Approach:** Extended P20 with side-by-side mode: render old code in left column, new code in right column, aligning same line numbers. Comment resolution state: `{ [commentId]: resolved }`.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P79 — CI/CD Pipeline Visualiser

🏢 **Asked at:** GitHub Actions team, Jenkins/Atlassian, ServiceNow

**What it builds:** A visual CI/CD pipeline — stages (Build → Test → Deploy → Verify), per-stage job status, live log streaming per job, parallel job execution visualisation, pipeline re-run, and deployment history.

**🧠 Core Approach — Parallel Stage Simulation**

```js
const runPipeline = async () => {
  for (const stage of pipeline.stages) {
    // Run all jobs in a stage concurrently
    await Promise.all(stage.jobs.map(job => runJob(job.id)));
    // Advance to next stage only when all jobs in current stage complete
  }
};
```

Visual: stages laid out horizontally, jobs within each stage vertically. Status colors: grey/yellow/green/red.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P80 — Markdown Editor

🏢 **Asked at:** GitHub, Notion, Stack Overflow (editor)

**What it builds:** Split-pane Markdown editor — write Markdown on left, live HTML preview on right, toolbar for common syntax, word count, table of contents generation, and export as .md file.

**🧠 Core Approach — Client-Side Markdown Parser (no library)**

```js
const parseMarkdown = (text) => text
  .replace(/^# (.+)/gm, "<h1>$1</h1>")
  .replace(/^## (.+)/gm, "<h2>$1</h2>")
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\*(.+?)\*/g, "<em>$1</em>")
  .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
  .replace(/\n/g, "<br>");
```

**⚠️ Interview Trap:** Using `dangerouslySetInnerHTML` with unsanitized user input is an XSS vulnerability. In production, sanitize with DOMPurify.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P81–P90: Observability & Auth

---

### P81 — Feature Flag Manager

🏢 **Asked at:** LaunchDarkly, Optimizely, Atlassian

**What it builds:** Feature flag management dashboard — create/edit/delete flags, enable/disable per environment (dev/staging/prod), percentage rollout slider, user targeting rules, flag evaluation preview, and change audit log.

**🧠 Core Approach:** Flag state: `{ [flagKey]: { enabled, environments: {}, rollout: 0-100, rules: [] } }`. Evaluation: check rules → check rollout (hash user ID to 0-100) → check global enabled. Change log appended with every edit.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P82 — Error Monitoring Dashboard

🏢 **Asked at:** Sentry, Datadog, New Relic

**What it builds:** Application error tracking — error list with stack traces, occurrence count, affected users count, group by error type, resolve/ignore errors, error rate chart over time, and alert threshold settings.

**🧠 Core Approach:** Errors grouped by `error.type + error.message`. Occurrence count = group length. Chart: bucket errors into time intervals (hourly), render as SVG bar/line chart. Resolve action sets `status: "resolved"` and hides from default view.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P83 — Server Health Monitor

🏢 **Asked at:** AWS (internal tools), Cisco, HP

**What it builds:** Server infrastructure health grid — real-time CPU/memory/disk per server, status (healthy/warning/critical), alert history, threshold configuration, maintenance mode toggle, and multi-region view.

**🧠 Core Approach:** Extends P25 (Network Monitor) with configurable alert thresholds per metric. Maintenance mode suppresses alerts for a server. Status derived: `cpu > 90 || memory > 90 → critical`, `> 70 → warning`, else `healthy`.

**⚛️ Hooks:** `useState`, `useEffect`, `useCallback`, `useRef`

---

### P84 — Cloud Cost Explorer

🏢 **Asked at:** AWS (Cost Explorer team), Azure, GCP

**What it builds:** Cloud cost analysis dashboard — cost breakdown by service/region/team, date range picker, budget vs actual chart (SVG), cost anomaly detection, cost allocation tags, and forecast projection.

**🧠 Core Approach:** Costs aggregated by dimension (service/region/team) with `useMemo`. SVG grouped bar chart: each group = one month, bars = services. Anomaly = cost > `mean + 2 * stdDev` of last N periods.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P85 — DNS Record Manager

🏢 **Asked at:** Cloudflare, Route53 team (AWS), HP

**What it builds:** DNS zone editor — manage A/AAAA/CNAME/MX/TXT records, add/edit/delete records, TTL configuration, record validation, propagation status simulation, and zone export.

**🧠 Core Approach:** Record validation per type: A → IPv4 regex, AAAA → IPv6 regex, CNAME → hostname regex, MX → must have priority + hostname. Propagation simulated via `setTimeout` transitions through `pending → propagating → active` states.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P86 — Security Audit Log

🏢 **Asked at:** Palo Alto Networks, ServiceNow, AWS (CloudTrail team)

**What it builds:** Security event audit log — chronological list of auth/access/change events, severity filtering, actor/resource/action columns, event detail drawer, suspicious activity highlighting, and export to SIEM format.

**🧠 Core Approach:** Events color-coded by severity (Critical/High/Medium/Low/Info). Suspicious activity: consecutive failed logins, off-hours access, privilege escalation patterns. Detail drawer slides in with full event payload in JSON view.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P87 — Two-Factor Authentication Setup

🏢 **Asked at:** Google (Authenticator team), Okta, Auth0

**What it builds:** 2FA enrollment flow — QR code display (SVG simulation), TOTP code entry and verification, backup codes generation, recovery flow, device trust management, and 2FA disable confirmation.

**🧠 Core Approach:**

```js
// TOTP verification simulation (real impl uses time-based OTP algorithm)
const verifyTOTP = (code) => {
  // In real life: RFC 6238 TOTP algorithm
  // For demo: accept "123456" or any 6-digit code
  return /^\d{6}$/.test(code);
};
// QR code rendered as SVG grid with random black/white cells encoding the mock URI
```

**⚛️ Hooks:** `useState`, `useEffect`

---

### P88 — Role & Permission Manager

🏢 **Asked at:** Okta, Auth0, ServiceNow

**What it builds:** RBAC (Role-Based Access Control) admin panel — define roles, assign permissions to roles, assign roles to users, permission inheritance matrix, effective permissions calculator, and audit trail.

**🧠 Core Approach:** Permission matrix: rows = permissions, columns = roles. Check cell to grant. Effective user permissions = union of all permissions from all assigned roles. `canDo(user, permission) = user.roles.some(r => roles[r].permissions.includes(permission))`.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P89 — API Key Manager

🏢 **Asked at:** Stripe, Twilio, AWS

**What it builds:** API key lifecycle management — generate keys with scopes, list keys with last-used timestamp, revoke/regenerate, key prefix display (never show full key after creation), environment labels (test/live), and usage statistics.

**🧠 Core Approach:**

```js
// Generate a mock API key
const generateKey = (prefix) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const key = Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `${prefix}_${key}`;
};
// After creation, only show prefix: "sk_live_1234...****"
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P90 — OAuth Consent Screen

🏢 **Asked at:** Google (OAuth team), Microsoft (Azure AD), Okta

**What it builds:** An OAuth 2.0 authorization consent page — app branding display, requested scopes list with descriptions, scope grouping (profile/email/calendar/etc.), "Allow / Deny" flow, remember decision, and scope detail expansion.

**🧠 Core Approach:** Scopes displayed with risk level (low/medium/high) based on scope sensitivity. User can selectively toggle optional scopes. Required scopes cannot be unchecked. On "Allow", generate mock authorization code and redirect (simulation).

**⚛️ Hooks:** `useState`

---

## P91–P100: Analytics & Project Mgmt

---

### P91 — Spreadsheet Grid

🏢 **Asked at:** Google Sheets team, Airtable, Smartsheet

**What it builds:** A mini spreadsheet — editable cells, column/row headers (A1 notation), formula support (`=SUM`, `=AVG`, `=COUNT`), cell selection, copy/paste, bold/italic formatting per cell, and export to CSV.

**🧠 Core Approach — Formula Evaluation**

```js
const evaluateCell = (value, cells) => {
  if (!value.startsWith("=")) return value;
  if (value.startsWith("=SUM(")) {
    const range = parseRange(value); // e.g., "A1:A5"
    return range.map(cellId => Number(cells[cellId]?.value || 0)).reduce((s, v) => s + v, 0);
  }
  // etc.
};
```

**⚛️ Hooks:** `useState`, `useMemo`, `useRef`

---

### P92 — Heatmap Calendar

🏢 **Asked at:** GitHub (contribution graph), Strava, GitLab

**What it builds:** A GitHub-style contribution heatmap calendar — 52-week grid, intensity color scale (0 commits → dark green), hover tooltip with date/count, month labels, total stats, and data range selector.

**🧠 Core Approach:**

```js
// Build 52×7 grid of days
const weeks = Array.from({ length: 52 }, (_, weekIdx) =>
  Array.from({ length: 7 }, (_, dayIdx) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + weekIdx * 7 + dayIdx);
    return { date, count: data[dateStr(date)] || 0 };
  })
);
// Color: intensity = count / maxCount → pick from 5-color scale
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P93 — Realtime Analytics Chart

🏢 **Asked at:** Mixpanel, Amplitude, Datadog

**What it builds:** Live analytics dashboard — rolling line charts for page views/sessions/conversions, date range picker, metric comparison, anomaly highlighting, funnel chart, and cohort breakdown.

**🧠 Core Approach:** Rolling window chart: keep last N data points, shift left on each new tick. SVG polyline redraws from new points array. Multiple series on same SVG canvas with different colors and legend.

**⚛️ Hooks:** `useState`, `useEffect`, `useMemo`, `useRef`

---

### P94 — Order Management System

🏢 **Asked at:** Shopify, Amazon, Flipkart

**What it builds:** E-commerce order management — order list with status (Placed/Processing/Shipped/Delivered/Returned), order detail view, status update actions, bulk operations, shipment tracking simulation, and revenue summary.

**🧠 Core Approach:** Order status state machine — each status has valid next states. Status badge colors. Bulk select with checkbox. Revenue calculated from completed orders only.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P95 — Shopping Cart

🏢 **Asked at:** Flipkart, Amazon, Meesho, Myntra

**What it builds:** Full shopping cart — add/remove items, quantity update, price recalculation, coupon code application, address selection, order summary with tax breakdown, and place order flow.

**🧠 Core Approach:**

```js
const cartTotal = useMemo(() => ({
  subtotal: items.reduce((s, i) => s + i.price * i.qty, 0),
  discount: couponApplied ? subtotal * 0.1 : 0,
  tax: (subtotal - discount) * 0.18,
  total: subtotal - discount + tax,
}), [items, couponApplied]);
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P96 — Gantt Chart

🏢 **Asked at:** Microsoft Project team, Monday.com, Asana

**What it builds:** A project Gantt chart — tasks with start/end dates, horizontal bars on a timeline, task dependencies (arrows), critical path highlighting, progress fill within bars, zoom levels (day/week/month), and drag to resize bars.

**🧠 Core Approach — Date-to-Pixel Mapping**

```js
const dateToX = (date) => {
  const dayOffset = (date - chartStart) / 86400000; // days from chart start
  return dayOffset * dayWidth; // pixels
};
const barWidth = (task) => (task.endDate - task.startDate) / 86400000 * dayWidth;
```

**⚛️ Hooks:** `useState`, `useMemo`, `useRef`

---

### P97 — Retrospective Board

🏢 **Asked at:** Atlassian, Thoughtworks, ServiceNow

**What it builds:** Agile retrospective board — three columns (Went Well/Improve/Actions), sticky note cards, anonymous voting with vote count, group similar cards, timer for discussion, export to PDF simulation, and facilitator mode.

**🧠 Core Approach:** Votes stored as `{ [cardId]: Set<userId> }`. Toggle vote: add if not voted, remove if voted. Sorting by votes: `cards.sort((a,b) => votes[b.id]?.size - votes[a.id]?.size)`.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P98 — Org Chart Visualiser

🏢 **Asked at:** Workday, ServiceNow, Atlassian

**What it builds:** Interactive organizational chart — tree layout from JSON data, expand/collapse subtrees, zoom/pan on the SVG canvas, search by name/role, highlight reporting chain, and export as image.

**🧠 Core Approach — Tree Layout Algorithm**

```js
// Assign x,y positions to each node via BFS
const layoutTree = (root) => {
  const positions = {};
  const queue = [{ node: root, x: 0, depth: 0 }];
  while (queue.length) {
    const { node, x, depth } = queue.shift();
    positions[node.id] = { x, y: depth * 120 };
    node.children?.forEach((child, i) => queue.push({ node: child, x: x + (i - node.children.length/2) * 160, depth: depth + 1 }));
  }
  return positions;
};
```

**⚛️ Hooks:** `useState`, `useMemo`, `useRef`

---

### P99 — Time Tracker

🏢 **Asked at:** Toggl, Harvest, Jira (time tracking)

**What it builds:** Work time tracker — start/stop timer per task, manual time entry, daily/weekly summary, project/task tagging, billable hours flagging, idle time detection, and export timesheet.

**🧠 Core Approach:** Active timer runs with `requestAnimationFrame` + `Date.now()` (same pattern as P10). Completed entries stored as `{ task, project, start, end, duration }`. Weekly total = sum of entries in date range.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P100 — Expense Report Submitter

🏢 **Asked at:** Intuit, SAP Concur, Workday

**What it builds:** Corporate expense report — add line items with receipt upload simulation, category coding, multi-level approval routing based on amount, policy violation detection, mileage calculator, and PDF generation.

**🧠 Core Approach:** Policy violations: personal items in wrong category, amount exceeds per-diem limit. Approval routing same as P14. Receipt upload uses File API with preview. Total auto-calculated as items are added.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P101–P110: Developer Tools

---

### P101 — Regex Tester

🏢 **Asked at:** Any developer tools company, Google

**What it builds:** Interactive regex playground — input pattern and test string, highlight all matches inline, capture group breakdown, flag toggles (g/i/m/s), common pattern library, regex explanation, and match count.

**🧠 Core Approach:**

```js
const runRegex = (pattern, flags, testStr) => {
  try {
    const regex = new RegExp(pattern, flags);
    const matches = [...testStr.matchAll(regex)];
    return { matches, groups: matches.map(m => m.groups) };
  } catch (e) {
    return { error: e.message }; // invalid regex → show error, don't crash
  }
};
```

**Highlight Matches:** Split test string into matched/unmatched segments, render matched segments with `<mark>` styling.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P102 — JSON Formatter

🏢 **Asked at:** Any backend/API team

**What it builds:** JSON formatter and validator — paste raw JSON, format with indentation, collapse/expand nodes, syntax error location highlighting, minify mode, key search, copy formatted output, and schema validation.

**🧠 Core Approach:**

```js
const formatJSON = (input) => {
  try {
    const parsed = JSON.parse(input);
    return { formatted: JSON.stringify(parsed, null, 2), error: null };
  } catch (e) {
    // e.message contains position info: "Unexpected token } at position 45"
    return { formatted: null, error: e.message };
  }
};
```

**Tree View:** Same recursive `JSONNode` component as P49.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P103 — Color Palette Generator

🏢 **Asked at:** Figma team, Adobe, Canva

**What it builds:** Color palette tool — pick base color, generate complementary/triadic/analogous/monochromatic palettes, hex/RGB/HSL conversion display, copy color codes, export as CSS variables, contrast ratio checker (WCAG), and palette history.

**🧠 Core Approach — HSL Color Math**

```js
// Convert hex to HSL for palette generation
const hexToHsl = (hex) => { /* RGB → HSL conversion */ };

// Complementary: hue + 180°
// Triadic: hue + 120°, hue + 240°
// Analogous: hue ± 30°
// Monochromatic: same hue, vary lightness

// WCAG contrast ratio
const contrastRatio = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P104 — Design Token Editor

🏢 **Asked at:** Figma, Adobe (Spectrum design system), Shopify (Polaris)

**What it builds:** Design token management — create/edit/delete tokens (colors, spacing, typography, shadows), token categories, live preview panel applying tokens, export as CSS/JSON/Sass, and token aliasing (reference other tokens).

**🧠 Core Approach:** Tokens stored as `{ [name]: { category, value, type } }`. CSS export: `Object.entries(tokens).map(([k,v]) => `--${k}: ${v.value};`).join('\n')`. Preview panel uses inline styles from token values. Alias tokens resolved at export time.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P105 — Accessibility Checker

🏢 **Asked at:** Google (a11y team), Microsoft, Deque Systems

**What it builds:** A WCAG accessibility checker simulation — paste HTML or input a URL, run checks for common a11y issues (missing alt text, low contrast, missing form labels, skip links), severity levels, fix suggestions, and pass/fail summary.

**🧠 Core Approach:**

```js
const runChecks = (html) => [
  { rule: "img-alt",       pass: /<img(?![^>]*alt=)/gi.test(html) === false,  fix: "Add alt attribute to all images" },
  { rule: "label-for",     pass: /<input(?![^>]*id=)/gi.test(html) === false,  fix: "Associate labels with form inputs" },
  { rule: "heading-order", pass: checkHeadingOrder(html),                      fix: "Don't skip heading levels" },
  // ...
];
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P106 — Webhook Inspector

🏢 **Asked at:** Stripe, Twilio, GitHub (webhooks), Postman

**What it builds:** A webhook debugging tool — generate a unique endpoint URL, display incoming webhook payloads in real-time (simulated), payload diff between events, request headers inspection, resend event, and event type filtering.

**🧠 Core Approach:** Simulated webhook events generated via `setInterval`. Each event has `{ id, timestamp, eventType, payload, headers, status }`. New events prepended to list. Payload displayed in formatted JSON tree (P49's JSONNode component).

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P107 — Environment Variables Manager

🏢 **Asked at:** Vercel, Netlify, Heroku, Railway

**What it builds:** `.env` file manager — list variables per environment (dev/staging/prod), add/edit/delete variables, show/hide sensitive values, bulk import from `.env` file text, copy as export commands, and variable validation.

**🧠 Core Approach:** Vars stored as `{ [env]: { [key]: { value, sensitive } } }`. Parse `.env` text: split by newlines, regex each line as `KEY=VALUE`. Sensitive values shown as `***` by default, revealed on hover/click. Copy as `export KEY=VALUE` format.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P108 — Meeting Room Booking

🏢 **Asked at:** Google (Workspace), Microsoft (Teams), ServiceNow

**What it builds:** Conference room booking system — room list with capacity/amenities, calendar view of room bookings, book a slot, conflict detection, recurring meeting setup, invite attendees, and room availability heatmap.

**🧠 Core Approach — Conflict Detection**

```js
const hasConflict = (roomId, date, startTime, endTime) => {
  return bookings.some(b =>
    b.roomId === roomId &&
    b.date === date &&
    !(endTime <= b.startTime || startTime >= b.endTime) // overlap check
  );
};
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P109 — Team Chat Interface

🏢 **Asked at:** Slack, Microsoft Teams, Freshworks

**What it builds:** A Slack-like team chat — channel list (public/private), DM list, message thread with replies, emoji reactions, message search, unread badge counts, online presence indicators, and file sharing simulation.

**🧠 Core Approach:** Messages stored per channel: `{ [channelId]: [...messages] }`. Reactions: `{ [msgId]: { [emoji]: Set<userId> } }` — toggle with same Set pattern as P97. Thread replies keyed by parent message ID. Unread count = messages since `lastRead[channelId]`.

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P110 — Poll & Survey Creator

🏢 **Asked at:** SurveyMonkey, Typeform, Zoho

**What it builds:** Poll/survey creation and results — create multiple choice/rating/text questions, share survey link, collect responses (simulated), real-time results chart, response breakdown per question, and export results.

**🧠 Core Approach:** Response tallying: `responses.reduce((acc, r) => { acc[r.questionId][r.answer] = (acc[r.questionId][r.answer] || 0) + 1; return acc; }, {})`. Results rendered as bar chart: `(count / total) * 100` for bar widths.

**⚛️ Hooks:** `useState`, `useMemo`

---

## P111–P120: Enterprise Platform

---

### P111 — Document Version Control

🏢 **Asked at:** Notion, Confluence, Google Docs

**What it builds:** Document versioning system — create/edit documents, automatic version snapshots, version history list with diffs, restore to any version, branching (experimental), and version comparison side-by-side.

**🧠 Core Approach:**

```js
// Save snapshot on every explicit "Save" action
const saveVersion = () => {
  setVersions(v => [...v, {
    id: v.length + 1,
    content: currentContent,
    savedAt: new Date().toISOString(),
    author: "You",
    message: commitMessage,
  }]);
};
// Restore: set currentContent to selected version's content
```

Diff between versions uses same algorithm as P20 (line-level diff).

**⚛️ Hooks:** `useState`, `useMemo`

---

### P112 — Video Call Lobby

🏢 **Asked at:** Zoom, Google Meet team, Microsoft (Teams)

**What it builds:** Pre-call lobby — camera/mic preview, device selector (camera/microphone/speaker), background blur toggle, virtual background selector, audio level meter, admit/deny participants (host), and join call confirmation.

**🧠 Core Approach:**

```js
// Access camera/mic via getUserMedia
const startPreview = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
  videoRef.current.srcObject = stream;
};
// Audio level meter via AudioContext + AnalyserNode
const analyser = audioCtx.createAnalyser();
source.connect(analyser);
// Read analyser.getByteTimeDomainData() to get volume level
```

**⚛️ Hooks:** `useState`, `useEffect`, `useRef`

---

### P113 — OKR Tracker

🏢 **Asked at:** Google (internal tooling), Workday, Lattice

**What it builds:** OKR (Objectives & Key Results) management — create objectives with key results, set target/current values, progress percentage auto-calculated, quarter navigation, team vs personal OKRs, alignment tree, and progress charts.

**🧠 Core Approach:** Objective progress = average of all key results' progress. KR progress = `(current / target) * 100`. Color: `≥ 70% → green`, `40-70% → yellow`, `< 40% → red`. Quarter selector filters OKRs by quarter metadata.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P114 — Performance Review

🏢 **Asked at:** Workday, Lattice, Leapsome, ServiceNow

**What it builds:** Employee performance review cycle — self-assessment form, manager review form, rating scales per competency, peer review requests, calibration view (normalized rating distribution), and final review PDF generation.

**🧠 Core Approach:** Ratings stored per `{ revieweeId, reviewerId, cycleId, competency, rating, comment }`. Calibration: bucket employees by final rating, detect outliers (ratings > 2 std deviations from team mean). Distribution rendered as histogram SVG.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P115 — Training Tracker

🏢 **Asked at:** ServiceNow, Workday, Cornerstone OnDemand

**What it builds:** Learning management tracker — course catalog, enroll/unenroll, progress tracking (% complete per course), quiz assessments, certification badges on completion, learning path sequences, and manager dashboard view.

**🧠 Core Approach:** Course progress stored as `{ [courseId]: { enrolled, progress, completedAt } }`. Learning path: sequential courses where completing course N unlocks course N+1. Certification awarded when `progress === 100` for all required courses.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P116 — Product Review & Rating

🏢 **Asked at:** Amazon, Flipkart, Myntra, Google Shopping

**What it builds:** Product review system — star rating distribution chart, write review with text + star rating, helpful/not helpful votes, verified purchase badge, sort reviews (newest/highest/most helpful), filter by star count, and review summary with AI-style pros/cons.

**🧠 Core Approach:**

```js
// Rating distribution: count reviews per star level
const distribution = [5,4,3,2,1].map(star => ({
  star,
  count: reviews.filter(r => r.rating === star).length,
  pct: reviews.filter(r => r.rating === star).length / reviews.length * 100,
}));
// Average rating
const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P117 — Loyalty Dashboard

🏢 **Asked at:** Swiggy One, Zomato Gold, Amazon Prime

**What it builds:** Customer loyalty program dashboard — points balance and tier (Silver/Gold/Platinum), points history, ways to earn/redeem, tier progress bar to next level, expiring points alert, and benefit comparison by tier.

**🧠 Core Approach:** Tier thresholds: `Silver: 0-999`, `Gold: 1000-4999`, `Platinum: 5000+`. Progress to next tier = `(currentPoints - tierMin) / (tierMax - tierMin) * 100`. Expiring points sorted by expiry date, closest shown first.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P118 — Deployment Tracker

🏢 **Asked at:** GitHub Actions team, Vercel, Netlify, Heroku

**What it builds:** Deployment management dashboard — list deployments per environment (dev/staging/prod), deployment status (building/deploying/live/failed), rollback to previous version, deploy diff, health check results, and deployment frequency chart.

**🧠 Core Approach:** Deployments stored as ordered array per environment. "Rollback" = promote a previous deployment object to `status: "live"` and demote current one. Deployment frequency chart: bucket by date, count per day.

**⚛️ Hooks:** `useState`, `useMemo`

---

### P119 — A/B Test Manager

🏢 **Asked at:** Optimizely, LaunchDarkly, Amplitude, Mixpanel

**What it builds:** A/B testing platform — create experiments with variants, traffic split configuration, run/pause/stop tests, live result charts (conversion rates per variant), statistical significance calculator, and winner declaration.

**🧠 Core Approach — Statistical Significance**

```js
// Z-test for two proportions
const zScore = (p1, n1, p2, n2) => {
  const p = (p1 * n1 + p2 * n2) / (n1 + n2);
  return (p1 - p2) / Math.sqrt(p * (1 - p) * (1/n1 + 1/n2));
};
// |z| > 1.96 → 95% confidence, |z| > 2.58 → 99% confidence
const isSignificant = Math.abs(z) > 1.96;
```

**⚛️ Hooks:** `useState`, `useMemo`

---

### P120 — Knowledge Base CMS

🏢 **Asked at:** Zendesk, Freshdesk, Notion, Confluence

**What it builds:** A knowledge base management system — article creation with rich text, category tree, search with relevance ranking, view count tracking, helpful/not helpful voting, related articles, publish/draft/archive states, and SEO metadata editor.

**🧠 Core Approach — Client-Side Search Ranking**

```js
const searchArticles = (query, articles) => {
  const q = query.toLowerCase();
  return articles
    .map(a => ({
      ...a,
      score: (a.title.toLowerCase().includes(q) ? 10 : 0)
           + (a.body.toLowerCase().split(q).length - 1) * 2  // frequency
           + (a.tags.some(t => t.includes(q)) ? 5 : 0),
    }))
    .filter(a => a.score > 0)
    .sort((a, b) => b.score - a.score);
};
```

**⚛️ Hooks:** `useState`, `useMemo`

---

---

## 🎯 Quick Reference: Patterns Used Across Problems

| Pattern | Problems | Key Concept |
|---------|----------|-------------|
| **IntersectionObserver** | P01 | Infinite scroll without scroll listeners |
| **Native HTML5 DnD** | P02, P12, P26, P32, P33, P57, P70, P76, P77 | `draggable`, `onDragStart`, `onDrop` |
| **useMemo for filtering** | P03, P08, P13, P21, P30, P43, P51 | Derived state, not separate state |
| **Debounce** | P03, P75 | `setTimeout` + cleanup in `useEffect` |
| **requestAnimationFrame + Date.now()** | P10, P56, P99 | Drift-free timing (never use `setInterval` for timers) |
| **Focus Trap** | P06 | WCAG modal accessibility |
| **contentEditable + execCommand** | P17 | Rich text without library |
| **Outside-click detection** | P09, P27 | `document.addEventListener("mousedown")` in `useEffect` |
| **SVG Charts (no library)** | P05, P15, P24, P96, P92 | Coordinate math, `polyline`, `path` |
| **Step State Machine** | P22, P35, P48, P71 | Linear or graph-based phase transitions |
| **Optimistic UI** | P23 | Update → API call → revert on failure |
| **createPortal** | P06 | Modals escape z-index stacking context |
| **Recursive Components** | P49, P98, P102 | Tree rendering (JSON/org chart/DOM) |
| **iframe srcDoc** | P34 | Live code preview sandbox |
| **2D State** | P54, P76, P109 | `{ [row]: { [col]: value } }` |
| **Set for selections** | P68, P97, P109 | O(1) add/remove/check |

---

## ⚠️ Top 10 Interview Traps to Avoid

1. **Stale closures in `setInterval`** — always use functional updates `setState(prev => ...)` or `useCallback` with correct deps
2. **`setInterval` for timers** — use `requestAnimationFrame + Date.now()` for accuracy
3. **No `loading` guard** — missing guard in infinite scroll causes duplicate API calls on fast scroll
4. **Drag state in `useState`** — use `useRef` for ephemeral drag data to avoid excessive re-renders
5. **Filter/sort in render** — always memoize with `useMemo`, never compute inline in JSX
6. **`dangerouslySetInnerHTML` with user input** — always sanitize (DOMPurify) in production
7. **Missing `URL.revokeObjectURL()`** — file preview blob URLs leak memory if not revoked
8. **Not returning cleanup from `useEffect`** — always `clearInterval`, `cancelAnimationFrame`, `removeEventListener`
9. **`key={index}` for dynamic lists** — use stable unique IDs as keys when list items can be reordered/deleted
10. **execCommand vs library** — `execCommand` is deprecated in spec but works in all browsers; acknowledge this in interviews

---

## 📊 Problem Category Breakdown

| Category | Count | Problems |
|----------|-------|---------|
| E-Commerce / Fintech | 20 | P21-P24, P29-P30, P36-P37, P42, P44, P66-P68, P95, P116-P117 |
| ITSM / ServiceNow | 15 | P12, P14, P16, P26, P50-P53, P57, P73, P79, P83, P100 |
| Developer Tools | 12 | P20, P34, P40, P45, P78-P80, P101-P102, P106-P107 |
| HR / People Management | 10 | P61-P65, P88, P113-P115 |
| Security / Auth | 8 | P57-P60, P86-P90 |
| Analytics / Monitoring | 8 | P05, P15, P25, P82-P84, P93, P119 |
| Social / Communication | 6 | P23, P27-P28, P75, P109-P110 |
| Core UI Patterns | 10 | P01-P10 |
| Games / Creative | 5 | P11, P34, P92, P103-P104 |
| Cloud / DevOps | 6 | P41, P79, P84-P85, P118 |

---

*Built for FAANG Machine Coding Interview Preparation · React + Vite · 120 Problems*
