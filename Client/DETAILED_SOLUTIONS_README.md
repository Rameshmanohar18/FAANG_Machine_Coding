# 🏆 FAANG Machine Coding — Detailed Step-by-Step Solutions (All 120 Problems)

> Every problem has **Step 1: State Management → Step 2: Component Structure → Step 3: Core Logic → Step 4: Key Algorithm → Step 5: Edge Cases**
> Based on the **actual source code** in each `.jsx` file.

---

## P01 — Infinite Scroll Photo Grid

🏢 **Asked at:** Meta, Google, Flipkart

### 📋 Requirements
- Fetch photos in pages of 12
- Show a responsive grid
- Load more when user scrolls to bottom (IntersectionObserver)
- Show skeleton loaders while fetching
- Handle errors gracefully
- No duplicate fetches (loading guard)

---

### Step 1: State Management

```js
const [photos,  setPhotos]  = useState([]);      // accumulated photo array — never reset, always appended
const [page,    setPage]    = useState(1);        // current page number
const [loading, setLoading] = useState(false);   // prevents duplicate fetch calls
const [error,   setError]   = useState(null);    // holds error message string or null
const [hasMore, setHasMore] = useState(true);    // false when API returns < 12 items
const loaderRef = useRef(null);                  // ref attached to sentinel div at bottom
```

**Why these 5 states?**
- `photos` grows on each page — never replaced
- `page` is the trigger: changing it fires the fetch `useEffect`
- `loading` is the guard — without it, rapid scroll triggers parallel fetches
- `error` enables Retry button
- `hasMore` stops the observer once all data is loaded

---

### Step 2: Component Structure (JSX)

```
<div className="card">
  ├── <h2> title
  ├── <p> description
  ├── <div> CSS Grid container (gridTemplateColumns: repeat(auto-fill, minmax(180px, 1fr)))
  │   ├── photos.map() → photo card divs
  │   │   ├── <img loading="lazy" />
  │   │   └── author + dimensions text
  │   └── loading && [...Array(6)].map() → 6 × <SkeletonCard />
  ├── error && <div> error banner with Retry button
  ├── <div ref={loaderRef} style={{ height: 20 }} />  ← SENTINEL DIV
  └── !hasMore && "All X photos loaded"
```

**SkeletonCard** (separate component):
```jsx
function SkeletonCard() {
  return (
    <div style={{ animation: "pulse 1.4s ease infinite" }}>
      <div style={{ height: 160, background: "var(--glass2)" }} />  {/* image placeholder */}
      <div style={{ padding: "var(--s3)" }}>
        <div style={{ height: 12, width: "80%", background: "var(--gb2)" }} />  {/* title line */}
        <div style={{ height: 10, width: "50%", background: "var(--gb)" }} />   {/* subtitle line */}
      </div>
    </div>
  );
}
```

---

### Step 3: Core Logic

#### `fetchPhotos(pageNum)` function:
```js
const fetchPhotos = useCallback(async (pageNum) => {
  if (loading || !hasMore) return;   // GUARD: prevent duplicate/unnecessary fetches
  setLoading(true);
  setError(null);
  try {
    const res  = await fetch(`https://picsum.photos/v2/list?page=${pageNum}&limit=12`);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    if (data.length < 12) setHasMore(false);          // last page — fewer than limit returned
    setPhotos(prev => [...prev, ...data]);            // APPEND — never replace
  } catch (e) {
    setError(e.message);
  } finally {
    setLoading(false);                                // ALWAYS release the guard
  }
}, [loading, hasMore]);
```

#### Three `useEffect` hooks:

**Effect 1 — Initial Load:**
```js
useEffect(() => { fetchPhotos(1); }, []);  // runs once on mount
```

**Effect 2 — IntersectionObserver Setup:**
```js
useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !loading && hasMore)
        setPage(p => p + 1);    // increment page → triggers Effect 3
    },
    { threshold: 0.5 }          // fire when 50% of sentinel is visible
  );
  if (loaderRef.current) observer.observe(loaderRef.current);
  return () => observer.disconnect();   // cleanup on re-run
}, [loading, hasMore]);
```

**Effect 3 — Page Change Trigger:**
```js
useEffect(() => {
  if (page > 1) fetchPhotos(page);   // skip page=1 (handled by Effect 1)
}, [page]);
```

---

### Step 4: Key Algorithm — The Sentinel Pattern

```
Page DOM:
┌─────────────────────┐
│  Photo Grid          │
│  (photos render)     │
│                      │
│  [SkeletonCards]     │  ← visible while loading
│                      │
│  <div ref={loaderRef}│  ← SENTINEL: 20px invisible div
│    height: 20px />   │
└─────────────────────┘
         ↓
   User scrolls down
         ↓
   Sentinel enters viewport
         ↓
   IntersectionObserver fires
         ↓
   setPage(p => p + 1)
         ↓
   useEffect [page] → fetchPhotos(newPage)
         ↓
   setPhotos(prev => [...prev, ...newData])
```

**Why `setPage(p => p + 1)` and not just `setPage(page + 1)`?**
The functional form `p => p + 1` always reads the latest state. If you capture `page` in a stale closure, you'd always see `page=1` and never advance.

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Double fetch on rapid scroll | `loading` guard at top of `fetchPhotos` returns early |
| API returns exactly 12 items on last page | `data.length < 12` check — if server sends exactly 12 always, add page emptiness check |
| Network error | `catch(e)` → `setError` → Retry button calls `fetchPhotos(page)` again |
| Infinite loop | `hasMore` flag prevents observer from firing after all data loaded |
| Memory leak | `observer.disconnect()` returned from `useEffect` cleanup |

### ⚛️ Hooks Used
- `useState` — 5 pieces of state
- `useEffect` — 3 effects (initial load, observer setup, page trigger)
- `useRef` — sentinel DOM reference
- `useCallback` — memoizes `fetchPhotos` to prevent recreation on every render

### 💡 Key Takeaway
The sentinel div + IntersectionObserver pattern is the modern, performance-correct way to implement infinite scroll. The critical insight is the **loading guard** — always check `if (loading) return` before making a fetch, and always release it in `finally`.

---

## P02 — Trello-style Board with Native DnD

🏢 **Asked at:** Atlassian, ServiceNow, Intuit

### 📋 Requirements
- Multiple columns (Todo, In Progress, Review, Done)
- Add cards to any column
- Drag cards between columns using native HTML5 DnD API
- Delete cards
- Card count per column
- Persist to localStorage

---

### Step 1: State Management

```js
// board: object keyed by column name, each value is an array of cards
const [board,    setBoard]    = useState(INITIAL);
// { "Todo": [{id,text,priority},...], "In Progress": [...], "Review": [...], "Done": [...] }

// inputs: per-column text input value for "Add a card..."
const [inputs,   setInputs]   = useState(Object.fromEntries(COLS.map(c => [c, ""])));
// { "Todo": "", "In Progress": "", "Review": "", "Done": "" }

// priority: per-column priority selection for the next card to add
const [priority, setPriority] = useState(Object.fromEntries(COLS.map(c => [c, "med"])));
// { "Todo": "med", "In Progress": "med", ... }

// dragOver: name of the column currently being hovered during a drag
const [dragOver, setDragOver] = useState(null);

// dragging: useRef (NOT useState!) — holds { col, id } of the card being dragged
const dragging = useRef(null);
```

**Why `useRef` for `dragging` and not `useState`?**
Because setting state causes a re-render. During a drag, we don't want re-renders every millisecond. The ref stores the data silently without triggering renders.

---

### Step 2: Component Structure (JSX)

```
<div className="card">
  └── <div style="display:flex; overflowX:auto">  ← horizontal scroll for many columns
       └── COLS.map(col =>
            <div key={col}
              onDragOver={e => { e.preventDefault(); setDragOver(col) }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => onDrop(col)}
            >
              ├── Column Header: name + card count badge
              ├── Cards container
              │   └── board[col].map(card =>
              │         <div draggable onDragStart={() => onDragStart(col, card.id)}>
              │           ├── card.text
              │           └── ✕ delete button
              │         </div>
              │       )
              ├── <input> "Add a card..." with onKeyDown Enter
              └── <select> priority + <button> "+"
            </div>
           )
```

---

### Step 3: Core Logic

#### `addCard(col)`:
```js
const addCard = (col) => {
  if (!inputs[col].trim()) return;          // guard: no empty cards
  setBoard(b => ({
    ...b,                                    // spread all columns (immutable update)
    [col]: [...b[col], {                     // append new card to this column
      id: nextId++,                          // unique ID using module-level counter
      text: inputs[col].trim(),
      priority: priority[col]
    }]
  }));
  setInputs(i => ({ ...i, [col]: "" }));    // clear the input for this column
};
```

#### `deleteCard(col, id)`:
```js
const deleteCard = (col, id) => {
  setBoard(b => ({
    ...b,
    [col]: b[col].filter(c => c.id !== id)  // remove card by ID from its column
  }));
};
```

#### `onDragStart(col, id)` — fires when drag begins:
```js
const onDragStart = (col, id) => {
  dragging.current = { col, id };  // store source column + card ID in ref (no re-render)
};
```

#### `onDrop(destCol)` — fires when card dropped on a column:
```js
const onDrop = (destCol) => {
  if (!dragging.current) return;                         // safety check
  const { col: srcCol, id } = dragging.current;
  if (srcCol === destCol) return;                        // same column: no-op
  const card = board[srcCol].find(c => c.id === id);    // find the card object
  setBoard(b => ({
    ...b,
    [srcCol]: b[srcCol].filter(c => c.id !== id),       // remove from source
    [destCol]: [...b[destCol], card],                    // append to destination
  }));
  dragging.current = null;
  setDragOver(null);
};
```

---

### Step 4: Key Algorithm — Native HTML5 DnD Flow

```
User starts dragging card:
  card div has: draggable onDragStart={() => onDragStart(col, card.id)}
  → stores { col: "Todo", id: 3 } in dragging.current ref

User drags over a column:
  column div has: onDragOver={e => { e.preventDefault(); setDragOver(col) }}
  → e.preventDefault() is REQUIRED to allow drop (browser blocks drop by default)
  → setDragOver highlights the column visually

User drags out of column:
  onDragLeave={() => setDragOver(null)}
  → removes visual highlight

User drops on column:
  onDrop={() => onDrop(col)}
  → reads dragging.current
  → removes card from source column
  → appends to destination column
  → clears dragging.current
```

**Visual Feedback (dragOver state):**
```js
background: dragOver === col ? "rgba(124,58,237,0.12)" : "var(--glass)",
border: `1px solid ${dragOver === col ? "var(--a)" : "var(--gb)"}`,
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| `onDragOver` must call `e.preventDefault()` | Without this, `onDrop` never fires — browser prevents drop by default |
| Dragging a card to the same column | `if (srcCol === destCol) return` — no-op |
| Drag state in `useState` | Bug: causes re-renders during drag. Fix: use `useRef` |
| Empty text submission | `if (!inputs[col].trim()) return` guard |

### ⚛️ Hooks Used
- `useState` — board, inputs, priority, dragOver
- `useRef` — dragging (ephemeral drag data, no re-render needed)

### 💡 Key Takeaway
The most common interview mistake is putting drag state in `useState`. Use `useRef` for data that doesn't need to trigger re-renders (like which item is currently being dragged). The `e.preventDefault()` in `onDragOver` is mandatory — without it, the drop event never fires.

---

## P03 — Product Search with Filters + Sort

🏢 **Asked at:** Amazon, Flipkart, Intuit

### 📋 Requirements
- Search by name (debounced 300ms)
- Filter by category (multi-select checkboxes)
- Filter by price range (range slider)
- Filter by rating (min stars buttons)
- Sort by price / rating / name (with asc/desc toggle)
- Show result count
- Clear all filters button

---

### Step 1: State Management

```js
const [search,     setSearch]     = useState("");         // raw text input (NOT debounced)
const [categories, setCategories] = useState([]);         // array of selected category strings
const [maxPrice,   setMaxPrice]   = useState(MAX_PRICE);  // slider upper bound (starts at max)
const [minRating,  setMinRating]  = useState(0);          // 0 = Any, 3/4/4.5 = minimums
const [sortBy,     setSortBy]     = useState("name");     // "name" | "price" | "rating"
const [sortDir,    setSortDir]    = useState("asc");      // "asc" | "desc"

const debouncedSearch = useDebounce(search, 300);  // delayed version for filtering
```

**Why two search values?**
- `search` updates immediately (controlled input feels responsive)
- `debouncedSearch` delays 300ms (filtering only runs after typing stops)

---

### Step 2: Custom `useDebounce` Hook

```js
function useDebounce(value, delay) {
  const [dv, setDv] = useState(value);          // dv = debounced value
  useMemo(() => {
    const t = setTimeout(() => setDv(value), delay);  // set timer to update dv
    return () => clearTimeout(t);                      // cancel previous timer on each change
  }, [value, delay]);
  return dv;
}
```

**How it works:**
- User types "Mac" → `value` changes → `useMemo` runs → clears old timer, sets new 300ms timer
- User types "MacBook" quickly → each keystroke clears previous timer
- User stops typing → 300ms passes → `setDv("MacBook")` fires → `debouncedSearch` = "MacBook" → filter runs

---

### Step 3: Core Logic

#### `toggleCategory(cat)`:
```js
const toggleCategory = useCallback((cat) => {
  setCategories(prev =>
    prev.includes(cat)
      ? prev.filter(c => c !== cat)   // if already selected: remove
      : [...prev, cat]                // if not selected: add
  );
}, []);
```

#### `clearAll()`:
```js
const clearAll = () => {
  setSearch("");
  setCategories([]);
  setMaxPrice(MAX_PRICE);   // reset to the global maximum
  setMinRating(0);
  setSortBy("name");
  setSortDir("asc");
};
```

#### `results` (derived with `useMemo`):
```js
const results = useMemo(() => {
  // Step A: Filter
  let list = PRODUCTS.filter(p => {
    // text search: case-insensitive partial match
    if (debouncedSearch && !p.name.toLowerCase().includes(debouncedSearch.toLowerCase())) return false;
    // category: if any categories selected, product must be in one of them
    if (categories.length && !categories.includes(p.category)) return false;
    // price: product price must not exceed slider value
    if (p.price > maxPrice) return false;
    // rating: product rating must be at least the minimum
    if (p.rating < minRating) return false;
    return true;  // passes all filters
  });

  // Step B: Sort
  list.sort((a, b) => {
    let diff = 0;
    if (sortBy === "price")  diff = a.price  - b.price;           // numeric
    if (sortBy === "rating") diff = a.rating - b.rating;           // numeric
    if (sortBy === "name")   diff = a.name.localeCompare(b.name); // alphabetic
    return sortDir === "asc" ? diff : -diff;  // flip sign for descending
  });

  return list;
}, [debouncedSearch, categories, maxPrice, minRating, sortBy, sortDir]);
// ↑ only re-computes when any of these 6 values change
```

#### Sort button click handler:
```js
onClick={() => {
  if (sortBy === s)                                    // clicking active sort:
    setSortDir(d => d === "asc" ? "desc" : "asc");    // toggle direction
  else                                                 // clicking new sort:
    setSortBy(s);                                      // change sort column
}}
```

---

### Step 4: Key Algorithm — Filter Pipeline

```
Raw PRODUCTS array (12 items)
        ↓
[Filter 1] text search: name.toLowerCase().includes(debouncedSearch)
        ↓
[Filter 2] category: categories.includes(product.category) OR categories is empty
        ↓
[Filter 3] price: product.price <= maxPrice
        ↓
[Filter 4] rating: product.rating >= minRating
        ↓
[Sort] comparator based on sortBy field, direction multiplied by sortDir
        ↓
results array (0..12 items) → displayed in grid
```

**"Clear All" button visibility:**
```js
const hasFilters = search || categories.length || maxPrice < MAX_PRICE || minRating > 0;
// Show "Clear All" only if something is actually filtered
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Filtering on every keystroke (performance) | `useDebounce` delays 300ms before running filter |
| Forgetting to memoize filter | Without `useMemo`, re-runs on every unrelated render |
| Sort toggle direction | Same-column click toggles `sortDir`; different column click changes `sortBy` |
| Empty results | `results.length === 0` shows "No products match your filters." |

### ⚛️ Hooks Used
- `useState` — 6 filter/sort state variables
- `useMemo` — memoizes the filtered+sorted results array
- `useCallback` — memoizes `toggleCategory` to prevent recreation

### 💡 Key Takeaway
All filtering is **derived state** computed via `useMemo` — never stored separately. The pattern is: **store filter params in state → derive filtered results with useMemo**. This is the correct approach that interviewers expect; never maintain a separate `filteredProducts` state variable.

---

## P04 — Dynamic Form Builder with Validation

🏢 **Asked at:** ServiceNow, Intuit, Salesforce

### 📋 Requirements
- Add/remove/reorder fields dynamically
- Field types: text, email, number, select, checkbox, textarea
- Per-field validation rules (required, minLength, pattern)
- Real-time validation on blur (not on change)
- Submit shows collected data as JSON
- Field labels are editable inline

---

### Step 1: State Management

```js
// fields: array of field schema objects — the "blueprint" of the form
const [fields,  setFields]  = useState([
  { id: 1, label: "Full Name", type: "text",  required: true,  minLen: 2, options: [] },
  { id: 2, label: "Email",     type: "email", required: true,  minLen: 0, options: [] },
  { id: 3, label: "Experience",type: "select",required: false, minLen: 0,
    options: ["0-1 years","1-3 years","3-5 years","5+ years"] },
]);

// values: object mapping field id → current form value
const [values,  setValues]  = useState({});
// { 1: "Alice", 2: "alice@example.com", 3: "1-3 years" }

// errors: object mapping field id → error message string or null
const [errors,  setErrors]  = useState({});
// { 1: null, 2: "Invalid email", 3: null }

// touched: object mapping field id → boolean (has user left this field?)
const [touched, setTouched] = useState({});
// { 1: true, 2: true, 3: false }

// submitted: null until form submitted successfully, then holds { label: value } map
const [submitted, setSubmitted] = useState(null);

let nextId = 1;  // module-level counter for unique field IDs
```

---

### Step 2: Component Structure

```
<div> (two-column layout: Builder | Preview)
  ├── LEFT: Builder Panel
  │   ├── "Add Field Type" buttons: text, email, number, select, checkbox, textarea
  │   └── fields.map(field =>
  │         <div> field config row
  │           ├── <input> editable label (contentEditable-style)
  │           ├── <badge> shows type
  │           ├── ↑ ↓ reorder buttons
  │           ├── ✕ delete button
  │           ├── "Required" checkbox
  │           └── (if text/email/textarea) "Min length" number input
  │         </div>
  │       )
  └── RIGHT: Live Preview Panel
      ├── fields.map(field =>
      │     <div className="form-row">
      │       <label>{field.label}{required ? "*" : ""}</label>
      │       {renderInput(field)}  ← switch dispatch
      │       {errors[field.id] && <span>⚠ error message</span>}
      │     </div>
      │   )
      ├── <button> Submit Form
      └── submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>
```

---

### Step 3: Core Logic

#### `addField(type)`:
```js
const addField = (type) => {
  const id = nextId++;
  setFields(f => [...f, {
    id,
    label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,  // "Text Field"
    type,
    required: false,
    minLen: 0,
    options: type === "select" ? ["Option 1", "Option 2"] : []       // default options for select
  }]);
};
```

#### `removeField(id)`:
```js
const removeField = (id) => {
  setFields(f => f.filter(x => x.id !== id));
  // IMPORTANT: also clean up values and errors for this field
  setValues(v => { const n = {...v}; delete n[id]; return n; });
  setErrors(e => { const n = {...e}; delete n[id]; return n; });
};
```

#### `moveField(idx, dir)` — reorder by swapping:
```js
const moveField = (idx, dir) => {
  setFields(f => {
    const arr = [...f];           // copy array (immutable)
    const swap = idx + dir;       // dir = -1 (up) or +1 (down)
    if (swap < 0 || swap >= arr.length) return arr;  // bounds check
    [arr[idx], arr[swap]] = [arr[swap], arr[idx]];   // ES6 destructure swap
    return arr;
  });
};
```

#### `handleChange(id, value)` — user types in preview form:
```js
const handleChange = (id, value) => {
  setValues(v => ({ ...v, [id]: value }));
  // Only validate if field has been touched (blur happened once)
  if (touched[id]) {
    const field = fields.find(f => f.id === id);
    setErrors(e => ({ ...e, [id]: validate(field, value) }));
  }
};
```

#### `handleBlur(id)` — user leaves a field:
```js
const handleBlur = (id) => {
  setTouched(t => ({ ...t, [id]: true }));       // mark as touched
  const field = fields.find(f => f.id === id);
  setErrors(e => ({ ...e, [id]: validate(field, values[id]) }));  // validate now
};
```

#### `handleSubmit()`:
```js
const handleSubmit = () => {
  const newErrors = {};
  let valid = true;
  fields.forEach(f => {
    const err = validate(f, values[f.id]);
    if (err) { newErrors[f.id] = err; valid = false; }
  });
  setErrors(newErrors);
  setTouched(Object.fromEntries(fields.map(f => [f.id, true])));  // force-touch all
  if (valid) setSubmitted(Object.fromEntries(fields.map(f => [f.label, values[f.id] ?? ""])));
};
```

#### `renderInput(field)` — switch dispatch:
```js
const renderInput = (field) => {
  const val = values[field.id] ?? (field.type === "checkbox" ? false : "");
  // different JSX for each type:
  if (field.type === "textarea") return <textarea ... />;
  if (field.type === "select")   return <select ...><option>...</option></select>;
  if (field.type === "checkbox") return <label><input type="checkbox" ... /></label>;
  return <input type={field.type} ... />;  // text, email, number
};
```

---

### Step 4: Key Algorithm — Validator Registry

```js
const VALIDATORS = {
  required: (v) => (!v && v !== false) ? "This field is required" : null,
  //              ↑ v !== false handles checkboxes (false is a valid value, "" is not)
  email:    (v) => v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Invalid email" : null,
  minLen:   (v, n) => v && v.length < n ? `Min ${n} characters` : null,
};

function validate(field, value) {
  if (field.required && VALIDATORS.required(value)) return VALIDATORS.required(value);
  if (field.type === "email" && VALIDATORS.email(value)) return VALIDATORS.email(value);
  if (field.minLen && VALIDATORS.minLen(value, field.minLen)) return VALIDATORS.minLen(value, field.minLen);
  return null;  // null = no error
}
```

**Touch Pattern — Why validate on blur, not on change?**
```
User starts typing "a"
  → NOT validated yet (field not touched)
  → No error shown

User leaves field (blur)
  → touched[id] = true
  → validate() runs
  → if "a".length < 2 → show "Min 2 characters"

User corrects to "Alice"
  → handleChange fires
  → touched[id] is true → validate immediately
  → error clears
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Checkbox validation | `v !== false` — false (unchecked) is a valid JS value but not a valid "required" response |
| Orphaned values after field deletion | `delete n[id]` in `removeField` cleans up values/errors |
| Reorder bounds check | `if (swap < 0 \|\| swap >= arr.length) return arr` |
| Submit with untouched required fields | Force-touch all fields in `handleSubmit` to show all errors |

### ⚛️ Hooks Used
- `useState` — fields schema, values, errors, touched, submitted
- `useCallback` — not needed here (all functions are in component body)

### 💡 Key Takeaway
This problem demonstrates the **schema-driven UI pattern**: a `fields` array defines the form structure, and the preview renders from that schema dynamically. The `touched` pattern (validate on blur, not on change) prevents showing errors before the user has a chance to fill a field.

---

## P05 — Real-Time Metrics Dashboard

🏢 **Asked at:** ServiceNow, Datadog, New Relic, Intuit

### 📋 Requirements
- Live updating metrics: CPU, Memory, Req/sec, Error Rate
- Sparkline chart per metric (SVG, no library)
- Pause / resume live updates
- Alert when metric exceeds threshold
- Time window selector (last 30s / 60s / 120s)

---

### Step 1: State Management

```js
// history: object mapping metric key → array of historical values (max 120 points)
const [history, setHistory] = useState(
  Object.fromEntries(METRICS.map(m => [m.key, [generateValue(m.key, null)]]))
);
// { cpu: [45.3], memory: [61.2], requests: [198.5], errors: [2.1] }

const [paused,  setPaused]  = useState(false);    // true = interval stopped
const [window_, setWindow_] = useState(30);        // how many seconds to show in sparkline
const [alerts,  setAlerts]  = useState([]);        // array of alert message strings (max 5)

const intervalRef = useRef(null);  // holds the setInterval ID for cleanup
```

**METRICS config array (data-driven design):**
```js
const METRICS = [
  { key: "cpu",      label: "CPU Usage",  unit: "%",   max: 100, threshold: 80,  color: "#a78bfa" },
  { key: "memory",   label: "Memory",     unit: "%",   max: 100, threshold: 85,  color: "#22d3ee" },
  { key: "requests", label: "Req/sec",    unit: "rps", max: 500, threshold: 400, color: "#10b981" },
  { key: "errors",   label: "Error Rate", unit: "%",   max: 20,  threshold: 5,   color: "#ef4444" },
];
```

---

### Step 2: Component Structure

```
<div className="card">
  ├── Controls row: Pause/Resume | 30s/60s/120s selector | Live spinner
  ├── Alert banners: alerts.slice(0,3).map(...)
  └── CSS Grid (auto-fit minmax 220px) of 4 metric cards:
       METRICS.map(m =>
         <div> metric card
           ├── header: label + "Alert" badge (if threshold exceeded)
           ├── big number: val.toFixed(1) + unit
           ├── progress bar: width = (val/max)*100%
           └── <Sparkline data={windowedHistory[m.key]} />
         </div>
       )
```

---

### Step 3: Core Logic

#### `generateValue(key, prev)` — simulates live sensor data:
```js
function generateValue(key, prev) {
  const base  = { cpu: 45, memory: 60, requests: 200, errors: 2 };
  const noise = { cpu: 15, memory: 8,  requests: 80,  errors: 3 };
  const b = prev ?? base[key];  // use previous value or base
  return Math.max(0, Math.min(
    key === "errors" ? 20 : key === "requests" ? 500 : 100,  // upper bound per metric
    b + (Math.random() - 0.5) * noise[key]                   // random walk ±noise
  ));
}
```

#### `tick()` function (runs every 1000ms):
```js
const tick = useCallback(() => {
  setHistory(prev => {
    const next = {};
    const newAlerts = [];
    METRICS.forEach(m => {
      const last = prev[m.key].at(-1);          // get most recent value
      const val  = generateValue(m.key, last);  // generate next value
      next[m.key] = [...prev[m.key], val].slice(-120);  // append, keep max 120
      if (val > m.threshold)                    // check threshold
        newAlerts.push(`⚠ ${m.label} at ${val.toFixed(1)}${m.unit} (threshold: ${m.threshold})`);
    });
    if (newAlerts.length)
      setAlerts(a => [...newAlerts, ...a].slice(0, 5));  // keep max 5 alerts
    return next;
  });
}, []);
```

#### `useEffect` for interval:
```js
useEffect(() => {
  if (!paused) intervalRef.current = setInterval(tick, 1000);
  return () => clearInterval(intervalRef.current);  // cleanup: runs when paused changes or unmount
}, [paused, tick]);
```

#### Derived values (not in state — calculated inline):
```js
// Current value of each metric (last element of its history array)
const current = Object.fromEntries(
  METRICS.map(m => [m.key, history[m.key].at(-1) ?? 0])
);

// History slice for the selected time window
const windowedHistory = Object.fromEntries(
  METRICS.map(m => [m.key, history[m.key].slice(-window_)])
);
```

---

### Step 4: Key Algorithm — SVG Sparkline (No Library)

```js
function Sparkline({ data, color, max, width = 200, height = 50 }) {
  if (data.length < 2) return null;

  // Step 1: Map each data point to an (x,y) coordinate
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;  // evenly space along width
    const y = height - (v / max) * height;       // FLIP: high value = low y (SVG origin top-left)
    return `${x},${y}`;
  });

  // Step 2: Build SVG path for filled area below the line
  const area = `M${pts[0]} L${pts.join(" L")} L${width},${height} L0,${height} Z`;
  //             ↑start      ↑trace line      ↑bottom-right  ↑bottom-left  ↑close

  return (
    <svg width={width} height={height}>
      <defs>
        <linearGradient id={`g-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.4" />  {/* top: 40% opacity */}
          <stop offset="100%" stopColor={color} stopOpacity="0.02" /> {/* bottom: near transparent */}
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#g-${color})`} />                    {/* gradient area */}
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="2" />  {/* line */}
    </svg>
  );
}
```

**Y-axis flip explanation:**
```
SVG coordinates:      Chart intent:
(0,0) ─── x ──→      (0,0) top-left
│                      high value → small y → near top
y                      low value  → large y → near bottom
↓
So: y = height - (v / max) * height
    v=100 → y = 50 - 50 = 0    (top)
    v=0   → y = 50 - 0  = 50   (bottom)
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Stale closure in `setInterval` | `setHistory(prev => ...)` functional update — always gets latest state |
| Interval running after unmount | `return () => clearInterval(intervalRef.current)` cleanup |
| Alert accumulation | `.slice(0, 5)` keeps only last 5 alerts |
| `window_` naming conflict | `window_` (with underscore) avoids conflict with browser's `window` global |

### ⚛️ Hooks Used
- `useState` — history, paused, window_, alerts
- `useEffect` — manages setInterval lifecycle
- `useRef` — holds interval ID
- `useCallback` — memoizes `tick` to prevent interval recreation

### 💡 Key Takeaway
The SVG sparkline is built from scratch using just coordinate math. The critical pattern is `y = height - (value/max) * height` to flip the Y-axis (SVG 0,0 is top-left, but charts want high values at top). The functional `setHistory(prev => ...)` update is essential to avoid stale closures inside `setInterval`.

---

## P06 — Fully Accessible Modal (WCAG 2.1 AA)

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements
- Focus trap inside modal (Tab/Shift+Tab cycles within)
- Return focus to trigger button on close
- Escape key closes modal
- aria-modal, role="dialog", aria-labelledby, aria-describedby
- Backdrop click closes modal
- Scroll lock on body when open
- Portal rendering (createPortal)

---

### Step 1: State Management

**In parent (`AccessibleModalDemo`):**
```js
const [modal1, setModal1] = useState(false);  // controls Info Modal open/close
const [modal2, setModal2] = useState(false);  // controls Form Modal open/close
const [name,   setName]   = useState("");     // controlled input inside modal2
```

**In `Modal` component:**
```js
const overlayRef = useRef(null);   // ref to the overlay div — used to query focusable elements
const triggerRef = useRef(null);   // stores the element that opened the modal (to restore focus)
```

**Focusable elements selector (module-level constant):**
```js
const FOCUSABLE = [
  'a[href]', 'button:not([disabled])', 'input:not([disabled])',
  'select:not([disabled])', 'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(", ");
// Used with querySelectorAll to find all focusable elements inside modal
```

---

### Step 2: Component Structure

```
createPortal(..., document.body)  ← escapes any parent z-index/overflow context
  └── <div ref={overlayRef} role="presentation"
           onClick={backdrop click handler}
           onKeyDown={focus trap + Escape handler}
           style="position:fixed; inset:0; z-index:9999">
       └── <div role="dialog"
                aria-modal="true"
                aria-labelledby="{id}-title"
                aria-describedby="{id}-desc">
             ├── <h2 id="{id}-title">{title}</h2>
             └── <div id="{id}-desc">{children}</div>
           </div>
     </div>
```

---

### Step 3: Core Logic — Four `useEffect` Hooks

#### Effect 1 — Store trigger element:
```js
useEffect(() => {
  if (isOpen) triggerRef.current = document.activeElement;
  // When modal opens: save whatever button/element currently has focus
  // This is the button that was clicked to open the modal
}, [isOpen]);
```

#### Effect 2 — Focus first element + scroll lock:
```js
useEffect(() => {
  if (!isOpen) return;
  document.body.style.overflow = "hidden";   // prevent background scroll
  const el = overlayRef.current?.querySelector(FOCUSABLE);
  el?.focus();                               // move focus into modal
  return () => { document.body.style.overflow = ""; };  // restore scroll on close
}, [isOpen]);
```

#### Effect 3 — Restore focus on close:
```js
useEffect(() => {
  if (!isOpen && triggerRef.current) {
    triggerRef.current.focus();   // return focus to the button that opened the modal
    triggerRef.current = null;    // clear ref
  }
}, [isOpen]);
```

#### Focus Trap — `handleKeyDown`:
```js
const handleKeyDown = useCallback((e) => {
  // Escape closes modal
  if (e.key === "Escape") { onClose(); return; }
  if (e.key !== "Tab") return;

  // Find all focusable elements inside modal
  const focusable = [...overlayRef.current.querySelectorAll(FOCUSABLE)];
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  if (e.shiftKey) {
    // Shift+Tab: if on first element → wrap to last
    if (document.activeElement === first) {
      e.preventDefault();   // prevent Tab from leaving modal
      last.focus();
    }
  } else {
    // Tab: if on last element → wrap to first
    if (document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}, [onClose]);
```

#### Backdrop click:
```js
onClick={(e) => e.target === e.currentTarget && onClose()}
// e.target === e.currentTarget: only fires if user clicked the overlay itself
// (not a child element like the dialog box)
```

---

### Step 4: Key Algorithm — Focus Trap Mechanics

```
Modal has 3 focusable elements: [Cancel, Submit, Input]
                                   ↑ first     ↑ last

User presses Tab on "Submit" (last):
  → handleKeyDown fires
  → document.activeElement === last
  → e.preventDefault() stops default Tab
  → first.focus() → "Cancel" gets focus
  → wraps around!

User presses Shift+Tab on "Cancel" (first):
  → document.activeElement === first
  → e.preventDefault() stops default Shift+Tab
  → last.focus() → "Submit" gets focus
  → wraps backwards!
```

**Why `createPortal`?**
```
Without portal:         With portal:
<App>                   <App>
  <div overflow:hidden>    <div overflow:hidden>
    <Modal>                 </div>
      ← CLIPPED!          <Modal rendered in document.body>
    </Modal>                 ← Full screen, no clipping
  </div>
</App>
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Background scrolls when modal is open | `document.body.style.overflow = "hidden"` on open |
| Focus leaves modal with Tab | Focus trap wraps Tab at last element back to first |
| Screen reader doesn't announce modal | `role="dialog"` + `aria-modal="true"` + `aria-labelledby` |
| Backdrop click only on overlay, not content | `e.target === e.currentTarget` check |
| Modal on top of other modals / z-index conflicts | `createPortal` renders directly in `document.body` |

### ⚛️ Hooks Used
- `useState` — modal open/close booleans in parent
- `useEffect` — 3 effects: store trigger, focus+lock, restore focus
- `useRef` — overlayRef (query focusable), triggerRef (restore focus)
- `useCallback` — handleKeyDown (stable reference for event handler)

### 💡 Key Takeaway
The three-ref pattern is key: `overlayRef` to query the modal's focusable children, `triggerRef` to remember where focus was before opening, and the focus trap logic in `handleKeyDown`. The `createPortal` call escapes the DOM tree to prevent z-index and overflow issues.

---

## P07 — File Uploader with Progress

🏢 **Asked at:** Dropbox, Google Drive team, ServiceNow

### 📋 Requirements
- Drag & drop zone + click to browse
- Multiple file support
- File type validation (images, PDFs only)
- File size validation (max 5MB)
- Simulated upload progress per file (individual progress bars)
- Cancel individual uploads
- Preview images inline
- Show file size, type, status

---

### Step 1: State Management

```js
const [files,    setFiles]    = useState([]);     // array of file objects with status/progress
const [dragging, setDragging] = useState(false);  // true when user drags over the drop zone

const inputRef = useRef(null);    // ref to hidden <input type="file">
const timers   = useRef({});      // map of { [fileId]: intervalId } — for cancel support

const MAX_SIZE = 5 * 1024 * 1024;  // 5MB in bytes
const ALLOWED  = ["image/jpeg", "image/png", "image/gif", "image/webp", "application/pdf"];
```

**File object shape:**
```js
{
  id: 1,                           // unique ID (module counter)
  name: "photo.jpg",               // original filename
  size: 2048000,                   // bytes
  type: "image/jpeg",              // MIME type
  preview: "blob:http://...",      // Object URL for images (null for PDFs)
  error: null,                     // validation error message or null
  progress: 0,                     // 0-100 (upload percentage)
  status: "pending"                // "pending" | "uploading" | "done" | "error" | "cancelled"
}
```

---

### Step 2: Component Structure

```
<div className="card">
  ├── Drop Zone div
  │   ├── onDragOver → e.preventDefault() + setDragging(true)
  │   ├── onDragLeave → setDragging(false)
  │   ├── onDrop → processFiles(e.dataTransfer.files)
  │   ├── onClick → inputRef.current.click()
  │   ├── 📂 emoji, title text, helper text
  │   └── <input ref={inputRef} type="file" multiple style="display:none"
  │             onChange={e => processFiles(e.target.files)} />
  └── File List (files.length > 0)
      └── files.map(f =>
            <div> file row
              ├── Image preview (56×56) OR 📄 emoji placeholder
              ├── Center: filename + status label + size/type text
              │         + error message (if f.error)
              │         + progress bar (if !error && !cancelled)
              └── Right: ⏸ Cancel button (uploading only) + ✕ Remove button
            </div>
          )
```

---

### Step 3: Core Logic

#### `processFiles(rawFiles)`:
```js
const processFiles = useCallback((rawFiles) => {
  // Step A: Build file objects with validation
  const newFiles = [...rawFiles].map(file => {
    let error = null;
    if (!ALLOWED.includes(file.type)) error = "File type not allowed";
    else if (file.size > MAX_SIZE)    error = "File exceeds 5MB limit";

    const id = nextId++;
    // Create blob URL for image previews (revoke on removal to avoid memory leaks)
    const preview = file.type.startsWith("image/") ? URL.createObjectURL(file) : null;

    return { id, name: file.name, size: file.size, type: file.type,
             preview, error, progress: 0, status: error ? "error" : "pending" };
  });

  // Step B: Add all files to state immediately (even invalid ones show as error)
  setFiles(prev => [...prev, ...newFiles]);

  // Step C: Start simulated upload for valid files only
  newFiles.filter(f => !f.error).forEach(f => {
    let progress = 0;  // local variable (not state) tracks progress between ticks
    timers.current[f.id] = setInterval(() => {
      progress += Math.random() * 15 + 5;  // add 5-20% per tick (random speed)
      if (progress >= 100) {
        progress = 100;
        clearInterval(timers.current[f.id]);  // stop timer
        setFiles(prev => prev.map(x => x.id === f.id
          ? { ...x, progress: 100, status: "done" }
          : x
        ));
      } else {
        setFiles(prev => prev.map(x => x.id === f.id
          ? { ...x, progress, status: "uploading" }
          : x
        ));
      }
    }, 200);  // tick every 200ms
  });
}, []);
```

#### `cancel(id)`:
```js
const cancel = (id) => {
  clearInterval(timers.current[id]);  // stop the progress interval
  setFiles(prev => prev.map(f =>
    f.id === id ? { ...f, status: "cancelled", progress: 0 } : f
  ));
  // Note: file stays visible with "cancelled" status (can be removed separately)
};
```

#### `remove(id)`:
```js
const remove = (id) => {
  clearInterval(timers.current[id]);  // stop timer if still running
  setFiles(prev => {
    const f = prev.find(x => x.id === id);
    if (f?.preview) URL.revokeObjectURL(f.preview);  // FREE MEMORY — release blob URL
    return prev.filter(x => x.id !== id);
  });
};
```

#### `onDrop(e)`:
```js
const onDrop = (e) => {
  e.preventDefault();          // prevent browser from opening the file
  setDragging(false);
  processFiles(e.dataTransfer.files);  // e.dataTransfer.files = FileList from drag
};
```

---

### Step 4: Key Algorithm — Progress Simulation

```
For each valid file:
  progress = 0 (local variable in closure)
  timers.current[f.id] = setInterval(() => {
    progress += random(5, 20)   ← random increment for realistic feel

    if (progress >= 100):
      clearInterval(...)         ← stop timer
      setFiles(... status: "done")

    else:
      setFiles(... progress, status: "uploading")
  }, 200ms)

Result: each file fills at different speed (5-20% per 200ms = 1-4 seconds total)
```

**Why `progress` is a local variable, not state?**
- It's only needed inside the interval callback
- Using state for it would require `setProgress(p => p + increment)` and a separate state variable per file
- The closure captures the local `progress` variable directly — simpler and more efficient

**Memory leak prevention:**
```
URL.createObjectURL(file) → creates "blob:http://localhost/abc123..."
This URL holds the file in memory UNTIL revoked.
URL.revokeObjectURL(url) → releases the memory.
Must call this in remove() to prevent memory accumulation.
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Memory leak from blob URLs | `URL.revokeObjectURL(f.preview)` in `remove()` |
| Cancel after file finishes | `clearInterval` of an already-cleared interval is a no-op (safe) |
| Interval keeps running after unmount | Should add cleanup in `useEffect` return for production |
| Drag over child elements fires `dragLeave` | Use CSS `pointer-events: none` on children or check `e.relatedTarget` |

### ⚛️ Hooks Used
- `useState` — files array, dragging boolean
- `useRef` — hidden file input reference, timers map
- `useCallback` — processFiles (memoized)

### 💡 Key Takeaway
The key pattern here is `timers.current` as a **map of interval IDs** indexed by file ID. This enables per-file cancel. The `URL.revokeObjectURL` call in `remove()` is what separates a production implementation from a buggy one — always mentioned in interviews.

---

## P08 — Editable Data Grid

🏢 **Asked at:** ServiceNow, Salesforce, Intuit

### 📋 Requirements
- Double-click cell to edit inline
- Column sorting (asc/desc toggle)
- Column-level search/filter inputs in header
- Row selection (checkbox + select all)
- Delete selected rows with undo
- Add new row
- Export to CSV

---

### Step 1: State Management

```js
const [rows,     setRows]     = useState(INITIAL_DATA);  // all data rows
const [selected, setSelected] = useState([]);            // array of selected row IDs
const [editing,  setEditing]  = useState(null);          // { rowId, col } or null
const [editVal,  setEditVal]  = useState("");            // current value being edited
const [sortCol,  setSortCol]  = useState(null);          // which column to sort by
const [sortDir,  setSortDir]  = useState("asc");         // "asc" | "desc"
const [filters,  setFilters]  = useState({});            // { colKey: filterString }
const [deleted,  setDeleted]  = useState(null);          // last deleted rows (for undo)

const inputRef = useRef(null);  // ref to the inline edit input — for auto-focus
```

---

### Step 2: Component Structure

```
<div>
  ├── Toolbar: [+ Add Row] [🗑 Delete (N)] [↩ Undo] [⬇ Export CSV]
  └── <table className="tbl">
       ├── <thead>
       │   └── <tr>
       │       ├── Checkbox "select all"
       │       └── COLUMNS.map(col =>
       │             <th>
       │               ├── Sort button with ↑↓↕ indicator
       │               └── Filter input "Filter..."
       │             </th>
       │           )
       └── <tbody>
           └── displayed.map(row =>
                 <tr style={{background: selected.includes(row.id) ? highlight : transparent}}>
                   ├── <td> row checkbox
                   └── COLUMNS.map(col =>
                         <td onDoubleClick={() => startEdit(row.id, col.key, row[col.key])}>
                           {renderCell(row, col)}
                         </td>
                       )
                 </tr>
               )
```

---

### Step 3: Core Logic

#### `displayed` (filtered + sorted, via useMemo):
```js
const displayed = useMemo(() => {
  // Step A: Filter — every column's filter must pass
  let list = rows.filter(row =>
    COLUMNS.every(col => {
      const f = filters[col.key]?.toLowerCase();
      if (!f) return true;                                      // no filter = pass
      return String(row[col.key]).toLowerCase().includes(f);   // case-insensitive match
    })
  );
  // Step B: Sort
  if (sortCol) {
    list = [...list].sort((a, b) => {
      const av = a[sortCol], bv = b[sortCol];
      const diff = typeof av === "number"
        ? av - bv                          // numeric sort
        : String(av).localeCompare(String(bv));  // string sort
      return sortDir === "asc" ? diff : -diff;
    });
  }
  return list;
}, [rows, filters, sortCol, sortDir]);
```

#### `startEdit(rowId, col, val)` — begins inline editing:
```js
const startEdit = (rowId, col, val) => {
  setEditing({ rowId, col });   // mark which cell is being edited
  setEditVal(String(val));      // populate input with current value
  setTimeout(() => inputRef.current?.focus(), 0);
  // setTimeout(0) defers focus until AFTER React re-renders the input
  // Without this, the input doesn't exist yet when focus() is called
};
```

#### `commitEdit()` — saves the edit:
```js
const commitEdit = () => {
  if (!editing) return;
  setRows(prev => prev.map(r => {
    if (r.id !== editing.rowId) return r;
    const col = COLUMNS.find(c => c.key === editing.col);
    let val = editVal;
    if (col.type === "number") val = Number(editVal);   // coerce type
    if (col.type === "bool")   val = editVal === "true"; // string → boolean
    return { ...r, [editing.col]: val };
  }));
  setEditing(null);  // exit edit mode
};
```

#### `renderCell(row, col)` — display vs edit mode:
```js
const renderCell = (row, col) => {
  const isEditing = editing?.rowId === row.id && editing?.col === col.key;

  if (isEditing) {
    if (col.type === "select") return <select ref={inputRef} onBlur={commitEdit} ...>;
    if (col.type === "bool")   return <select ref={inputRef} onBlur={commitEdit} ...>;
    return <input ref={inputRef} onBlur={commitEdit} onKeyDown={e => e.key==="Enter" && commitEdit()} ...>;
  }
  // Display mode
  if (col.type === "bool")   return <span className="badge">{val ? "Yes" : "No"}</span>;
  if (col.key === "salary")  return <span>₹{val.toLocaleString()}</span>;
  return <span>{String(val)}</span>;
};
```

#### Delete + Undo:
```js
const deleteSelected = () => {
  setDeleted(rows.filter(r => selected.includes(r.id)));  // save for undo
  setRows(prev => prev.filter(r => !selected.includes(r.id)));
  setSelected([]);
};

const undo = () => {
  if (!deleted) return;
  setRows(prev => [...prev, ...deleted]);   // restore deleted rows
  setDeleted(null);                          // clear undo buffer
};
```

#### CSV Export:
```js
const exportCSV = () => {
  const header = COLUMNS.map(c => c.label).join(",");
  const body   = rows.map(r => COLUMNS.map(c => r[c.key]).join(",")).join("\n");
  const blob   = new Blob([header + "\n" + body], { type: "text/csv" });
  const url    = URL.createObjectURL(blob);
  const a      = document.createElement("a");
  a.href = url; a.download = "data.csv"; a.click();
  URL.revokeObjectURL(url);  // cleanup
};
```

---

### Step 4: Key Algorithm — setTimeout(0) for Focus

```
User double-clicks cell → startEdit() called
  → setEditing({ rowId, col })   ← state update queued
  → setEditVal(val)              ← state update queued
  → setTimeout(() => inputRef.current?.focus(), 0)

React processes updates → re-renders component
  → renderCell() sees isEditing === true
  → renders <input ref={inputRef} ...>

setTimeout(0) fires AFTER render:
  → inputRef.current now points to the rendered input
  → inputRef.current.focus() works!

Without setTimeout(0):
  → focus() called BEFORE re-render
  → inputRef.current is still null (from display mode)
  → focus() silently fails, no auto-focus
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| `setTimeout(0)` for focus | Input doesn't exist yet when `startEdit` is called — defer until after render |
| Type coercion on commit | `Number(editVal)` for numbers, `=== "true"` for booleans |
| Select-all with filter active | `displayed.map(r => r.id)` — selects only currently visible rows |
| Undo only works once | `deleted` is set to `null` after restore — only one level of undo |

### ⚛️ Hooks Used
- `useState` — rows, selected, editing, editVal, sortCol, sortDir, filters, deleted
- `useMemo` — displayed (filtered + sorted)
- `useRef` — inputRef for auto-focus

### 💡 Key Takeaway
The `setTimeout(0)` trick for auto-focusing dynamically rendered inputs is a classic React pattern. Also: the `commitEdit()` function on `onBlur` means clicking anywhere outside the cell saves the edit — this matches real spreadsheet behavior and is what interviewers expect.

---

## P09 — Notification Center

🏢 **Asked at:** Meta, Slack, ServiceNow

### 📋 Requirements
- Bell icon with unread badge count
- Dropdown panel with notification list
- Mark individual as read / mark all as read
- Filter by type (all, unread, mentions, system)
- Delete notifications
- Relative timestamps ("2 min ago")
- Close on outside click

---

### Step 1: State Management

```js
const [notifs, setNotifs] = useState(INITIAL);  // array of notification objects
const [open,   setOpen]   = useState(false);    // dropdown open/closed
const [filter, setFilter] = useState("all");    // "all" | "unread" | "mentions" | "system"

const panelRef = useRef(null);  // ref to dropdown panel div
const btnRef   = useRef(null);  // ref to bell button

// Derived (not state):
const unread = notifs.filter(n => !n.read).length;  // computed on each render
```

**Notification object shape:**
```js
{
  id: 1,
  type: "mention",                    // "mention" | "system" | "update" | "alert"
  title: "Alice mentioned you",
  body: "Hey, can you review my PR?",
  read: false,
  time: Date.now() - 120000          // 2 minutes ago
}
```

---

### Step 2: Component Structure

```
<div style="position:relative; display:inline-block">
  ├── Bell Button (ref={btnRef})
  │   ├── 🔔 emoji
  │   └── {unread > 0 && <span> red badge (shows 9+ if overflow) </span>}
  └── {open && <div ref={panelRef}> Dropdown Panel
       ├── Header: "Notifications" + unread count + "Mark all read" button
       ├── Filter Tabs: [all] [unread] [mentions] [system]
       └── Scrollable List:
           └── filtered.map(n =>
                 <div style="background: n.read ? transparent : subtle-purple">
                   ├── Type emoji icon
                   ├── Center: title (bold if unread) + timestamp + body + type badge
                   │         + "Mark read" button (if !n.read)
                   └── ✕ delete button
                 </div>
               )
      </div>}
```

---

### Step 3: Core Logic

#### Outside-click close (most important pattern):
```js
useEffect(() => {
  const handler = (e) => {
    if (
      open &&
      !panelRef.current?.contains(e.target) &&  // click NOT inside panel
      !btnRef.current?.contains(e.target)        // click NOT on bell button
    ) {
      setOpen(false);
    }
  };
  document.addEventListener("mousedown", handler);
  return () => document.removeEventListener("mousedown", handler);
}, [open]);
// Re-runs when `open` changes — ensures fresh reference to current `open` value
```

**Why `mousedown` instead of `click`?**
- `mousedown` fires before `click`
- Prevents a race condition where clicking a button inside the panel fires both `mousedown` (close) and `click` (action) — but in the correct order

#### Filter logic:
```js
const filtered = notifs.filter(n => {
  if (filter === "unread")   return !n.read;
  if (filter === "mentions") return n.type === "mention";
  if (filter === "system")   return n.type === "system" || n.type === "alert";
  return true;  // "all" — return everything
});
```

#### `timeAgo(date)` — relative timestamp:
```js
function timeAgo(date) {
  const diff = (Date.now() - date) / 1000;  // seconds since notification
  if (diff < 60)    return `${Math.floor(diff)}s ago`;       // < 1 minute
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;  // < 1 hour
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;// < 1 day
  return `${Math.floor(diff / 86400)}d ago`;                 // days
}
```

#### Badge overflow handling:
```js
{unread > 9 ? "9+" : unread}
// Shows "9+" instead of "10", "11" etc — prevents badge from growing too large
```

---

### Step 4: Key Algorithm — Outside Click Pattern

```
Two refs needed:
  panelRef → the dropdown panel
  btnRef   → the bell button

Why TWO refs?
  If you only check !panelRef.current.contains(e.target):
    → Clicking the bell button closes the panel (button is outside panel)
    → But clicking bell again immediately reopens it
    → Result: button click = close + reopen = appears to not close

  With both refs:
    → Click bell: btnRef.contains(target) = true → don't close
    → toggle happens via onClick on the button
    → Click outside both: neither contains → close

Event flow on outside click:
  User clicks outside panel and button
    → mousedown fires on document
    → handler runs
    → !panelRef.contains(target) = true
    → !btnRef.contains(target) = true
    → setOpen(false)
    → panel unmounts
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Clicking bell button closes + reopens | `btnRef` excluded from "outside" check — toggle handled by `onClick` |
| Memory leak from event listener | Cleanup function removes listener on effect re-run or unmount |
| "9+" badge overflow | Explicit `unread > 9 ? "9+" : unread` check |
| No notifications in filtered view | `filtered.length === 0` renders "No notifications" empty state |

### ⚛️ Hooks Used
- `useState` — notifs array, open boolean, filter string
- `useRef` — panelRef (dropdown), btnRef (bell button)
- `useEffect` — outside click listener
- `useCallback` — not used here (simple functions)

### 💡 Key Takeaway
The outside-click pattern requires **two refs** — one for the panel and one for the trigger button. This prevents the classic "double-toggle" bug. Always use `mousedown` (not `click`) for the document listener to ensure correct event ordering.

---

## P10 — Timer + Stopwatch + Countdown

🏢 **Asked at:** Google, Amazon, Razorpay

### 📋 Requirements
- Stopwatch: start/pause/reset with lap times
- Countdown timer: configurable duration, circular SVG progress
- Accurate timing using `Date.now()` (NOT setInterval)
- Lap history with fastest/slowest highlighted

---

### Step 1: State Management (Stopwatch component)

```js
const [elapsed, setElapsed] = useState(0);     // total elapsed ms to display
const [running, setRunning] = useState(false);  // is stopwatch running?
const [laps,    setLaps]    = useState([]);     // array of cumulative elapsed ms at each lap

const startRef = useRef(null);   // wall-clock timestamp when current run started
const rafRef   = useRef(null);   // current requestAnimationFrame ID
const baseRef  = useRef(0);      // accumulated elapsed ms from previous (paused) runs
```

**State Management (Countdown component):**
```js
const [duration,  setDuration]  = useState(60);      // user-entered seconds
const [remaining, setRemaining] = useState(60000);   // ms remaining
const [running,   setRunning]   = useState(false);
const [finished,  setFinished]  = useState(false);

const endRef = useRef(null);   // target wall-clock time when countdown ends
const rafRef = useRef(null);   // rAF ID
```

---

### Step 2: Component Structure

```
<div className="card">
  └── <div style="display:flex; gap:32px; flexWrap:wrap">
       ├── <Stopwatch />
       │   ├── Big time display (48px, green when running)
       │   ├── [▶ Start / ⏸ Pause] [🏁 Lap] [↺ Reset]
       │   └── Laps list (reversed order — newest first)
       │       └── laps.map(lapTime => <div> Lap N | lap diff | cumulative </div>)
       ├── Vertical divider
       └── <Countdown />
           ├── Duration input (disabled while running)
           ├── SVG circular progress ring
           │   ├── Gray background circle
           │   └── Colored arc (changes color as time runs out)
           ├── "🔔 Time's up!" (when finished)
           └── [▶ Start / ⏸ Pause] [↺ Reset]
```

---

### Step 3: Core Logic — Stopwatch

#### `tick()` — the animation loop:
```js
const tick = useCallback(() => {
  // elapsed = time accumulated before this run + time since this run started
  setElapsed(baseRef.current + (Date.now() - startRef.current));
  rafRef.current = requestAnimationFrame(tick);  // schedule next frame (~60fps)
}, []);
```

#### `start()`:
```js
const start = () => {
  startRef.current = Date.now();   // record wall-clock time of start
  setRunning(true);
  rafRef.current = requestAnimationFrame(tick);
};
```

#### `pause()`:
```js
const pause = () => {
  cancelAnimationFrame(rafRef.current);
  baseRef.current += Date.now() - startRef.current;  // accumulate elapsed time
  setRunning(false);
  // Next time start() is called: baseRef.current already has previous time
};
```

#### `reset()`:
```js
const reset = () => {
  cancelAnimationFrame(rafRef.current);
  setRunning(false); setElapsed(0); setLaps([]);
  baseRef.current = 0;  // clear accumulated time
};
```

#### `lap()`:
```js
const lap = () => setLaps(l => [...l, elapsed]);
// Saves CURRENT total elapsed time — lap diff calculated during render
```

#### Lap diff and fastest/slowest calculation:
```js
const lapDiff = i === 0 ? lapTime : lapTime - laps[i - 1];
// Lap 1: diff = cumulative (no previous lap)
// Lap 2+: diff = this cumulative - previous cumulative

const minLap = Math.min(...laps.map((l,i) => i === 0 ? l : l - laps[i-1]));
const maxLap = Math.max(...laps.map((l,i) => i === 0 ? l : l - laps[i-1]));

const isFastest = laps.length > 1 && lapDiff === minLap;  // only highlight with 2+ laps
const isSlowest = laps.length > 1 && lapDiff === maxLap;
```

---

### Step 4: Key Algorithm — Why requestAnimationFrame + Date.now()

**The problem with setInterval:**
```
setInterval(() => elapsed += 100, 100)  // intended: 100ms interval

Reality:
  Interval fires at: 100ms, 200ms, 300ms...
  But JS event loop can delay: 100ms, 205ms, 310ms, 421ms...
  Each delay ACCUMULATES → after 1 minute → could be 10+ seconds off!
```

**The solution — Date.now() anchored:**
```
startRef.current = Date.now()    // record exact start time

each tick:
  elapsed = baseRef.current + (Date.now() - startRef.current)
           ↑ previous pauses   ↑ wall-clock diff — ALWAYS accurate

No matter how delayed the frame fires, elapsed is always correct!
```

**Countdown SVG circular progress:**
```js
const circumference = 2 * Math.PI * 60;  // circle radius=60 → circumference ≈ 376.99px

strokeDasharray={circumference}          // total dash length = full circle
strokeDashoffset={circumference * (1 - pct/100)}
// pct=100 (full) → offset=0 → full circle shown
// pct=50  (half) → offset=circumference/2 → half circle shown
// pct=0   (empty) → offset=circumference → nothing shown

transform="rotate(-90 70 70)"
// Default SVG starts at 3 o'clock position
// rotate -90° → starts at 12 o'clock (top)
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| `setInterval` drift | Use `requestAnimationFrame + Date.now()` — always wall-clock accurate |
| rAF keeps running after unmount | `useEffect(() => () => cancelAnimationFrame(rafRef.current), [])` cleanup |
| Lap highlights with only 1 lap | `laps.length > 1` guard — no fastest/slowest with only 1 lap |
| Duration input changes while paused | `useEffect([duration])` → `setRemaining(duration * 1000)` syncs it |

### ⚛️ Hooks Used
- `useState` — elapsed, running, laps (stopwatch); remaining, finished, duration (countdown)
- `useRef` — startRef, rafRef, baseRef, endRef
- `useCallback` — tick function (stable reference for rAF loop)
- `useEffect` — cleanup rAF on unmount, sync duration to remaining

### 💡 Key Takeaway
**Never use `setInterval` for timer display.** The correct approach: store the wall-clock start time in a ref, then each animation frame compute `elapsed = Date.now() - startTime`. This is always accurate regardless of frame timing. `requestAnimationFrame` gives ~60fps updates and automatically pauses when the tab is not visible.

---

## P11 — Memory Card Game

🏢 **Asked at:** Google, Meta (UI/game logic rounds)

### 📋 Requirements
- 4×4 grid of face-down cards (8 pairs)
- Flip two cards, check for match
- Matched cards stay face-up, mismatched flip back after 1s
- Track moves, matches, time elapsed
- Win detection
- Difficulty levels (4×4, 6×4)

---

### Step 1: State Management

```js
const [pairs,    setPairs]    = useState(8);              // 8 or 12 pairs (difficulty)
const [cards,    setCards]    = useState(() => createDeck(8)); // array of card objects
const [selected, setSelected] = useState([]);             // IDs of currently flipped (unmatched) cards (max 2)
const [moves,    setMoves]    = useState(0);              // total pair-attempts counter
const [matches,  setMatches]  = useState(0);              // number of matched pairs found
const [locked,   setLocked]   = useState(false);          // prevents clicking 3rd card during delay
const [elapsed,  setElapsed]  = useState(0);              // seconds since game started
const [started,  setStarted]  = useState(false);          // true after first card flip
const [won,      setWon]      = useState(false);          // true when all pairs matched

const timerRef = useRef(null);  // interval ID for elapsed timer
```

**Card object shape:**
```js
{
  id: 0,            // position index (0-15 for 4×4)
  emoji: "🎯",       // the face content
  flipped: false,   // true = face up (temporarily)
  matched: false    // true = permanently face up (matched)
}
```

---

### Step 2: `createDeck(pairs)` — Deck Generation

```js
function createDeck(pairs) {
  const emojis = EMOJIS.slice(0, pairs);              // take first N emojis
  const deck   = [...emojis, ...emojis]               // duplicate for pairs
    .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
    .sort(() => Math.random() - 0.5)                  // Fisher-Yates shuffle (approximate)
    .map((card, i) => ({ ...card, id: i }));          // reassign sequential IDs after shuffle
  return deck;
}
```

**Why reassign IDs after shuffle?**
After sorting, card positions change. The `id` must equal the card's array index to ensure React's `key` prop is stable and `cards.find(c => c.id === id)` works correctly.

---

### Step 3: Core Logic — `flip(id)` function

```js
const flip = (id) => {
  if (locked) return;                           // GUARD: board locked during match evaluation
  const card = cards.find(c => c.id === id);
  if (!card || card.flipped || card.matched) return;  // GUARD: ignore already flipped/matched

  if (!started) setStarted(true);              // start timer on first flip

  const newSelected = [...selected, id];       // add this card to selected list
  setCards(prev => prev.map(c => c.id === id ? { ...c, flipped: true } : c));

  if (newSelected.length === 2) {
    // Two cards flipped — evaluate match
    setMoves(m => m + 1);                      // increment move counter
    setLocked(true);                           // LOCK board — prevent 3rd click

    const [a, b] = newSelected.map(sid => cards.find(c => c.id === sid));
    const bCard  = cards.find(c => c.id === id);   // note: b might not be in cards yet

    if (a.emoji === bCard.emoji) {
      // MATCH — short delay then mark as matched
      setTimeout(() => {
        setCards(prev => prev.map(c =>
          c.id === a.id || c.id === id ? { ...c, matched: true } : c
        ));
        const newMatches = matches + 1;
        setMatches(newMatches);
        setSelected([]);
        setLocked(false);                      // unlock board
        if (newMatches === pairs) {            // WIN condition
          setWon(true);
          clearInterval(timerRef.current);    // stop timer
        }
      }, 400);  // 400ms delay before marking matched (visual confirmation)
    } else {
      // NO MATCH — flip both back after 1 second
      setTimeout(() => {
        setCards(prev => prev.map(c =>
          c.id === a.id || c.id === id ? { ...c, flipped: false } : c
        ));
        setSelected([]);
        setLocked(false);                      // unlock board
      }, 1000);
    }
  } else {
    setSelected(newSelected);                  // first card — just store it
  }
};
```

---

### Step 4: Key Algorithm — Lock Pattern

```
State machine for a pair of flips:

UNLOCKED → user clicks Card A
  → setCards: A.flipped = true
  → selected = [A.id]
  → still UNLOCKED (only 1 card)

UNLOCKED → user clicks Card B
  → setCards: B.flipped = true
  → newSelected = [A.id, B.id]
  → setLocked(true)    ← BOARD LOCKED!
  → evaluate match...

  IF match (400ms delay):
    → setCards: A.matched = true, B.matched = true
    → setLocked(false)   ← board unlocked

  IF no match (1000ms delay):
    → setCards: A.flipped = false, B.flipped = false
    → setLocked(false)   ← board unlocked

While LOCKED → any click on any card:
  → flip() starts with: if (locked) return
  → click is ignored!
```

**Timer logic:**
```js
useEffect(() => {
  if (started && !won) {
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
  }
  return () => clearInterval(timerRef.current);
}, [started, won]);
// Starts when started=true, stops when won=true or on cleanup
```

---

### Step 5: Edge Cases & Interview Traps

| Issue | How it's handled |
|-------|-----------------|
| Click 3rd card during delay | `locked` state returns early from `flip()` |
| Click already-flipped card | `card.flipped || card.matched` guard |
| Timer continues after win | `clearInterval` inside the match check when `newMatches === pairs` |
| Deck shuffle bias | `.sort(() => Math.random() - 0.5)` is not perfectly uniform — a Knuth shuffle would be more correct, but acceptable for interviews |

### ⚛️ Hooks Used
- `useState` — 8 state variables tracking game state
- `useEffect` — timer lifecycle (start/stop based on started/won)
- `useRef` — timer interval ID
- `useCallback` — reset function

### 💡 Key Takeaway
The `locked` state is the critical interview concept. Without it, a fast user can click a 3rd card before the 1-second flip-back animation completes, breaking the game logic. The `locked → setTimeout → unlock` pattern is the standard solution.

---

## P12 — Visual Workflow Builder

🏢 **Asked at:** ServiceNow, Zapier, Workato

### 📋 Requirements
- Add/remove steps (Trigger, Action, Condition, Delay, Notification)
- Drag to reorder steps
- Per-step configurable properties
- Validate workflow before run
- Run simulation with async step execution
- Export workflow as JSON

---

### Step 1: State Management

```js
const [steps,   setSteps]   = useState([makeStep("trigger"), makeStep("action")]);
// Array of step objects — the workflow definition

const [running, setRunning] = useState(false);  // prevents edits during simulation
const [errors,  setErrors]  = useState([]);     // validation error messages
const [log,     setLog]     = useState([]);     // execution log entries

const dragIdx = useRef(null);  // index of the step being dragged
```

**Step object shape:**
```js
{
  id: 1,
  type: "action",          // "trigger" | "condition" | "action" | "delay" | "notification"
  name: "Action",          // editable name (inline input)
  config: { value: "" },   // type-specific config (delay uses { seconds: 2 })
  status: "idle"           // "idle" | "running" | "done" | "error"
}
```

---

### Step 3: Core Logic — Async Simulation

```js
const runWorkflow = async () => {
  if (!validate()) return;   // validate before running
  setRunning(true);
  setLog([]);
  setSteps(s => s.map(x => ({ ...x, status: "idle" })));  // reset all statuses

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    // Delay step uses its configured seconds; others use 800ms
    const delay = step.type === "delay" ? (step.config.seconds || 1) * 1000 : 800;

    // Mark step as running
    setSteps(s => s.map(x => x.id === step.id ? { ...x, status: "running" } : x));
    setLog(l => [...l, `▶ Running: ${step.name}`]);

    // Simulate async work
    await new Promise(r => setTimeout(r, delay));

    // 20% random failure for condition steps
    const failed = step.type === "condition" && Math.random() < 0.2;

    setSteps(s => s.map(x => x.id === step.id
      ? { ...x, status: failed ? "error" : "done" }
      : x
    ));
    setLog(l => [...l, failed ? `❌ ${step.name} — failed` : `✅ ${step.name} — done`]);

    if (failed) break;  // stop execution on failure
  }

  setRunning(false);
};
```

**Drag-to-reorder (splice pattern):**
```js
const onDrop = (idx) => {
  const arr = [...steps];                          // copy array
  const [moved] = arr.splice(dragIdx.current, 1); // remove from source index
  arr.splice(idx, 0, moved);                      // insert at destination index
  setSteps(arr);
  dragIdx.current = null;
};
```

**Validation rules:**
```js
const validate = useCallback(() => {
  const errs = [];
  if (steps.length === 0) errs.push("Workflow is empty");
  if (steps[0]?.type !== "trigger") errs.push("First step must be a Trigger");
  if (steps.filter(s => s.type === "trigger").length > 1) errs.push("Only one Trigger allowed");
  steps.forEach((s, i) => {
    if (!s.name.trim()) errs.push(`Step ${i + 1} has no name`);
  });
  setErrors(errs);
  return errs.length === 0;
}, [steps]);
```

### 💡 Key Takeaway
The `async for...await` loop is the key pattern for sequential step execution. Each `await new Promise(r => setTimeout(r, delay))` pauses the loop without blocking the UI, allowing React state updates between steps. This simulates an async workflow engine in the browser.

---

## P13 — Expense Tracker with Budget Alerts

🏢 **Asked at:** Intuit (TurboTax/QuickBooks), JP Morgan, Wells Fargo

### 📋 Requirements
- Add/edit/delete transactions (income & expense)
- Category tagging with monthly budgets
- Budget usage bars — alert when >80%
- Summary cards: income, expense, balance
- Filter by category/type, sort by date/amount

---

### Step 1: State Management

```js
const [txns,       setTxns]       = useState(INITIAL_TXN); // all transactions
const [form,       setForm]       = useState(EMPTY_FORM);  // current form values
const [editing,    setEditing]    = useState(null);         // null or txn ID being edited
const [errors,     setErrors]     = useState({});           // validation errors
const [filterCat,  setFilterCat]  = useState("All");
const [filterType, setFilterType] = useState("All");
const [sortBy,     setSortBy]     = useState("date");       // "date" | "amount"
const [budgets,    setBudgets]    = useState(BUDGETS_DEFAULT);
```

---

### Step 3: Core Logic

#### Summary values (inline, not state):
```js
const totalIncome  = txns.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
const totalExpense = txns.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
const balance      = totalIncome - totalExpense;
// Net balance color: green if positive, red if negative
```

#### Category spend map (useMemo):
```js
const catSpend = useMemo(() => {
  const map = {};
  txns.filter(t => t.type === "expense").forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;  // accumulate per category
  });
  return map;
}, [txns]);
// { Food: 3200, Bills: 2100, Travel: 6500, ... }
```

#### Budget bar calculation:
```js
const spent = catSpend[cat] || 0;
const pct   = Math.min(100, (spent / budget) * 100);  // cap at 100%
const color = pct >= 100 ? "red" : pct >= 80 ? "orange" : "green";
// Alert shown when pct >= 80
```

#### Edit flow:
```js
const startEdit = (txn) => {
  setEditing(txn.id);
  setForm({
    type: txn.type, category: txn.category,
    amount: String(txn.amount),  // number → string for input
    desc: txn.desc, date: txn.date
  });
};
// Same form component handles both Add and Edit modes
// Submit checks editing !== null to decide update vs create
```

### 💡 Key Takeaway
The **dual-purpose form** pattern (same form for add + edit) reduces code duplication. `editing` state holds the ID being edited — `null` means add mode, an ID means edit mode. `catSpend` as a `useMemo`-derived map avoids recomputing category totals on every render.

---

## P14 — Multi-Level Approval Workflow

🏢 **Asked at:** ServiceNow, VMware, Broadcom, JP Morgan

### 📋 Requirements
- Submit requests with title/type/amount/justification
- Dynamic approval chain based on amount (Manager → Director → CFO)
- Approve/Reject with comments at each level
- Full audit trail per request
- Toast notifications on decisions

---

### Step 1: State Management

```js
const [requests,      setRequests]      = useState([]);  // all submitted requests
const [form,          setForm]          = useState({...}); // new request form
const [selected,      setSelected]      = useState(null);  // expanded request ID
const [comment,       setComment]       = useState("");     // approver comment
const [notifications, setNotifications] = useState([]);    // toast messages (max 5)
```

**Request object shape:**
```js
{
  id: 100,
  title: "AWS License",
  type: "Software License",
  amount: 80000,
  justification: "...",
  status: "pending",       // "pending" | "approved" | "rejected"
  levels: [                // derived from amount
    { role: "Manager",  threshold: 0,     status: "pending", comment: "", decidedAt: null },
    { role: "Director", threshold: 50000, status: "pending", comment: "", decidedAt: null },
  ],
  currentLevel: 0,         // index into levels array
  auditTrail: [...]         // array of { action, by, at, comment }
}
```

---

### Step 3: Key Algorithm — Dynamic Approval Chain

```js
const APPROVAL_LEVELS = [
  { role: "Manager",  threshold: 0      },
  { role: "Director", threshold: 50000  },
  { role: "CFO",      threshold: 200000 },
];

const getRequiredLevels = (amount) =>
  APPROVAL_LEVELS.filter(l => amount >= l.threshold);

// amount = 30,000  → [Manager]           (1 level)
// amount = 80,000  → [Manager, Director] (2 levels)
// amount = 250,000 → [Manager, Director, CFO] (3 levels)
```

#### `decide(reqId, decision)` — the state machine:
```js
const decide = (reqId, decision) => {
  setRequests(prev => prev.map(req => {
    if (req.id !== reqId) return req;

    const levels = [...req.levels];
    const ci = req.currentLevel;                     // current approver index

    levels[ci] = { ...levels[ci], status: decision, comment, decidedAt: now() };

    const trail = [...req.auditTrail, { action: decision, by: levels[ci].role, ... }];

    if (decision === "rejected") {
      return { ...req, levels, status: "rejected", auditTrail: trail };
    } else if (ci + 1 < levels.length) {
      // More levels remain → advance to next level
      return { ...req, levels, currentLevel: ci + 1, status: "pending", auditTrail: trail };
    } else {
      // Last level approved → fully approved
      return { ...req, levels, status: "approved", auditTrail: trail };
    }
  }));
};
```

### 💡 Key Takeaway
The approval chain is a **finite state machine**. Each request has a `currentLevel` pointer that advances on approval. The key insight: the chain length is dynamic (determined at submission time from `getRequiredLevels(amount)`), not hardcoded.

---

## P15 — Stock Watchlist with Live Prices

🏢 **Asked at:** JP Morgan, Wells Fargo, Goldman Sachs, Broadcom

### 📋 Requirements
- Live price simulation (every 1.5s)
- Per-stock sparklines (SVG, last 30 ticks)
- Price alerts (notify when price crosses threshold)
- Portfolio value tracker
- Pause/resume, sort by symbol/price/change%

---

### Step 1: State Management

```js
const [watchlist,   setWatchlist]   = useState(["AAPL","MSFT","NVDA","JPM"]);
const [prices,      setPrices]      = useState({ AAPL:185, MSFT:380, ... });  // current prices
const [history,     setHistory]     = useState({ AAPL:[185], MSFT:[380], ... }); // price arrays
const [prevPrices,  setPrevPrices]  = useState({ ... });  // previous tick prices (for % change)
const [paused,      setPaused]      = useState(false);
const [alerts,      setAlerts]      = useState({});       // { symbol: threshold }
const [firedAlerts, setFiredAlerts] = useState([]);
const [holdings,    setHoldings]    = useState({});       // { symbol: shareCount }

const intervalRef = useRef(null);
```

---

### Step 3: Core Logic — `tick()` function

```js
const tick = useCallback(() => {
  setPrevPrices(p => ({ ...p, ...prices }));  // snapshot current prices as "previous"
  setPrices(prev => {
    const next = {};
    Object.keys(prev).forEach(sym => {
      // Random walk: slight upward bias (0.48 vs 0.50)
      const change = (Math.random() - 0.48) * prev[sym] * 0.015;
      next[sym] = Math.max(1, prev[sym] + change);  // floor at $1
    });

    // Alert detection: crossing upward
    Object.entries(alerts).forEach(([sym, threshold]) => {
      if (threshold && prev[sym] < threshold && next[sym] >= threshold) {
        setFiredAlerts(a => [`🔔 ${sym} crossed $${threshold}!`, ...a].slice(0, 5));
      }
    });

    // Update history (keep last 30 ticks)
    setHistory(h => {
      const nh = {};
      Object.keys(next).forEach(sym => {
        nh[sym] = [...(h[sym] || []), next[sym]].slice(-30);
      });
      return nh;
    });

    return next;
  });
}, [prices, alerts]);
```

**Price change % calculation:**
```js
const change    = price - prev;
const changePct = ((change / prev) * 100);
const isUp      = change >= 0;
// Display: "+1.23%" in green, "-0.87%" in red
```

**Portfolio value:**
```js
const portfolioValue = watchlist.reduce(
  (sum, sym) => sum + (holdings[sym] || 0) * prices[sym],
  0
);
// shares × price per stock, summed across watchlist
```

**Sparkline (normalized to stock's own range):**
```js
function Sparkline({ data, color }) {
  const min   = Math.min(...data);
  const max   = Math.max(...data);
  const range = max - min || 1;  // avoid divide by 0
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;  // normalize to own range
    return `${x},${y}`;
  }).join(" ");
  return <svg><polyline points={pts} stroke={color} /></svg>;
}
```

**Note:** This normalizes to the stock's own min/max range (not a global max). This makes small movements visible even for high-priced stocks.

### 💡 Key Takeaway
The `prevPrices` state is needed to calculate the per-tick % change. Without it, you'd only have the current price and couldn't show green/red. The alert detection checks `prev[sym] < threshold && next[sym] >= threshold` — a "crossing" check, not just "above threshold" — to fire only once when the price crosses the level.

---

## P16 — IT Support Ticket System

🏢 **Asked at:** ServiceNow, VMware, Broadcom

### 📋 Requirements
- Create tickets with priority, category, description
- Ticket states: Open → In Progress → Resolved → Closed
- Assign to agents, add comment threads
- SLA countdown timer per priority (P1: 1hr, P2: 4hr, P3: 8hr, P4: 24hr)
- Bulk actions (assign, close, delete)
- Filter by status/priority/assignee, dashboard summary

---

### Step 1: State Management

```js
const [tickets,        setTickets]        = useState(INITIAL_TICKETS);
const [selected,       setSelected]       = useState(null);       // expanded ticket ID
const [form,           setForm]           = useState({...});      // new ticket form
const [comment,        setComment]        = useState("");          // comment input
const [filterStatus,   setFilterStatus]   = useState("All");
const [filterPriority, setFilterPriority] = useState("All");
const [filterAssignee, setFilterAssignee] = useState("All");
const [bulkSelected,   setBulkSelected]   = useState([]);        // IDs selected for bulk ops
const [bulkAssignee,   setBulkAssignee]   = useState("Alice");
```

**SLA Hours config:**
```js
const SLA_HOURS = { P1:1, P2:4, P3:8, P4:24 };
// P1 Critical = 1 hour SLA
// P2 High     = 4 hours SLA
// P3 Medium   = 8 hours SLA
// P4 Low      = 24 hours SLA
```

---

### Step 3: Core Logic

#### `SLABadge` component (live countdown):
```js
function SLABadge({ priority, createdAt }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 10000); // update every 10s
    return () => clearInterval(t);
  }, []);

  const slaMs     = SLA_HOURS[priority] * 3600000;    // total SLA in ms
  const elapsed   = now - createdAt;                   // how long it's been open
  const remaining = slaMs - elapsed;                   // time left
  const pct       = Math.min(100, (elapsed / slaMs) * 100);  // % of SLA used
  const breached  = remaining <= 0;

  // Colors: green → orange at 75% → red at breach
}
```

#### `bulkAction(action)`:
```js
const bulkAction = (action) => {
  setTickets(t => t.map(x => {
    if (!bulkSelected.includes(x.id)) return x;
    if (action === "assign") return { ...x, assignee: bulkAssignee };
    if (action === "close")  return { ...x, status: "Closed" };
    return x;
  }));
  if (action === "delete")
    setTickets(t => t.filter(x => !bulkSelected.includes(x.id)));
  setBulkSelected([]);  // clear selection after action
};
```

#### `addComment(id)`:
```js
const addComment = (id) => {
  if (!comment.trim()) return;
  setTickets(t => t.map(x => x.id === id
    ? { ...x, comments: [...x.comments, { text:comment, at:new Date().toLocaleTimeString(), by:"You" }] }
    : x
  ));
  setComment("");
};
```

#### Summary (useMemo):
```js
const summary = useMemo(() => ({
  open:       tickets.filter(t => t.status === "Open").length,
  inProgress: tickets.filter(t => t.status === "In Progress").length,
  resolved:   tickets.filter(t => t.status === "Resolved").length,
  p1:         tickets.filter(t => t.priority === "P1" && t.status !== "Closed").length,
}), [tickets]);
```

### 💡 Key Takeaway
The `SLABadge` component is self-contained — it manages its own `now` state and interval. This is the **component-level timer** pattern: each rendered badge gets its own independent timer rather than a global clock. SLA color changes at 75% → orange, breached → red provides clear visual urgency signaling.

---

## P17 — Rich Text Editor (No Library)

🏢 **Asked at:** Intuit, ServiceNow, VMware, Broadcom

### 📋 Requirements
- Bold, Italic, Underline, Strikethrough, Headings (H1/H2/H3)
- Lists, Text alignment, Text color picker
- Undo/Redo (browser native), Word count + char count
- Export as HTML, Placeholder text

---

### Step 1: State Management

```js
const editorRef = useRef(null);  // ref to the contentEditable div

const [stats,    setStats]    = useState({ words:0, chars:0 }); // live word/char count
const [html,     setHtml]     = useState("");                    // raw HTML for export/preview
const [showHtml, setShowHtml] = useState(false);                 // toggle HTML source view
const [isEmpty,  setIsEmpty]  = useState(true);                  // controls placeholder visibility
```

---

### Step 3: Core Logic

#### `exec(cmd, val)` — the core formatting function:
```js
const exec = useCallback((cmd, val = null) => {
  document.execCommand(cmd, false, val);
  // false = don't show browser UI prompts
  // val = optional value (e.g., color hex, heading tag)
  editorRef.current?.focus();  // re-focus editor after command
}, []);
```

**execCommand reference:**
```js
exec("bold")                    // toggles <strong> on selection
exec("italic")                  // toggles <em> on selection
exec("underline")               // toggles <u> on selection
exec("strikeThrough")           // toggles <s> on selection
exec("formatBlock", "h1")       // wraps selection in <h1>
exec("formatBlock", "p")        // wraps in <p> (paragraph)
exec("insertUnorderedList")     // creates <ul>
exec("insertOrderedList")       // creates <ol>
exec("justifyCenter")           // center alignment
exec("foreColor", "#ef4444")    // red text color
exec("undo")                    // browser's native undo
exec("redo")                    // browser's native redo
```

#### Why `onMouseDown` NOT `onClick` on toolbar buttons:
```js
onMouseDown={e => { e.preventDefault(); exec(item.cmd, item.val || null); }}
```
**Critical:** `e.preventDefault()` prevents the toolbar button click from stealing focus from the editor. If you use `onClick`, the editor loses its selection before `execCommand` runs — formatting applies to nothing!

#### `updateStats()` — updates word count after each keystroke:
```js
const updateStats = useCallback(() => {
  const text  = editorRef.current?.innerText || "";  // innerText = plain text only
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  setStats({ words, chars: text.length });
  setIsEmpty(!text.trim());
  setHtml(editorRef.current?.innerHTML || "");  // innerHTML = formatted HTML
}, []);
// Called on: onInput + onKeyUp
```

#### Placeholder implementation:
```js
// Absolute-positioned div behind the editor
{isEmpty && (
  <div style={{
    position:"absolute", top:"var(--s4)", left:"var(--s4)",
    color:"var(--t3)", pointerEvents:"none", userSelect:"none"  // not interactive
  }}>
    Start typing your document...
  </div>
)}
```

### 💡 Key Takeaway
`document.execCommand` is deprecated in the spec but fully functional in all browsers. The most important implementation detail: use `onMouseDown` with `e.preventDefault()` on toolbar buttons, NOT `onClick`. This preserves the text selection in the `contentEditable` div when the user clicks a format button.

---

## P18 — Calendar Scheduler

🏢 **Asked at:** ServiceNow, VMware, Intuit, Broadcom

### 📋 Requirements
- Monthly calendar view with prev/next navigation
- Add/delete events per day (title, type, time)
- Click day to view/add events
- Today highlight, event dots per day

---

### Step 1: State Management

```js
const today  = new Date();
const [year,     setYear]     = useState(today.getFullYear());
const [month,    setMonth]    = useState(today.getMonth()); // 0-11
const [events,   setEvents]   = useState(INITIAL_EVENTS);   // flat array of all events
const [selected, setSelected] = useState(null);             // "YYYY-MM-DD" or null
const [form,     setForm]     = useState({ title:"", type:"Meeting", time:"09:00" });
```

---

### Step 3: Core Logic

#### Calendar grid construction:
```js
const daysInMonth = new Date(year, month + 1, 0).getDate();
// day 0 of NEXT month = last day of THIS month
// e.g. new Date(2024, 2, 0) = Feb 29, 2024 → daysInMonth = 29

const firstDay = new Date(year, month, 1).getDay();
// Day of week for 1st of month: 0=Sun, 1=Mon, ..., 6=Sat

// Build cells array
const cells = [];
for (let i = 0; i < firstDay; i++) cells.push(null);  // leading empty cells
for (let d = 1; d <= daysInMonth; d++) cells.push(d); // day numbers
// Render in a CSS grid with 7 columns
```

#### Date string helper:
```js
const toDateStr = (y, m, d) =>
  `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
// Produces "2024-01-05" format for consistent lookup
const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());
```

#### Event lookup map (useMemo):
```js
const eventsByDate = useMemo(() => {
  const map = {};
  events.forEach(e => {
    map[e.date] = [...(map[e.date] || []), e];  // group by date string
  });
  return map;
}, [events]);
// Access: eventsByDate["2024-01-15"] → [...events for that day]
```

#### Month navigation with year rollover:
```js
const prevMonth = () => {
  if (month === 0) { setMonth(11); setYear(y => y - 1); }  // Jan → Dec of prev year
  else setMonth(m => m - 1);
};
const nextMonth = () => {
  if (month === 11) { setMonth(0); setYear(y => y + 1); }  // Dec → Jan of next year
  else setMonth(m => m + 1);
};
```

### 💡 Key Takeaway
The key date math tricks: `new Date(year, month+1, 0).getDate()` gets days in month; `new Date(year, month, 1).getDay()` gets the starting offset. The `eventsByDate` map converts an O(n) search per day into an O(1) lookup.

---

## P19 — Interactive Network Diagram (SVG)

🏢 **Asked at:** VMware, Broadcom, ServiceNow

### 📋 Requirements
- SVG node graph with drag-to-reposition
- Add/remove nodes and edges
- Click to select, hover to highlight connected nodes
- Status indicators (healthy/warning/down), auto-layout

---

### Step 1: State Management

```js
const [nodes,    setNodes]    = useState(INITIAL_NODES);  // { id, label, type, x, y, status }
const [edges,    setEdges]    = useState(INITIAL_EDGES);  // [[nodeId, nodeId], ...]
const [selected, setSelected] = useState(null);           // selected node ID
const [hovered,  setHovered]  = useState(null);           // hovered node ID
const [dragging, setDragging] = useState(null);           // { id, offsetX, offsetY }
const [addEdge,  setAddEdge]  = useState(null);           // first node when adding edge

const svgRef = useRef(null);  // ref to SVG element for getBoundingClientRect()
```

---

### Step 3: Core Logic — SVG Drag

```js
const onMouseDown = useCallback((e, id) => {
  e.stopPropagation();
  if (addEdge !== null) {
    // Edge-adding mode: second click creates the edge
    if (addEdge !== id) setEdges(ed => [...ed, [addEdge, id]]);
    setAddEdge(null);
    return;
  }
  const node = nodes.find(n => n.id === id);
  const rect = svgRef.current.getBoundingClientRect();  // SVG position in viewport
  setDragging({
    id,
    offsetX: e.clientX - rect.left - node.x,  // cursor offset from node center
    offsetY: e.clientY - rect.top  - node.y,
  });
  setSelected(id);
}, [nodes, addEdge]);

const onMouseMove = useCallback((e) => {
  if (!dragging) return;
  const rect = svgRef.current.getBoundingClientRect();
  setNodes(prev => prev.map(n =>
    n.id === dragging.id
      ? { ...n,
          x: e.clientX - rect.left - dragging.offsetX,  // subtract offset
          y: e.clientY - rect.top  - dragging.offsetY,
        }
      : n
  ));
}, [dragging]);
```

**Why attach to `window`, not SVG?**
```js
useEffect(() => {
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup",   onMouseUp);
  return () => { /* remove listeners */ };
}, [onMouseMove, onMouseUp]);
// If attached only to SVG: moving mouse too fast outside SVG loses the drag
// window listeners catch the event regardless of where cursor is
```

#### Auto-layout (grid):
```js
const autoLayout = () => {
  const cols = Math.ceil(Math.sqrt(nodes.length));  // square-ish grid
  setNodes(n => n.map((node, i) => ({
    ...node,
    x: 100 + (i % cols) * 160,          // column position
    y: 80  + Math.floor(i / cols) * 140, // row position
  })));
};
```

#### Connected nodes for highlight:
```js
const connectedTo = (id) => {
  const connected = new Set();
  edges.forEach(([a, b]) => {
    if (a === id) connected.add(b);
    if (b === id) connected.add(a);
  });
  return connected;
};
// Hover node → dim all nodes NOT in connected set
const opacity = hovered && !isHovered && !isConnected ? 0.4 : 1;
```

### 💡 Key Takeaway
The offset calculation `offsetX = clientX - rect.left - node.x` is the key to smooth SVG dragging. It stores how far the cursor is from the node's center at the start of the drag, then subtracts that on every move. Without the offset, the node "jumps" to align its center with the cursor.

---

## P20 — Code Review / Diff Viewer

🏢 **Asked at:** VMware, Broadcom, GitHub-style companies

### 📋 Requirements
- Unified diff view with line numbers
- Inline comments per line, reply threads
- Overall review decision (Approve/Request Changes/Comment)
- Line additions in green, removals in red

---

### Step 1: State Management

```js
const [comments,     setComments]     = useState({});    // { lineKey: [...comment objects] }
const [newComment,   setNewComment]   = useState({});    // { lineKey: "current input text" }
const [review,       setReview]       = useState(null);  // "approved" | "changes" | "comment" | null
const [reviewNote,   setReviewNote]   = useState("");
const [activeComment, setActiveComment] = useState(null); // lineKey of open comment input

const diff = useMemo(() =>
  computeDiff(OLD_CODE.split("\n"), NEW_CODE.split("\n")),
[]);  // computed once since OLD_CODE and NEW_CODE are constants
```

---

### Step 3: Core Algorithm — `computeDiff`

```js
function computeDiff(oldLines, newLines) {
  const result = [];
  let oi = 0, ni = 0;

  while (oi < oldLines.length || ni < newLines.length) {
    if (oi >= oldLines.length) {
      // Ran out of old lines → remaining new lines are additions
      result.push({ type:"add", newLine:ni+1, content:newLines[ni++] });
    } else if (ni >= newLines.length) {
      // Ran out of new lines → remaining old lines are removals
      result.push({ type:"remove", oldLine:oi+1, content:oldLines[oi++] });
    } else if (oldLines[oi] === newLines[ni]) {
      // Lines are identical → "same" (shown in diff but not highlighted)
      result.push({ type:"same", oldLine:oi+1, newLine:ni+1, content:oldLines[oi] });
      oi++; ni++;
    } else {
      // Lines differ → remove old, add new (simple non-LCS diff)
      result.push({ type:"remove", oldLine:oi+1, content:oldLines[oi++] });
      result.push({ type:"add",    newLine:ni+1, content:newLines[ni++] });
    }
  }
  return result;
}
```

**Note:** This is a simplified (non-LCS) diff algorithm. It processes lines sequentially without backtracking. Real diff tools use LCS (Longest Common Subsequence) for optimal results, but this is acceptable for interviews.

#### Line key for comments:
```js
const lineKey = `${line.type}-${line.oldLine||""}-${line.newLine||""}`;
// "same-5-5" | "add--6" | "remove-3-"
// Uniquely identifies each diff line for comment storage
```

#### Comment structure:
```js
// comments = { "add--6": [{ id, text, by, at, replies:[] }] }
// Nested replies array supports comment threads
```

### 💡 Key Takeaway
The `lineKey` pattern is how you associate inline comments with specific diff lines without having to embed the comments inside the diff data structure. The diff is immutable (computed once from constant strings) — only `comments` state changes as users add feedback.

---

## P21 — Product Listing Page (Meesho / Flipkart)

🏢 **Asked at:** Meesho, Flipkart

### 📋 Requirements
- Grid/List view toggle
- Multi-select filters (category, brand, price range, rating)
- Sort: price asc/desc, rating, newest
- Add to cart / wishlist, cart count header
- Skeleton loading, empty state
- Active filter chips with remove

---

### Step 1: State Management

```js
const [view,      setView]      = useState("grid");   // "grid" | "list"
const [cart,      setCart]      = useState([]);        // array of product IDs in cart
const [wishlist,  setWishlist]  = useState([]);        // array of wishlisted product IDs
const [loading,   setLoading]   = useState(false);     // skeleton state
const [selCats,   setSelCats]   = useState([]);        // selected categories
const [selBrands, setSelBrands] = useState([]);        // selected brands
const [maxPrice,  setMaxPrice]  = useState(3000);      // price ceiling
const [minRating, setMinRating] = useState(0);         // minimum star rating
const [sortBy,    setSortBy]    = useState("default");
```

---

### Step 3: Core Logic

#### Generic `toggleFilter` helper:
```js
const toggleFilter = (arr, setArr, val) =>
  setArr(a => a.includes(val) ? a.filter(x => x !== val) : [...a, val]);
// Works for both categories and brands — same toggle-in/toggle-out logic
// Usage: toggleFilter(selCats, setSelCats, "Women")
```

#### Active filter chips derivation:
```js
const activeFilters = [
  ...selCats.map(c => ({ label:c, remove:() => toggleFilter(selCats, setSelCats, c) })),
  ...selBrands.map(b => ({ label:b, remove:() => toggleFilter(selBrands, setSelBrands, b) })),
  ...(maxPrice < 3000 ? [{ label:`≤₹${maxPrice}`, remove:() => setMaxPrice(3000) }] : []),
  ...(minRating > 0   ? [{ label:`${minRating}★+`,remove:() => setMinRating(0) }]   : []),
];
// Each chip knows its own remove function — no need to pass filter type
```

#### Sort for "Newest":
```js
if (sortBy === "newest")
  list = [...list].filter(p => p.isNew).concat(list.filter(p => !p.isNew));
// Puts isNew products first, non-new products after — stable relative order
```

#### Cart logic (Set-like behavior with array):
```js
const addToCart = (id) => setCart(c => c.includes(id) ? c : [...c, id]);
// Idempotent: calling twice doesn't duplicate
// Button shows "✓ Added" if cart.includes(p.id) — instant visual feedback
```

### 💡 Key Takeaway
The `activeFilters` array-derivation pattern creates a unified list of "what's currently filtered" with individual remove handlers. This is how production e-commerce filter chips work — each chip renders itself and knows how to remove itself without the parent managing per-chip state.

---

## P22 — Payment Checkout Flow

🏢 **Asked at:** PayPal, Visa, Mastercard, Razorpay, Stripe

### 📋 Requirements
- Multi-step: Cart → Address → Payment → Confirmation
- Cart: qty update/remove, order summary sidebar
- Address form with phone/PIN validation
- Payment: card (formatted), UPI, wallet
- Card number: XXXX XXXX XXXX XXXX format
- CVV masked, expiry MM/YY format

---

### Step 1: State Management

```js
const [step,    setStep]    = useState(0);           // 0=Cart, 1=Address, 2=Payment, 3=Confirm
const [cart,    setCart]    = useState(CART_ITEMS);   // array of { id, name, price, qty, img }
const [address, setAddress] = useState({ name:"", phone:"", line1:"", city:"", pin:"", state:"" });
const [payment, setPayment] = useState({ method:"card", card:"", expiry:"", cvv:"", upi:"" });
const [errors,  setErrors]  = useState({});
const [ordered, setOrdered] = useState(false);       // true after successful order placement
```

---

### Step 3: Core Logic

#### Card number formatter:
```js
function formatCard(val) {
  return val.replace(/\D/g,"")       // remove non-digits
            .slice(0,16)             // limit to 16 digits
            .replace(/(.{4})/g,"$1 ") // insert space after every 4 digits
            .trim();                 // remove trailing space
}
// "4111111111111111" → "4111 1111 1111 1111"
```

#### Expiry formatter:
```js
function formatExpiry(val) {
  const v = val.replace(/\D/g,"").slice(0,4);
  return v.length > 2 ? v.slice(0,2)+"/"+v.slice(2) : v;
}
// "0127" → "01/27"
```

#### Address validation:
```js
const validateAddress = () => {
  const e = {};
  if (!address.name.trim())           e.name  = "Required";
  if (!/^\d{10}$/.test(address.phone))e.phone = "10-digit number";
  if (!address.line1.trim())          e.line1 = "Required";
  if (!address.city.trim())           e.city  = "Required";
  if (!/^\d{6}$/.test(address.pin))   e.pin   = "6-digit PIN";
  setErrors(e);
  return !Object.keys(e).length;
};
```

#### Step navigation:
```js
const next = () => {
  if (step === 1 && !validateAddress()) return;  // validate before advancing
  if (step === 2 && !validatePayment()) return;
  if (step === 3) { setOrdered(true); return; }  // final step = place order
  setStep(s => s + 1);
  setErrors({});                                  // clear errors on advance
};
```

#### Order total:
```js
const subtotal = cart.reduce((s,i) => s + i.price * i.qty, 0);
const shipping = subtotal > 5000 ? 0 : 99;   // free shipping above ₹5000
const total    = subtotal + shipping;
```

### 💡 Key Takeaway
The `step` state is a simple linear index (0,1,2,3). Each step validates before advancing. The `ordered` boolean drives the success screen separately from the step counter, so you can reset to step 0 without needing to deal with the success screen's "already at step 0" edge case.

---

## P23 — Social Media Feed

🏢 **Asked at:** Sprinklr, Freshworks, Meta

### 📋 Requirements
- Post feed with like/comment/share/bookmark
- Create post (text + emoji picker)
- Optimistic UI (like updates instantly)
- Filter: All / Following / Trending
- Hashtag (#) and mention (@) highlighting
- Relative timestamps

---

### Step 1: State Management

```js
const [posts,     setPosts]     = useState(INITIAL_POSTS);  // all post objects
const [newPost,   setNewPost]   = useState("");              // compose area text
const [filter,    setFilter]    = useState("all");           // "all" | "following" | "trending"
const [showEmoji, setShowEmoji] = useState(false);           // emoji picker visible
const [page,      setPage]      = useState(1);               // for "Load more" pagination
```

---

### Step 3: Core Logic

#### Optimistic like toggle:
```js
const toggleLike = useCallback((id) => {
  setPosts(prev => prev.map(p => p.id === id
    ? { ...p,
        liked:  !p.liked,
        likes: p.liked ? p.likes - 1 : p.likes + 1  // decrement if was liked, increment if not
      }
    : p
  ));
  // In production: also fire API call here, revert on failure
}, []);
```

#### Hashtag/mention highlighting:
```js
function formatText(text) {
  return text.split(/(\s+)/).map((word, i) => {
    if (word.startsWith("#")) return <span key={i} style={{ color:"var(--a2)" }}>{word}</span>;
    if (word.startsWith("@")) return <span key={i} style={{ color:"var(--info)" }}>{word}</span>;
    return word;  // regular text unchanged
  });
}
// Splits on whitespace, checks each token's first character
```

#### Filter + pagination:
```js
const filtered = posts.filter(p => {
  if (filter === "trending")  return p.likes > 50;
  if (filter === "following") return [1,2,3].includes(p.userId);  // hardcoded followed IDs
  return true;
});
const visible = filtered.slice(0, page * 5);  // "Load more" increases page → shows more
```

#### Emoji picker:
```js
{showEmoji && (
  <div style={{ position:"absolute", ... }}>
    {EMOJIS.map(e => (
      <button onClick={() => {
        setNewPost(n => n + e);   // append emoji to text
        setShowEmoji(false);      // close picker
      }}>{e}</button>
    ))}
  </div>
)}
```

### 💡 Key Takeaway
The optimistic UI pattern: update state immediately when user clicks Like, then send the API call. If API fails, revert the state. This gives instant visual feedback. The `formatText` function returns an array of JSX elements and strings — React renders arrays fine, which is how you get inline styled text spans.

---

## P24 — Investment Portfolio Tracker

🏢 **Asked at:** Fidelity Investments, JP Morgan, Zerodha, Groww

### 📋 Requirements
- Add/remove holdings, live price simulation
- P&L per holding (gain/loss ₹ and %)
- SVG pie chart for sector allocation
- Total portfolio summary
- Sort by P&L%, value, name, CSV export

---

### Step 1: State Management

```js
const [holdings, setHoldings] = useState(INITIAL_HOLDINGS);  // { id, symbol, qty, buyPrice }
const [prices,   setPrices]   = useState({...});              // { SYMBOL: currentPrice }
const [form,     setForm]     = useState({ symbol:"TCS", qty:"", buyPrice:"" });
const [sortBy,   setSortBy]   = useState("gainPct");
```

---

### Step 3: Core Logic

#### `enriched` — computed holdings with P&L (useMemo):
```js
const enriched = useMemo(() => holdings.map(h => {
  const cur      = prices[h.symbol] || 0;
  const invested = h.qty * h.buyPrice;          // qty × buy price
  const current  = h.qty * cur;                  // qty × current price
  const gain     = current - invested;           // absolute gain/loss
  const gainPct  = (gain / invested) * 100;     // percentage gain/loss
  return { ...h, currentPrice:cur, invested, current, gain, gainPct };
}), [holdings, prices]);
```

#### SVG Pie Chart — trigonometry for sectors:
```js
function PieChart({ data, size=180 }) {
  let angle = -90;  // start from 12 o'clock (top)
  const cx = size/2, cy = size/2, r = size/2 - 10;

  return data.map((d, i) => {
    const pct   = d.value / total;
    const sweep = pct * 360;           // degrees for this slice
    const r1 = (angle * Math.PI) / 180;              // start angle in radians
    const r2 = ((angle + sweep) * Math.PI) / 180;    // end angle in radians
    const x1 = cx + r * Math.cos(r1), y1 = cy + r * Math.sin(r1);  // arc start
    const x2 = cx + r * Math.cos(r2), y2 = cy + r * Math.sin(r2);  // arc end
    const large = sweep > 180 ? 1 : 0;  // SVG arc flag: 1 if > half circle

    // SVG path: Move to center, line to start, arc to end, close
    const d_path = `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`;
    angle += sweep;  // advance angle for next slice
    return <path key={i} d={d_path} fill={COLORS[i]} />;
  });
}
```

### 💡 Key Takeaway
The `enriched` array pattern: never store computed values in state — compute them from raw data (holdings + prices) in `useMemo`. Every time `prices` updates (every 2 seconds), `enriched` recalculates automatically. The pie chart trigonometry formula `x = cx + r*cos(angle)` is the core of every SVG arc-based chart.

---

## P25 — Network / Infrastructure Monitor

🏢 **Asked at:** Cisco, Intel, VMware, Broadcom

### 📋 Requirements
- Live server health grid (CPU/Memory/Disk/Network)
- Status: healthy/warning/critical derived from metrics
- Alert log with severity, acknowledge alerts
- Click server for detailed view
- Pause/resume monitoring

---

### Step 3: Core Logic

#### Status derivation:
```js
function getStatus(metrics) {
  const max = Math.max(metrics.cpu, metrics.memory, metrics.disk);
  if (max >= 90) return "critical";
  if (max >= 75) return "warning";
  return "healthy";
}
// Status is derived from metrics — never stored separately
```

#### Alert generation in tick:
```js
SERVERS.forEach(s => {
  const m = genMetrics(prev[s.id]);
  const status     = getStatus(m);
  const prevStatus = getStatus(prev[s.id] || m);

  // Only fire alert on STATUS TRANSITION (not every tick)
  if (status === "critical" && prevStatus !== "critical") {
    newAlerts.push({ severity:"critical", msg:`CPU/Memory critical on ${s.name}`, ... });
  }
});
// Edge-triggered: fires once when crossing threshold, not continuously
```

#### Acknowledge alerts with a Set:
```js
const [acked, setAcked] = useState(new Set());
// Acknowledge: setAcked(s => new Set([...s, alertId]))
// Check: acked.has(alertId) → dim the alert
// Set provides O(1) lookup — no need to filter an array
```

### 💡 Key Takeaway
Alert generation should be **edge-triggered** (fire on status transition, not on every tick). Without the `prevStatus !== "critical"` check, the alert log fills with the same alert repeatedly. The `Set` for acknowledged alerts is the right data structure — O(1) add and lookup vs O(n) array.

---
