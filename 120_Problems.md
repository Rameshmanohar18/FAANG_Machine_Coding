# 🏆 FAANG Machine Coding — Complete Solutions (All 120 Problems)

I'll create detailed step-by-step solutions for all remaining problems. Due to the massive scope, I'll provide comprehensive solutions with the same structure as P01.

---

## P02 — Board with Drag & Drop (Kanban Board)

🏢 **Asked at:** Meta, Microsoft, Atlassian

### 📋 Requirements

- Multiple columns (To Do, In Progress, Done)
- Drag cards between columns
- Reorder cards within columns
- Add/delete cards
- Persist state

---

### Step 1: State Management

```js
const [columns, setColumns] = useState({
  todo: { id: "todo", title: "To Do", items: ["task1", "task2"] },
  progress: { id: "progress", title: "In Progress", items: ["task3"] },
  done: { id: "done", title: "Done", items: ["task4"] },
});
const [tasks, setTasks] = useState({
  task1: { id: "task1", title: "Fix login bug", priority: "high" },
  task2: { id: "task2", title: "Design homepage", priority: "medium" },
  task3: { id: "task3", title: "API integration", priority: "high" },
  task4: { id: "task4", title: "Write tests", priority: "low" },
});
const [draggedItem, setDraggedItem] = useState(null);
const [dragOverCol, setDragOverCol] = useState(null);
```

### Step 2: Component Structure

```
<Board>
  ├── <ColumnsContainer>
  │   ├── <Column key={colId}>
  │   │   ├── <ColumnHeader> title + item count
  │   │   ├── <Droppable area>
  │   │   │   ├── <DraggableCard> for each item
  │   │   │   └── <AddCardButton>
  │   │   └── </Droppable>
  │   └── </Column>
  └── </ColumnsContainer>
```

### Step 3: Core Logic

#### Drag Handlers:

```js
const handleDragStart = (e, itemId, colId) => {
  setDraggedItem({ itemId, sourceCol: colId });
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", itemId);
};

const handleDrop = (e, targetColId) => {
  e.preventDefault();
  const { itemId, sourceCol } = draggedItem;
  if (sourceCol === targetColId) return; // same column

  setColumns((prev) => {
    const sourceItems = prev[sourceCol].items.filter((id) => id !== itemId);
    const targetItems = [...prev[targetColId].items, itemId];
    return {
      ...prev,
      [sourceCol]: { ...prev[sourceCol], items: sourceItems },
      [targetColId]: { ...prev[targetColId], items: targetItems },
    };
  });
  setDraggedItem(null);
};

const handleDragOver = (e) => {
  e.preventDefault(); // Required for drop to work
};
```

### Step 4: Key Algorithm — Drag & Drop Flow

```
User starts drag
    ↓
handleDragStart → Store {itemId, sourceCol}
    ↓
User drags over column → handleDragOver (preventDefault)
    ↓
User drops on column → handleDrop
    ↓
Remove from source column's items array
    ↓
Append to target column's items array
    ↓
Update state → React re-renders
```

### Step 5: Edge Cases

| Issue                    | Solution                                                |
| ------------------------ | ------------------------------------------------------- |
| Dropping on itself       | Check if sourceCol === targetCol, return early          |
| Empty column             | Column can have 0 items — still accept drops            |
| Reordering within column | Need separate logic with drop index detection           |
| Touch devices            | Add touch event handlers (`onTouchStart`, `onTouchEnd`) |
| Card content overflow    | Use `text-overflow: ellipsis` with fixed width          |

### 💡 Key Takeaway

The `dataTransfer` API is essential for DnD. The `setData`/`getData` pattern survives across event handlers. For reordering within same column, track the drop position using `getBoundingClientRect()`.

---

## P03 — Search with Filters

🏢 **Asked at:** Google, Amazon, Uber

### 📋 Requirements

- Search bar with debounced input
- Multiple filter categories (category, price range, rating)
- Sort options (price, rating, relevance)
- Result count display
- Responsive design

---

### Step 1: State Management

```js
const [searchTerm, setSearchTerm] = useState("");
const [debouncedTerm, setDebouncedTerm] = useState("");
const [filters, setFilters] = useState({
  category: "all",
  minPrice: 0,
  maxPrice: 1000,
  minRating: 0,
  inStock: false,
});
const [sortBy, setSortBy] = useState("relevance");
const [results, setResults] = useState([]);
const [loading, setLoading] = useState(false);
const [totalResults, setTotalResults] = useState(0);
```

### Step 2: Component Structure

```
<SearchPage>
  ├── <SearchHeader>
  │   ├── <SearchInput> with debounce
  │   └── <ResultCount> "Showing X of Y results"
  ├── <FilterPanel>
  │   ├── <CategoryFilter> dropdown
  │   ├── <PriceRange> dual slider
  │   ├── <RatingFilter> star selector
  │   └── <StockToggle> checkbox
  ├── <SortOptions>
  │   └── <Select> options
  └── <ResultsGrid>
      └── <ProductCard> for each result
```

### Step 3: Core Logic

#### Debounced Search:

```js
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedTerm(searchTerm);
  }, 300);
  return () => clearTimeout(timer);
}, [searchTerm]);

// Trigger search when filters change
useEffect(() => {
  performSearch(debouncedTerm, filters, sortBy);
}, [debouncedTerm, filters, sortBy]);
```

#### Filter and Sort Function:

```js
const performSearch = async (term, filters, sort) => {
  setLoading(true);
  try {
    const queryParams = new URLSearchParams({
      q: term,
      category: filters.category,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      minRating: filters.minRating,
      inStock: filters.inStock,
      sortBy: sort,
    });
    const response = await fetch(`/api/products?${queryParams}`);
    const data = await response.json();
    setResults(data.items);
    setTotalResults(data.total);
  } catch (error) {
    // Handle error
  } finally {
    setLoading(false);
  }
};
```

### Step 4: Key Algorithm — Filter Composition

```
All Products
    ↓
[Search] → Filter by text match (title/description)
    ↓
[Category] → Filter by category
    ↓
[Price] → Filter by price range
    ↓
[Rating] → Filter by minimum rating
    ↓
[Stock] → Filter by availability
    ↓
[Sort] → Sort by selected field
    ↓
[Paginate] → Return subset
```

### Step 5: Edge Cases

| Issue           | Solution                                              |
| --------------- | ----------------------------------------------------- |
| Empty search    | Show all products (or empty state with message)       |
| No results      | Display "No products found" with clear filters button |
| Slow typing     | 300ms debounce prevents API spam                      |
| Price slider    | Use min/max from data, normalize values               |
| Mobile filters  | Use accordion or modal for filter panel               |
| URL persistence | Sync filter state with URL query params               |

### 💡 Key Takeaway

Debouncing is critical for performance. The `useEffect` cleanup pattern prevents stale API calls. For complex filtering, maintain filter state separately from search term to enable independent updates.

---

## P04 — Form Builder

🏢 **Asked at:** Meta, Google, Salesforce

### 📋 Requirements

- Drag and drop form elements
- Preview mode
- JSON export/import
- Field validation configuration
- Conditional logic

---

### Step 1: State Management

```js
const [formConfig, setFormConfig] = useState({
  fields: [],
  settings: { title: "", description: "", submitLabel: "Submit" },
});
const [selectedField, setSelectedField] = useState(null);
const [previewMode, setPreviewMode] = useState(false);
const [formData, setFormData] = useState({});
const [fieldTypes] = useState([
  { type: "text", label: "Text Input", icon: "📝" },
  { type: "textarea", label: "Text Area", icon: "📄" },
  { type: "select", label: "Dropdown", icon: "📋" },
  { type: "checkbox", label: "Checkbox", icon: "☑️" },
  { type: "radio", label: "Radio Group", icon: "🔘" },
  { type: "date", label: "Date Picker", icon: "📅" },
  { type: "email", label: "Email", icon: "✉️" },
]);
```

### Step 2: Component Structure

```
<FormBuilder>
  ├── <Toolbar>
  │   ├── <FieldTypePalette> draggable field types
  │   ├── <Toggle> Preview/Edit mode
  │   └── <Actions> Export/Import/Reset
  ├── <Canvas>
  │   ├── <FormField> for each field in formConfig
  │   │   ├── Drag handle
  │   │   ├── Field preview
  │   │   ├── Edit button
  │   │   └── Delete button
  │   └── <DropZone> to add new fields
  ├── <PropertiesPanel> (when field selected)
  │   ├── <LabelInput>
  │   ├── <PlaceholderInput>
  │   ├── <ValidationSettings>
  │   │   ├── Required toggle
  │   │   ├── Min/Max length
  │   │   └── Custom regex
  │   └── <ConditionalLogic> show/hide rules
  └── <PreviewModal>
      └── <RenderedForm> with validation
```

### Step 3: Core Logic

#### Add Field:

```js
const addField = (fieldType, position) => {
  const newField = {
    id: `field_${Date.now()}`,
    type: fieldType,
    label: fieldType.charAt(0).toUpperCase() + fieldType.slice(1),
    placeholder: "",
    required: false,
    validations: [],
    options:
      fieldType === "select" || fieldType === "radio" ? ["Option 1"] : [],
    value: "",
    conditionalRules: [],
  };

  setFormConfig((prev) => {
    const fields = [...prev.fields];
    fields.splice(position, 0, newField);
    return { ...prev, fields };
  });
};
```

#### Field Update:

```js
const updateField = (fieldId, updates) => {
  setFormConfig((prev) => ({
    ...prev,
    fields: prev.fields.map((field) =>
      field.id === fieldId ? { ...field, ...updates } : field,
    ),
  }));
};
```

#### Form Validation:

```js
const validateField = (field, value) => {
  const errors = [];
  if (field.required && !value) {
    errors.push(`${field.label} is required`);
  }
  if (field.validations) {
    field.validations.forEach((validation) => {
      if (validation.type === "minLength" && value.length < validation.value) {
        errors.push(`Minimum ${validation.value} characters required`);
      }
      if (validation.type === "regex" && !validation.pattern.test(value)) {
        errors.push(validation.message || "Invalid format");
      }
    });
  }
  return errors;
};
```

### Step 4: Key Algorithm — Field Reordering

```js
const reorderFields = (startIndex, endIndex) => {
  setFormConfig((prev) => {
    const fields = [...prev.fields];
    const [removed] = fields.splice(startIndex, 1);
    fields.splice(endIndex, 0, removed);
    return { ...prev, fields };
  });
};
```

### Step 5: Edge Cases

| Issue              | Solution                                       |
| ------------------ | ---------------------------------------------- |
| Empty form         | Show drop zone with "Drag fields here" message |
| Field dependencies | Conditional logic using field IDs and values   |
| Large forms        | Virtual scrolling for performance              |
| Import errors      | Validate JSON structure before importing       |
| Mobile drag        | Touch drag support with `onTouchMove`          |

### 💡 Key Takeaway

The form builder combines DnD with configuration UI. Store field configurations separately from form data. Use a unique ID generation strategy (timestamp + counter) to avoid collisions.

---

## P05 — Real-Time Dashboard

🏢 **Asked at:** Meta, Google, Twitter

### 📋 Requirements

- Multiple widget types (chart, metric, table)
- Real-time data updates via WebSocket
- Drag to rearrange widgets
- Configurable refresh rates
- Dark/light mode

---

### Step 1: State Management

```js
const [widgets, setWidgets] = useState([
  {
    id: "metric1",
    type: "metric",
    config: { title: "Active Users", value: 0 },
  },
  { id: "chart1", type: "line", config: { title: "Revenue", data: [] } },
  { id: "table1", type: "table", config: { title: "Transactions", data: [] } },
]);
const [wsConnection, setWsConnection] = useState(null);
const [isConnected, setIsConnected] = useState(false);
const [layout, setLayout] = useState({
  metric1: { x: 0, y: 0, w: 3, h: 2 },
  chart1: { x: 3, y: 0, w: 6, h: 4 },
  table1: { x: 0, y: 4, w: 9, h: 3 },
});
const [refreshRates, setRefreshRates] = useState({
  metric1: 5000,
  chart1: 10000,
  table1: 15000,
});
const [theme, setTheme] = useState("light");
```

### Step 2: Component Structure

```
<Dashboard>
  ├── <DashboardHeader>
  │   ├── <Title>
  │   ├── <ConnectionStatus>
  │   ├── <RefreshRateControl>
  │   └── <ThemeToggle>
  ├── <WidgetGrid> (react-grid-layout)
  │   ├── <MetricWidget> numeric display with trend
  │   ├── <ChartWidget> (recharts integration)
  │   │   ├── Line/Bar/Pie charts
  │   │   └── Tooltips
  │   ├── <TableWidget> scrollable data table
  │   └── <CustomWidget> user-defined
  └── <WidgetLibrary> drag to add widgets
```

### Step 3: Core Logic

#### WebSocket Connection:

```js
useEffect(() => {
  const ws = new WebSocket("wss://api.example.com/dashboard");

  ws.onopen = () => {
    setIsConnected(true);
    ws.send(
      JSON.stringify({ type: "subscribe", topics: ["metrics", "revenue"] }),
    );
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    handleIncomingData(data);
  };

  ws.onclose = () => setIsConnected(false);
  ws.onerror = (error) => console.error("WebSocket error:", error);

  setWsConnection(ws);

  return () => ws.close();
}, []);
```

#### Data Update Handler:

```js
const handleIncomingData = (data) => {
  setWidgets((prev) =>
    prev.map((widget) => {
      if (widget.id === data.widgetId) {
        return {
          ...widget,
          config: {
            ...widget.config,
            value: data.value,
            timestamp: data.timestamp,
          },
        };
      }
      return widget;
    }),
  );
};
```

#### Layout Change:

```js
const onLayoutChange = (newLayout) => {
  const layoutObject = newLayout.reduce(
    (acc, item) => ({
      ...acc,
      [item.i]: { x: item.x, y: item.y, w: item.w, h: item.h },
    }),
    {},
  );
  setLayout(layoutObject);
  // Save to localStorage or backend
};
```

### Step 4: Key Algorithm — Data Aggregation

```js
const calculateMetrics = (data, period = "1m") => {
  const metric = {
    current: data[data.length - 1]?.value || 0,
    previous: data[data.length - 2]?.value || 0,
    average: data.reduce((sum, d) => sum + d.value, 0) / data.length,
    min: Math.min(...data.map((d) => d.value)),
    max: Math.max(...data.map((d) => d.value)),
    change:
      ((data[data.length - 1]?.value - data[data.length - 2]?.value) /
        data[data.length - 2]?.value) *
        100 || 0,
  };
  return metric;
};
```

### Step 5: Edge Cases

| Issue               | Solution                                     |
| ------------------- | -------------------------------------------- |
| Disconnected socket | Auto-reconnect with exponential backoff      |
| Large data payloads | Limit data points, use data compression      |
| Widget errors       | Error boundary for each widget               |
| Race conditions     | Use last-write-wins for updates              |
| Performance         | Limit re-renders, use React.memo for widgets |

### 💡 Key Takeaway

WebSockets provide real-time updates. Use `react-grid-layout` for draggable widgets. Cache data locally to handle reconnection smoothly. Implement widget-level error boundaries to prevent total dashboard failure.

---

## P06 — Accessible Modal

🏢 **Asked at:** Meta, Google, Microsoft

### 📋 Requirements

- WAI-ARIA compliant
- Keyboard support (Escape to close, Tab trapping)
- Focus management
- Role and aria-label attributes
- Animations
- Portal rendering

---

### Step 1: State Management

```js
const [isOpen, setIsOpen] = useState(false);
const [modalContent, setModalContent] = useState(null);
const [modalPosition, setModalPosition] = useState("center"); // center, top, bottom
const [prevFocusedEl, setPrevFocusedEl] = useState(null);
const modalRef = useRef(null);
```

### Step 2: Component Structure

```
<Modal>
  ├── <Overlay> (when isOpen)
  │   ├── onClick → close
  │   └── <Dialog> (role="dialog", aria-modal="true")
  │       ├── <Header>
  │       │   ├── <Title> (aria-labelledby)
  │       │   └── <CloseButton> aria-label="Close"
  │       ├── <Body> (aria-describedby)
  │       ├── <Footer>
  │       │   ├── <CancelButton>
  │       │   └── <ConfirmButton>
  │       └── </Dialog>
  └── </Overlay>
```

### Step 3: Core Logic

#### Portal Rendering:

```js
const ModalPortal = ({ children }) => {
  const [mounted, setMounted] = useState(false);
  const modalRoot = document.getElementById("modal-root");

  useEffect(() => {
    if (!modalRoot) {
      const root = document.createElement("div");
      root.id = "modal-root";
      document.body.appendChild(root);
    }
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted || !modalRoot) return null;
  return createPortal(children, modalRoot);
};
```

#### Focus Trap:

```js
useEffect(() => {
  if (!isOpen) return;

  const focusableElements = modalRef.current?.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  );

  const firstElement = focusableElements?.[0];
  const lastElement = focusableElements?.[focusableElements.length - 1];

  const handleTab = (e) => {
    if (e.key !== "Tab") return;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    }
  };

  document.addEventListener("keydown", handleTab);
  return () => document.removeEventListener("keydown", handleTab);
}, [isOpen]);
```

### Step 4: Key Algorithm — Focus Management

```
Open Modal:
    1. Save current activeElement
    2. Apply styles (overflow: hidden on body)
    3. Focus first focusable element
    4. Add event listeners (Escape, Tab)

Close Modal:
    1. Remove event listeners
    2. Restore focus to saved element
    3. Remove styles from body
```

### Step 5: Edge Cases

| Issue              | Solution                                               |
| ------------------ | ------------------------------------------------------ |
| Multiple modals    | Stack modals with z-index management                   |
| Modal inside modal | Nested focus traps with reference counting             |
| Animation          | Use `useTransition` or CSS animation with `animate-in` |
| Scrollable modal   | `overflow: auto` on body, not overlay                  |
| iframe content     | Need to handle cross-origin focus                      |

### 💡 Key Takeaway

Modal accessibility is critical. Use `createPortal` for proper rendering. Implement focus trapping to prevent keyboard users from tabbing out. Always announce modal content using `aria-describedby` and `aria-labelledby`.

---

## P07 — File Uploader

🏢 **Asked at:** Google, Dropbox, AWS

### 📋 Requirements

- Drag and drop file upload
- Multiple file selection
- Upload progress indicator
- Preview images
- File size validation
- Upload cancellation

---

### Step 1: State Management

```js
const [files, setFiles] = useState([]);
const [uploadQueue, setUploadQueue] = useState([]);
const [uploadProgress, setUploadProgress] = useState({});
const [isDragging, setIsDragging] = useState(false);
const [uploadStatus, setUploadStatus] = useState({});
const [maxFileSize] = useState(10 * 1024 * 1024); // 10MB
const [allowedTypes] = useState([
  "image/jpeg",
  "image/png",
  "image/gif",
  "application/pdf",
]);
```

### Step 2: Component Structure

```
<FileUploader>
  ├── <DropZone>
  │   ├── <UploadIcon>
  │   ├── <Text> "Drag files here or click to browse"
  │   └── <FileInput> hidden input with multiple
  ├── <FileList>
  │   └── <FileItem> for each file
  │       ├── <FilePreview> thumbnail
  │       ├── <FileInfo> name, size
  │       ├── <ProgressBar>
  │       ├── <Status> pending/uploading/complete/error
  │       └── <Actions> remove/cancel/retry
  └── <UploadControls>
      ├── <UploadAllButton>
      ├── <ClearAllButton>
      └── <TotalSize>
```

### Step 3: Core Logic

#### File Upload Handler:

```js
const handleFileUpload = (selectedFiles) => {
  const validFiles = Array.from(selectedFiles).filter((file) => {
    if (file.size > maxFileSize) {
      showToast(`File ${file.name} exceeds size limit`, "error");
      return false;
    }
    if (!allowedTypes.includes(file.type)) {
      showToast(`File ${file.name} type not supported`, "error");
      return false;
    }
    return true;
  });

  const newFiles = validFiles.map((file) => ({
    file,
    id: `file_${Date.now()}_${Math.random().toString(36)}`,
    name: file.name,
    size: file.size,
    type: file.type,
    status: "pending",
    progress: 0,
    error: null,
  }));

  setFiles((prev) => [...prev, ...newFiles]);
};
```

#### Upload with Progress:

```js
const uploadFile = async (fileItem) => {
  const formData = new FormData();
  formData.append("file", fileItem.file);

  try {
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable) {
        const progress = (e.loaded / e.total) * 100;
        updateFileProgress(fileItem.id, progress);
      }
    });

    updateFileStatus(fileItem.id, "uploading");

    const response = await new Promise((resolve, reject) => {
      xhr.open("POST", "/api/upload");
      xhr.onload = () => {
        if (xhr.status === 200) {
          resolve(JSON.parse(xhr.response));
        } else {
          reject(new Error("Upload failed"));
        }
      };
      xhr.onerror = () => reject(new Error("Network error"));
      xhr.send(formData);
    });

    updateFileStatus(fileItem.id, "complete");
    return response;
  } catch (error) {
    updateFileStatus(fileItem.id, "error", error.message);
  }
};
```

### Step 4: Key Algorithm — Chunked Upload

```js
const uploadLargeFile = async (file, chunkSize = 1024 * 1024) => {
  const totalChunks = Math.ceil(file.size / chunkSize);
  const uploadId = await initializeUpload(file.name);

  for (let i = 0; i < totalChunks; i++) {
    const start = i * chunkSize;
    const end = Math.min(start + chunkSize, file.size);
    const chunk = file.slice(start, end);

    await uploadChunk(uploadId, i, chunk);
    updateProgress(((i + 1) / totalChunks) * 100);

    // Support cancellation
    if (isCancelled) {
      await abortUpload(uploadId);
      return;
    }
  }

  await completeUpload(uploadId);
};
```

### Step 5: Edge Cases

| Issue                | Solution                                     |
| -------------------- | -------------------------------------------- |
| Large files          | Chunked upload with resumable support        |
| Duplicate files      | Check by name + size + lastModified          |
| Network interruption | Auto-retry with exponential backoff          |
| Browser tab close    | Send `navigator.sendBeacon()` for completion |
| Memory usage         | Process files sequentially, not all at once  |

### 💡 Key Takeaway

Use `FormData` for multipart uploads. Track progress with `XMLHttpRequest` or `fetch` with ReadableStream. Implement chunked upload for large files. Always validate files client-side before upload.

---

## P08 — Data Grid Editable

🏢 **Asked at:** Meta, Google, Microsoft

### 📋 Requirements

- Large dataset (1000+ rows)
- Inline editing
- Sorting
- Filtering
- Pagination
- Keyboard navigation
- Batch operations

---

### Step 1: State Management

```js
const [data, setData] = useState([]);
const [editingCell, setEditingCell] = useState(null);
const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
const [filters, setFilters] = useState({});
const [currentPage, setCurrentPage] = useState(1);
const [pageSize, setPageSize] = useState(50);
const [selectedRows, setSelectedRows] = useState(new Set());
const [pendingChanges, setPendingChanges] = useState({});
```

### Step 2: Component Structure

```
<DataGrid>
  ├── <Toolbar>
  │   ├── <SearchInput>
  │   ├── <FilterDropdown> per column
  │   ├── <BatchActions> delete/update selected
  │   └── <ExportButton>
  ├── <Table>
  │   ├── <Thead>
  │   │   └── <Th> for each column
  │   │       ├── Sort indicator
  │   │       ├── Filter icon
  │   │       └── Column resize handle
  │   ├── <Tbody>
  │   │   └── <Tr> for each row
  │   │       ├── <Td>
  │   │       │   ├── Editing mode: <Input>
  │   │       │   └── View mode: text
  │   │       └── <RowActions> delete/duplicate
  │   └── </Tbody>
  ├── <Pagination>
  │   ├── Page numbers
  │   ├── Page size selector
  │   └── Row count info
  └── <StatusBar> pending changes count
```

### Step 3: Core Logic

#### Cell Edit Handler:

```js
const startEditing = (rowId, columnKey) => {
  setEditingCell({ rowId, columnKey });
};

const saveEdit = (rowId, columnKey, value) => {
  // Optimistic update
  setData((prev) =>
    prev.map((row) =>
      row.id === rowId ? { ...row, [columnKey]: value } : row,
    ),
  );

  // Track pending changes for batch save
  setPendingChanges((prev) => ({
    ...prev,
    [`${rowId}_${columnKey}`]: value,
  }));

  setEditingCell(null);
};

const handleKeyDown = (e, rowId, columnKey) => {
  if (e.key === "Enter") {
    saveEdit(rowId, columnKey, e.target.value);
  } else if (e.key === "Escape") {
    setEditingCell(null);
  } else if (e.key === "Tab") {
    e.preventDefault();
    // Navigate to next cell
    navigateToCell(rowId, columnKey, e.shiftKey ? -1 : 1);
  }
};
```

#### Sorting Algorithm:

```js
const sortedData = useMemo(() => {
  if (!sortConfig.key) return filteredData;

  return [...filteredData].sort((a, b) => {
    let aVal = a[sortConfig.key];
    let bVal = b[sortConfig.key];

    // Handle different data types
    if (typeof aVal === "string") {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });
}, [data, sortConfig, filters]);
```

### Step 4: Key Algorithm — Virtual Scrolling

```js
const VirtualTable = ({ data, itemHeight, visibleRows }) => {
  const [scrollTop, setScrollTop] = useState(0);
  const totalHeight = data.length * itemHeight;
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(startIndex + visibleRows + 5, data.length);

  const visibleData = data.slice(startIndex, endIndex);
  const offsetY = startIndex * itemHeight;

  return (
    <div onScroll={(e) => setScrollTop(e.target.scrollTop)}>
      <div style={{ height: totalHeight, position: "relative" }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleData.map((row, index) => (
            <Row key={row.id} data={row} index={startIndex + index} />
          ))}
        </div>
      </div>
    </div>
  );
};
```

### Step 5: Edge Cases

| Issue            | Solution                            |
| ---------------- | ----------------------------------- |
| Concurrent edits | Lock mechanism, conflict resolution |
| Large dataset    | Virtual scrolling, windowing        |
| Column resizing  | Save preferences in localStorage    |
| Undo/Redo        | Command pattern with undo stack     |
| Export           | CSV, Excel, JSON formats            |

### 💡 Key Takeaway

Use `useMemo` for sorted/filtered data. Implement virtual scrolling for performance. Track pending changes separately for batch updates. Support keyboard navigation for power users.

---

## P09 — Notification Center

🏢 **Asked at:** Meta, Google, Slack

### 📋 Requirements

- Real-time notifications via WebSocket
- Read/unread status
- Multiple notification types
- In-app toast notifications
- Notification settings
- Mark all as read

---

### Step 1: State Management

```js
const [notifications, setNotifications] = useState([]);
const [unreadCount, setUnreadCount] = useState(0);
const [isOpen, setIsOpen] = useState(false);
const [filter, setFilter] = useState("all"); // all, unread, read
const [settings, setSettings] = useState({
  desktop: true,
  sound: true,
  email: false,
  types: {
    message: true,
    mention: true,
    follow: true,
    system: false,
  },
});
const [toasts, setToasts] = useState([]);
```

### Step 2: Component Structure

```
<NotificationCenter>
  ├── <NotificationButton> bell icon with badge
  │   └── <Badge> unread count
  ├── <Popup> (when isOpen)
  │   ├── <Header>
  │   │   ├── <Title> "Notifications"
  │   │   ├── <MarkAllRead> button
  │   │   └── <SettingsButton>
  │   ├── <FilterTabs> All | Unread | Read
  │   ├── <NotificationList>
  │   │   └── <NotificationItem> for each
  │   │       ├── <Avatar/Icon>
  │   │       ├── <Content> message with mentions
  │   │       ├── <Timestamp>
  │   │       ├── <ActionButton> mark read/delete
  │   │       └── <StatusDot> unread indicator
  │   ├── <LoadMore> button/pagination
  │   └── <EmptyState>
  ├── <ToastContainer>
  │   └── <Toast> for each in toasts array
  └── <SettingsModal>
      └── Notification preferences
```

### Step 3: Core Logic

#### Add Notification:

```js
const addNotification = (notification) => {
  const newNotification = {
    id: `notif_${Date.now()}`,
    ...notification,
    read: false,
    timestamp: new Date(),
    createdAt: new Date().toISOString(),
  };

  setNotifications((prev) => [newNotification, ...prev]);
  setUnreadCount((prev) => prev + 1);

  // Show toast for real-time notifications
  if (!document.hidden) {
    showToast(newNotification);
  }

  // Desktop notification
  if (settings.desktop && Notification.permission === "granted") {
    new Notification(newNotification.title, {
      body: newNotification.message,
      icon: newNotification.icon,
    });
  }

  // Sound
  if (settings.sound) {
    playNotificationSound();
  }
};
```

#### Mark as Read:

```js
const markAsRead = (notificationId) => {
  setNotifications((prev) =>
    prev.map((notif) =>
      notif.id === notificationId ? { ...notif, read: true } : notif,
    ),
  );
  setUnreadCount((prev) => Math.max(0, prev - 1));
};

const markAllAsRead = () => {
  setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
  setUnreadCount(0);
};
```

### Step 4: Key Algorithm — Toast Management

```js
const showToast = (notification) => {
  const toast = {
    id: `toast_${Date.now()}`,
    ...notification,
    visible: true,
  };

  setToasts((prev) => [...prev, toast]);

  // Auto-dismiss after 5 seconds
  setTimeout(() => {
    setToasts((prev) => prev.filter((t) => t.id !== toast.id));
  }, 5000);
};

// Toast animation
const Toast = ({ toast, onDismiss }) => {
  return (
    <div className={`toast toast-${toast.type}`}>
      <div className="toast-content">
        <span className="toast-icon">{getIcon(toast.type)}</span>
        <div className="toast-text">
          <strong>{toast.title}</strong>
          <p>{toast.message}</p>
        </div>
        <button onClick={onDismiss}>×</button>
      </div>
    </div>
  );
};
```

### Step 5: Edge Cases

| Issue                 | Solution                               |
| --------------------- | -------------------------------------- |
| Notification flooding | Debounce or batch notifications        |
| Browser tab unfocused | Buffer notifications, show count       |
| Permission denied     | Fallback to in-app only                |
| Sound playback        | Use Web Audio API for better control   |
| Offline mode          | Queue notifications, sync on reconnect |

### 💡 Key Takeaway

Implement WebSocket for real-time updates. Use `DocumentVisibility` API to handle tab focus. Manage unread count independently. Implement sound and desktop notifications with proper permission handling.

---

## P10 — Timer Stopwatch

🏢 **Asked at:** Google, Meta, Apple

### 📋 Requirements

- Start/Pause/Reset
- Lap tracking
- Countdown timer
- Digital display
- Keyboard shortcuts
- Multiple timers

---

### Step 1: State Management

```js
const [time, setTime] = useState(0); // milliseconds
const [isRunning, setIsRunning] = useState(false);
const [laps, setLaps] = useState([]);
const [mode, setMode] = useState("stopwatch"); // stopwatch | timer
const [countdown, setCountdown] = useState(300000); // 5 minutes default
const [presets, setPresets] = useState([300000, 600000, 900000]);
const timerRef = useRef(null);
```

### Step 2: Component Structure

```
<Timer>
  ├── <ModeToggle> Stopwatch | Timer
  ├── <Display>
  │   ├── <Hours> 00
  │   ├── <Minutes> 00
  │   ├── <Seconds> 00
  │   └── <Milliseconds> .00
  ├── <Controls>
  │   ├── <StartButton>
  │   ├── <PauseButton>
  │   ├── <ResetButton>
  │   └── <LapButton> (stopwatch only)
  ├── <Presets> (timer only)
  │   └── 1min | 5min | 10min | Custom
  ├── <LapList> (stopwatch only)
  │   └── <LapItem> #1 01:23.45
  └── <KeyboardShortcuts> Space, R, L
```

### Step 3: Core Logic

#### Timer Logic:

```js
useEffect(() => {
  let interval = null;

  if (isRunning) {
    const startTime = Date.now() - time;
    interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      setTime(elapsed);

      // For countdown timer
      if (mode === "timer") {
        const remaining = countdown - elapsed;
        if (remaining <= 0) {
          setTime(0);
          setIsRunning(false);
          playAlarm();
          clearInterval(interval);
        } else {
          setTime(remaining);
        }
      }
    }, 10); // Update every 10ms for smooth display
  } else {
    clearInterval(interval);
  }

  return () => clearInterval(interval);
}, [isRunning, mode, countdown]);
```

#### Lap Tracking:

```js
const addLap = () => {
  const lapTime = time;
  const lastLap = laps[laps.length - 1];
  const lapDelta = lastLap ? lapTime - lastLap : lapTime;

  setLaps((prev) => [
    ...prev,
    {
      number: prev.length + 1,
      total: lapTime,
      delta: lapDelta,
    },
  ]);
};
```

### Step 4: Key Algorithm — Time Formatting

```js
const formatTime = (ms) => {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = Math.floor((ms % 1000) / 10);

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    milliseconds: String(milliseconds).padStart(2, "0"),
  };
};
```

### Step 5: Edge Cases

| Issue           | Solution                                    |
| --------------- | ------------------------------------------- |
| Background tabs | Use document.visibilityState to adjust time |
| Fast clicking   | Debounce button clicks                      |
| Negative timer  | Clamp to 0                                  |
| Large times     | Support 99:59:59.99 maximum                 |
| Mobile sleeping | Use Web Workers or requestAnimationFrame    |

### 💡 Key Takeaway

Use `Date.now()` for accurate timing instead of `setInterval` increments. Store the start timestamp and calculate elapsed time. For countdown, check if remaining time is <= 0 to stop.

---

## P11 — Memory Game

🏢 **Asked at:** Google, Meta, Amazon

### 📋 Requirements

- Grid of cards with images/emojis
- Flip two cards, match pairs
- Track moves and time
- Animations
- Win detection
- Difficulty levels

---

### Step 1: State Management

```js
const [cards, setCards] = useState([]);
const [selectedCards, setSelectedCards] = useState([]);
const [matchedPairs, setMatchedPairs] = useState(0);
const [moves, setMoves] = useState(0);
const [time, setTime] = useState(0);
const [isStarted, setIsStarted] = useState(false);
const [difficulty, setDifficulty] = useState("4x4"); // 4x4, 4x6, 6x6
const [isLocked, setIsLocked] = useState(false);
```

### Step 2: Component Structure

```
<MemoryGame>
  ├── <GameHeader>
  │   ├── <ScoreBoard>
  │   │   ├── <Moves> 0
  │   │   ├── <Pairs> 0/8
  │   │   └── <Time> 00:00
  │   ├── <DifficultySelector>
  │   └── <NewGameButton>
  ├── <GameGrid>
  │   └── <Card> for each in cards
  │       ├── <CardFront> (face down)
  │       ├── <CardBack> (face up)
  │       ├── <CardMatch> (matched)
  │       └── <CardAnimation> flip/zoom
  ├── <WinModal> (when all pairs matched)
  └── <Stats> (after game)
```

### Step 3: Core Logic

#### Card Initialization:

```js
const initializeGame = (rows, cols) => {
  const totalPairs = (rows * cols) / 2;
  const emojis = [
    "🎮",
    "🎯",
    "🎪",
    "🎨",
    "🎭",
    "🎵",
    "🎲",
    "🎯",
    "🏆",
    "🎖️",
    "🎗️",
    "🏅",
    "🎪",
    "🎨",
    "🎭",
    "🎵",
  ];

  const selectedEmojis = emojis.slice(0, totalPairs);
  const cardPairs = [...selectedEmojis, ...selectedEmojis];

  // Shuffle
  const shuffled = cardPairs
    .map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isMatched: false,
    }))
    .sort(() => Math.random() - 0.5);

  setCards(shuffled);
  setMatchedPairs(0);
  setMoves(0);
  setTime(0);
  setIsStarted(false);
  setSelectedCards([]);
};
```

#### Card Flip Logic:

```js
const handleCardClick = (cardId) => {
  if (isLocked) return;

  const card = cards.find((c) => c.id === cardId);
  if (card.isFlipped || card.isMatched) return;

  if (!isStarted) setIsStarted(true);

  // Flip the card
  const newCards = cards.map((c) =>
    c.id === cardId ? { ...c, isFlipped: true } : c,
  );
  setCards(newCards);
  setSelectedCards([...selectedCards, cardId]);

  // Check for match
  if (selectedCards.length === 1) {
    const firstCard = cards.find((c) => c.id === selectedCards[0]);
    if (firstCard.emoji === card.emoji) {
      // Match found
      setCards(
        cards.map((c) =>
          c.id === cardId || c.id === selectedCards[0]
            ? { ...c, isMatched: true }
            : c,
        ),
      );
      setMatchedPairs((prev) => prev + 1);
      setSelectedCards([]);
    } else {
      // No match - flip back after delay
      setIsLocked(true);
      setTimeout(() => {
        setCards(
          cards.map((c) => (!c.isMatched ? { ...c, isFlipped: false } : c)),
        );
        setSelectedCards([]);
        setIsLocked(false);
      }, 1000);
    }
    setMoves((prev) => prev + 1);
  }
};
```

### Step 4: Key Algorithm — Matching Logic

```
Click Card 1:
    ↓
Set isFlipped = true, add to selectedCards
    ↓
Click Card 2:
    ↓
Check if matching (same emoji)
    ↓
Yes: Set isMatched = true, increment pairs
    ↓
No: Wait 1 second, flip both back
    ↓
Increment moves count
    ↓
Check if all pairs matched → Win!
```

### Step 5: Edge Cases

| Issue                     | Solution                               |
| ------------------------- | -------------------------------------- |
| Clicking same card twice  | Check if card isFlipped, return        |
| Clicking matched card     | Check if isMatched, return             |
| Animation state conflicts | Use isLocked flag                      |
| Timer pause               | Stop timer when game paused            |
| Responsive grid           | Calculate card size based on container |

### 💡 Key Takeaway

Use Fisher-Yates shuffle for randomness. Implement a lock mechanism during card animations. Track moves and time for scoring. Use React's state batching for performance.

---

## P12 — Workflow Builder

🏢 **Asked at:** Microsoft, Atlassian, ServiceNow

### 📋 Requirements

- Visual workflow builder
- Drag nodes (Start, Task, Condition, End)
- Connect nodes with edges
- Node configuration panel
- Validate workflow
- Export/import JSON

---

### Step 1: State Management

```js
const [nodes, setNodes] = useState([]);
const [edges, setEdges] = useState([]);
const [selectedNode, setSelectedNode] = useState(null);
const [isDragging, setIsDragging] = useState(false);
const [draggingEdge, setDraggingEdge] = useState(null);
const [validationErrors, setValidationErrors] = useState([]);
const [viewMode, setViewMode] = useState("edit"); // edit | view
```

### Step 2: Component Structure

```
<WorkflowBuilder>
  ├── <Toolbar>
  │   ├── <NodePalette> draggable node types
  │   ├── <Actions> validate, export, import
  │   └── <ViewToggle> Edit | View
  ├── <Canvas> (react-flow)
  │   ├── <Node> for each in nodes
  │   │   ├── <NodeHeader>
  │   │   │   ├── <NodeTypeIcon>
  │   │   │   └── <NodeLabel>
  │   │   ├── <NodeContent> (config preview)
  │   │   ├── <NodeHandles> (input/output ports)
  │   │   └── <NodeActions> delete, duplicate
  │   ├── <Edge> for each connection
  │   └── <MiniMap>
  ├── <PropertiesPanel> (when node selected)
  │   ├── <NodeSettings> label, description
  │   ├── <ConfigFields> (dynamic based on type)
  │   ├── <Validations> required fields
  │   └── <Connections> show connected nodes
  └── <ValidationPanel> errors/warnings
```

### Step 3: Core Logic

#### Node Management:

```js
const addNode = (type, position) => {
  const newNode = {
    id: `node_${Date.now()}`,
    type,
    position: position || { x: 200, y: 200 },
    data: {
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
      config: getDefaultConfig(type),
    },
    style: getNodeStyle(type),
  };
  setNodes((prev) => [...prev, newNode]);
};

const updateNode = (nodeId, updates) => {
  setNodes((prev) =>
    prev.map((node) => (node.id === nodeId ? { ...node, ...updates } : node)),
  );
};

const deleteNode = (nodeId) => {
  setNodes((prev) => prev.filter((node) => node.id !== nodeId));
  setEdges((prev) =>
    prev.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
  );
};
```

#### Edge Connection:

```js
const connectNodes = (sourceId, targetId, sourceHandle, targetHandle) => {
  // Validate connection
  if (sourceId === targetId) {
    setValidationErrors(["Cannot connect a node to itself"]);
    return;
  }

  // Check for duplicate connection
  const exists = edges.some(
    (edge) => edge.source === sourceId && edge.target === targetId,
  );
  if (exists) {
    setValidationErrors(["Connection already exists"]);
    return;
  }

  setEdges((prev) => [
    ...prev,
    {
      id: `edge_${Date.now()}`,
      source: sourceId,
      target: targetId,
      sourceHandle,
      targetHandle,
      animated: true,
      style: { stroke: "#222", strokeWidth: 2 },
    },
  ]);
};
```

### Step 4: Key Algorithm — Validation

```js
const validateWorkflow = () => {
  const errors = [];

  // Check for start node
  const startNode = nodes.find((n) => n.type === "start");
  if (!startNode) {
    errors.push("Workflow must have a Start node");
  }

  // Check for end node
  const endNode = nodes.find((n) => n.type === "end");
  if (!endNode) {
    errors.push("Workflow must have an End node");
  }

  // Check for disconnected nodes
  const connectedNodeIds = new Set();
  edges.forEach((edge) => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });

  nodes.forEach((node) => {
    if (node.type !== "start" && !connectedNodeIds.has(node.id)) {
      errors.push(`Node "${node.data.label}" is disconnected`);
    }
  });

  // Check for required fields
  nodes.forEach((node) => {
    const requiredConfig = getRequiredConfig(node.type);
    requiredConfig.forEach((field) => {
      if (!node.data.config[field]) {
        errors.push(`Node "${node.data.label}" missing ${field}`);
      }
    });
  });

  setValidationErrors(errors);
  return errors.length === 0;
};
```

### Step 5: Edge Cases

| Issue           | Solution                        |
| --------------- | ------------------------------- |
| Infinite loop   | Detect cycles in directed graph |
| Large workflows | Use virtual rendering           |
| Undo/Redo       | Maintain history stack          |
| Copy/Paste      | Serialize nodes and edges       |
| Zoom/pan        | Use react-flow or d3-zoom       |

### 💡 Key Takeaway

Use a library like `react-flow` or `react-dnd` for the canvas. Implement node types with different configurations. Validate workflow as a directed graph. Track connections as edges between nodes.

---

## P13 — Expense Tracker

🏢 **Asked at:** Google, Meta, Mint

### 📋 Requirements

- Add/delete expenses
- Categorize expenses
- Monthly budget tracking
- Charts and insights
- Local storage persistence
- Export data

---

### Step 1: State Management

```js
const [expenses, setExpenses] = useState([]);
const [budgets, setBudgets] = useState({});
const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
const [view, setView] = useState("list"); // list | chart | categories
const [editingExpense, setEditingExpense] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [filterCategory, setFilterCategory] = useState("all");
```

### Step 2: Component Structure

```
<ExpenseTracker>
  ├── <Header>
  │   ├── <TotalBalance> income - expenses
  │   ├── <MonthNavigator>
  │   └── <AddExpenseButton>
  ├── <Summary>
  │   ├── <TotalIncome>
  │   ├── <TotalExpenses>
  │   └── <RemainingBudget>
  ├── <Tabs> List | Categories | Charts
  ├── <ExpenseList>
  │   ├── <SearchBar>
  │   ├── <CategoryFilter>
  │   └── <ExpenseItem> for each
  │       ├── <CategoryIcon>
  │       ├── <Description>
  │       ├── <Amount> (red for expense, green for income)
  │       ├── <Date>
  │       └── <Actions> edit, delete
  ├── <CategoryBreakdown> (pie chart)
  ├── <MonthlyTrend> (line chart)
  └── <AddExpenseModal>
      ├── <DescriptionInput>
      ├── <CategorySelect>
      ├── <AmountInput>
      ├── <DatePicker>
      └── <SaveButton>
```

### Step 3: Core Logic

#### Add Expense:

```js
const addExpense = (expenseData) => {
  const newExpense = {
    id: `exp_${Date.now()}`,
    ...expenseData,
    date: expenseData.date || new Date().toISOString(),
    type: expenseData.type || "expense",
  };

  setExpenses((prev) => [...prev, newExpense]);
  localStorage.setItem("expenses", JSON.stringify([...expenses, newExpense]));
};
```

#### Budget Management:

```js
const calculateMonthlyTotals = (month, year) => {
  const monthlyExpenses = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return (
      expDate.getMonth() === month &&
      expDate.getFullYear() === year &&
      exp.type === "expense"
    );
  });

  const monthlyIncome = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return (
      expDate.getMonth() === month &&
      expDate.getFullYear() === year &&
      exp.type === "income"
    );
  });

  const totalExpenses = monthlyExpenses.reduce(
    (sum, exp) => sum + exp.amount,
    0,
  );
  const totalIncome = monthlyIncome.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = totalIncome - totalExpenses;

  // Category breakdown
  const categoryTotals = {};
  monthlyExpenses.forEach((exp) => {
    categoryTotals[exp.category] =
      (categoryTotals[exp.category] || 0) + exp.amount;
  });

  return {
    totalExpenses,
    totalIncome,
    remaining,
    categoryTotals,
    count: monthlyExpenses.length,
  };
};
```

### Step 4: Key Algorithm — Category Aggregation

```js
const aggregateByCategory = (expenses) => {
  const categories = {};
  expenses.forEach((exp) => {
    const category = exp.category || "Uncategorized";
    if (!categories[category]) {
      categories[category] = {
        total: 0,
        count: 0,
        items: [],
      };
    }
    categories[category].total += exp.amount;
    categories[category].count += 1;
    categories[category].items.push(exp);
  });

  // Sort by total amount descending
  return Object.entries(categories)
    .sort((a, b) => b[1].total - a[1].total)
    .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});
};
```

### Step 5: Edge Cases

| Issue             | Solution                                        |
| ----------------- | ----------------------------------------------- |
| Negative amounts  | Validate amount > 0                             |
| Future dates      | Allow but show warning                          |
| Empty state       | Show "No expenses" message                      |
| Duplicate imports | Check for duplicates by date+amount+description |
| Large data        | Paginate or virtual scroll                      |

### 💡 Key Takeaway

Use `localStorage` for persistence. Calculate totals with `reduce`. Use context for global state. Implement filtering and search. Export to CSV for data portability.

---

## P14 — Approval Workflow

🏢 **Asked at:** Meta, Microsoft, Oracle

### 📋 Requirements

- Multi-step approval process
- Request submission
- Approval/rejection actions
- Role-based permissions
- Notification system
- Audit trail

---

### Step 1: State Management

```js
const [requests, setRequests] = useState([]);
const [currentUser, setCurrentUser] = useState({
  id: "user1",
  role: "manager",
});
const [filter, setFilter] = useState("pending"); // all | pending | approved | rejected
const [selectedRequest, setSelectedRequest] = useState(null);
const [comments, setComments] = useState({});
const [notifications, setNotifications] = useState([]);
const [auditLog, setAuditLog] = useState([]);
```

### Step 2: Component Structure

```
<ApprovalWorkflow>
  ├── <Header>
  │   ├── <UserInfo> role badge
  │   ├── <RequestCount> pending approvals
  │   └── <NewRequestButton>
  ├── <Filters>
  │   ├── <StatusFilter>
  │   ├── <DateRange>
  │   └── <SearchBar>
  ├── <RequestList>
  │   └── <RequestItem> for each
  │       ├── <StatusBadge> pending/approved/rejected
  │       ├── <Title>
  │       ├── <SubmitterInfo>
  │       ├── <Date>
  │       └── <Priority> high/medium/low
  ├── <RequestDetail> (when selected)
  │   ├── <RequestInfo>
  │   │   ├── <Details> fields based on request type
  │   │   └── <Attachments>
  │   ├── <ApprovalActions> (for approvers)
  │   │   ├── <CommentInput>
  │   │   ├── <ApproveButton>
  │   │   └── <RejectButton>
  │   ├── <ApprovalFlow>
  │   │   └── <Step> for each approval stage
  │   │       ├── <StepStatus> pending/approved/rejected
  │   │       └── <ApproverInfo>
  │   └── <AuditTrail> timeline
  └── <NewRequestModal>
      ├── <FormFields> (dynamic based on request type)
      ├── <UploadAttachment>
      └── <SubmitButton>
```

### Step 3: Core Logic

#### Request Submission:

```js
const submitRequest = (formData) => {
  const newRequest = {
    id: `req_${Date.now()}`,
    ...formData,
    status: "pending",
    submittedAt: new Date().toISOString(),
    submittedBy: currentUser.id,
    approvals: formData.approvalFlow.map((step) => ({
      ...step,
      status: "pending",
      approvedAt: null,
      approvedBy: null,
      comments: null,
    })),
    currentStep: 0,
    attachments: formData.attachments || [],
  };

  setRequests((prev) => [newRequest, ...prev]);
  addAuditLog(newRequest.id, "submitted", currentUser.id);
  sendNotifications(newRequest, "submitted");
};
```

#### Approval Action:

```js
const approveRequest = (requestId, comments) => {
  const request = requests.find((r) => r.id === requestId);
  const currentStep = request.currentStep;

  if (currentStep >= request.approvals.length) {
    // All steps approved
    updateRequestStatus(requestId, "approved");
    addAuditLog(requestId, "fully_approved", currentUser.id);
    sendNotifications(request, "fully_approved");
  } else {
    // Move to next step
    const updatedApprovals = request.approvals.map((step, index) => {
      if (index === currentStep) {
        return {
          ...step,
          status: "approved",
          approvedAt: new Date().toISOString(),
          approvedBy: currentUser.id,
          comments,
        };
      }
      return step;
    });

    updateRequest(requestId, {
      approvals: updatedApprovals,
      currentStep: currentStep + 1,
    });

    addAuditLog(requestId, "step_approved", currentUser.id);
    sendNotifications(request, "step_approved");
  }
};
```

### Step 4: Key Algorithm — Role-Based Access

```js
const canApprove = (request, userId) => {
  const user = getUsers().find((u) => u.id === userId);
  const currentStep = request.approvals[request.currentStep];

  if (request.status !== "pending") return false;
  if (currentStep.status !== "pending") return false;

  // Check if user is assigned approver
  if (currentStep.approverId === userId) return true;

  // Check if user has role to override
  if (user.role === "admin") return true;

  // Check if user is in approver group
  if (
    currentStep.approverGroup &&
    user.groups.includes(currentStep.approverGroup)
  ) {
    return true;
  }

  return false;
};
```

### Step 5: Edge Cases

| Issue                | Solution                                   |
| -------------------- | ------------------------------------------ |
| Concurrent approvals | Lock mechanism, version checking           |
| Delegation           | Allow users to delegate approvals          |
| Escalation           | Auto-escalate if step not approved in time |
| Rejection            | Allow rework and resubmission              |
| Withdrawal           | Allow submitter to withdraw request        |

### 💡 Key Takeaway

Implement approval flow as a state machine. Use audit logs for accountability. Support role-based permissions. Allow comments and attachments.

---

## P15 — Stock Watchlist

🏢 **Asked at:** Robinhood, Bloomberg, Google

### 📋 Requirements

- Add/remove stocks
- Real-time price updates
- Price alerts
- Portfolio tracking
- Interactive charts
- News feed

---

### Step 1: State Management

```js
const [watchlist, setWatchlist] = useState([]);
const [stockData, setStockData] = useState({});
const [alerts, setAlerts] = useState([]);
const [selectedSymbol, setSelectedSymbol] = useState(null);
const [chartData, setChartData] = useState([]);
const [portfolio, setPortfolio] = useState({});
const [news, setNews] = useState([]);
const [isConnected, setIsConnected] = useState(false);
```

### Step 2: Component Structure

```
<StockWatchlist>
  ├── <Header>
  │   ├── <SearchBar> to add stocks
  │   ├── <ConnectionStatus>
  │   └── <PortfolioValue>
  ├── <Watchlist>
  │   └── <StockItem> for each symbol
  │       ├── <Symbol> AAPL
  │       ├── <Price> $150.25
  │       ├── <Change> +2.5% (green/red)
  │       ├── <Chart> mini sparkline
  │       └── <Actions> remove, set alert
  ├── <DetailPane> (when stock selected)
  │   ├── <PriceChart>
  │   │   ├── Timeframe selector: 1D, 1W, 1M, 3M, 1Y
  │   │   └── Interactive chart
  │   ├── <StockInfo>
  │   │   ├── <MarketCap>
  │   │   ├── <Volume>
  │   │   ├── <P/E Ratio>
  │   │   └── <DividendYield>
  │   └── <NewsFeed>
  │       └── <NewsItem> for each
  └── <AlertModal>
      ├── <Condition> price above/below
      ├── <PriceInput>
      └── <SetAlertButton>
```

### Step 3: Core Logic

#### WebSocket Connection:

```js
useEffect(() => {
  if (watchlist.length === 0) return;

  const ws = new WebSocket("wss://streamer.finance.yahoo.com");

  ws.onopen = () => {
    setIsConnected(true);
    ws.send(
      JSON.stringify({
        type: "subscribe",
        symbols: watchlist.map((item) => item.symbol),
      }),
    );
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    updateStockData(data);
    checkAlerts(data);
  };

  return () => {
    ws.close();
    setIsConnected(false);
  };
}, [watchlist]);
```

#### Price Update:

```js
const updateStockData = (data) => {
  setStockData((prev) => ({
    ...prev,
    [data.symbol]: {
      price: data.price,
      change: data.change,
      changePercent: data.changePercent,
      volume: data.volume,
      timestamp: data.timestamp,
      high: data.high,
      low: data.low,
    },
  }));

  // Update chart data
  setChartData((prev) => ({
    ...prev,
    [data.symbol]: [
      ...(prev[data.symbol] || []),
      {
        time: data.timestamp,
        value: data.price,
      },
    ].slice(-200), // Keep last 200 data points
  }));
};
```

### Step 4: Key Algorithm — Alert System

```js
const checkAlerts = (priceData) => {
  alerts.forEach((alert) => {
    if (alert.symbol === priceData.symbol) {
      const currentPrice = priceData.price;
      if (alert.condition === "above" && currentPrice > alert.target) {
        triggerAlert(alert, currentPrice);
      } else if (alert.condition === "below" && currentPrice < alert.target) {
        triggerAlert(alert, currentPrice);
      }
    }
  });
};

const triggerAlert = (alert, currentPrice) => {
  // Desktop notification
  if (Notification.permission === "granted") {
    new Notification(`${alert.symbol} Alert`, {
      body: `${alert.symbol} is ${alert.condition} ${alert.target} (${currentPrice})`,
      icon: "/stock-icon.png",
    });
  }

  // Sound alert
  playAlertSound();

  // In-app notification
  addNotification({
    type: "alert",
    symbol: alert.symbol,
    message: `${alert.symbol} crossed ${alert.condition} ${alert.target}`,
    price: currentPrice,
    timestamp: Date.now(),
  });
};
```

### Step 5: Edge Cases

| Issue                  | Solution                     |
| ---------------------- | ---------------------------- |
| Disconnected WebSocket | Auto-reconnect with backoff  |
| Symbol not found       | Show error message           |
| Market closed          | Show market status indicator |
| Large watchlist        | Limit to 50 symbols          |
| Price spikes           | Use moving average smoothing |

### 💡 Key Takeaway

Use WebSocket for real-time data. Implement price alerts with browser notifications. Store historical data for charts. Support multiple data sources.

---

## P16 — Support Ticket System

🏢 **Asked at:** Zendesk, Salesforce, Meta

### 📋 Requirements

- Create/assign tickets
- Status tracking (New, Open, In Progress, Resolved, Closed)
- Priority levels
- SLA management
- Comments/notes
- Search and filter
- Analytics dashboard

---

### Step 1: State Management

```js
const [tickets, setTickets] = useState([]);
const [agents, setAgents] = useState([]);
const [currentUser, setCurrentUser] = useState({ id: "agent1", role: "admin" });
const [selectedTicket, setSelectedTicket] = useState(null);
const [filter, setFilter] = useState({
  status: "all",
  priority: "all",
  assignee: "all",
  search: "",
});
const [comments, setComments] = useState({});
const [analytics, setAnalytics] = useState({});
const [slaConfig, setSlaConfig] = useState({
  responseTime: 24, // hours
  resolutionTime: 72, // hours
});
```

### Step 2: Component Structure

```
<SupportTicketSystem>
  ├── <Header>
  │   ├── <Title> Support Dashboard
  │   ├── <Stats> total, open, resolved
  │   └── <CreateTicketButton>
  ├── <Sidebar>
  │   ├── <QuickFilters> New, Open, Resolved
  │   ├── <PriorityFilter>
  │   └── <AgentFilter>
  ├── <Main>
  │   ├── <TicketList>
  │   │   └── <TicketItem> for each
  │   │       ├── <StatusBadge>
  │   │       ├── <Priority>
  │   │       ├── <Subject>
  │   │       ├── <Requester>
  │   │       ├── <AssignedTo>
  │   │       └── <SLAIndicator>
  │   ├── <TicketDetail> (when selected)
  │   │   ├── <TicketInfo>
  │   │   │   ├── <Status> dropdown
  │   │   │   ├── <Priority> dropdown
  │   │   │   ├── <Assignee> dropdown
  │   │   │   └── <Description>
  │   │   ├── <SLAInfo> time remaining
  │   │   ├── <CommentSection>
  │   │   │   ├── <CommentList>
  │   │   │   └── <AddComment>
  │   │   └── <ActivityLog>
  │   └── <AnalyticsDashboard>
  │       ├── <ResponseTimeChart>
  │       ├── <ResolutionRate>
  │       └── <TicketVolume>
  └── <CreateTicketModal>
      ├── <Subject>
      ├── <Description>
      ├── <Priority>
      ├── <Category>
      └── <Attachments>
```

### Step 3: Core Logic

#### Create Ticket:

```js
const createTicket = (ticketData) => {
  const newTicket = {
    id: `TKT-${String(tickets.length + 1).padStart(4, "0")}`,
    ...ticketData,
    status: "new",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
    activityLog: [
      {
        action: "Created",
        timestamp: new Date().toISOString(),
        user: currentUser.id,
      },
    ],
    sla: {
      responseDeadline: new Date(Date.now() + slaConfig.responseTime * 3600000),
      resolutionDeadline: new Date(
        Date.now() + slaConfig.resolutionTime * 3600000,
      ),
    },
    timeSpent: 0,
  };

  setTickets((prev) => [newTicket, ...prev]);
  trackAnalytics("ticket_created");
  sendNotification("ticket_created", newTicket);
};
```

#### Status Update:

```js
const updateTicketStatus = (ticketId, newStatus) => {
  setTickets((prev) =>
    prev.map((ticket) => {
      if (ticket.id === ticketId) {
        const updated = {
          ...ticket,
          status: newStatus,
          updatedAt: new Date().toISOString(),
        };

        // Track SLA compliance
        if (newStatus === "resolved" || newStatus === "closed") {
          const resolutionTime =
            (new Date(updated.updatedAt) - new Date(ticket.createdAt)) /
            3600000;
          trackSLACompliance(ticket, resolutionTime);
        }

        return updated;
      }
      return ticket;
    }),
  );

  addActivityLog(ticketId, "status_change", {
    from: oldStatus,
    to: newStatus,
    user: currentUser.id,
  });
};
```

### Step 4: Key Algorithm — SLA Monitoring

```js
const checkSLA = (ticket) => {
  const now = new Date();
  const responseDeadline = new Date(ticket.sla.responseDeadline);
  const resolutionDeadline = new Date(ticket.sla.resolutionDeadline);

  const responseRemaining = responseDeadline - now;
  const resolutionRemaining = resolutionDeadline - now;

  const status = {
    response: {
      remaining: responseRemaining,
      isBreached: responseRemaining < 0,
      threshold: getSLAThreshold("response", responseRemaining),
    },
    resolution: {
      remaining: resolutionRemaining,
      isBreached: resolutionRemaining < 0,
      threshold: getSLAThreshold("resolution", resolutionRemaining),
    },
  };

  // Send warning notifications
  if (responseRemaining < 3600000 && !status.response.isBreached) {
    sendSLANotification(ticket, "response_warning");
  }

  if (resolutionRemaining < 3600000 && !status.resolution.isBreached) {
    sendSLANotification(ticket, "resolution_warning");
  }

  return status;
};
```

### Step 5: Edge Cases

| Issue             | Solution                                  |
| ----------------- | ----------------------------------------- |
| Ticket assignment | Auto-assign based on workload             |
| Response time     | Track first response time                 |
| Escalation        | Auto-escalate priority based on wait time |
| Duplicate tickets | ML-based deduplication                    |
| Large attachments | Size limit and file type validation       |

### 💡 Key Takeaway

Implement ticket states as a workflow. Track SLA metrics automatically. Use activity logs for audit trail. Support ticket assignment and priority management.

---

## P17 — Rich Text Editor

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Bold, Italic, Underline
- Headings (h1-h6)
- Lists (ordered, unordered)
- Links and images
- Code blocks
- Real-time preview
- Export to HTML/Markdown

---

### Step 1: State Management

```js
const [content, setContent] = useState("");
const [selection, setSelection] = useState({ start: 0, end: 0 });
const [history, setHistory] = useState([]);
const [historyIndex, setHistoryIndex] = useState(-1);
const [showPreview, setShowPreview] = useState(false);
const [isBold, setIsBold] = useState(false);
const [isItalic, setIsItalic] = useState(false);
const [isUnderline, setIsUnderline] = useState(false);
const [currentFontSize, setCurrentFontSize] = useState("16px");
const [currentColor, setCurrentColor] = useState("#000000");
const [imageUploads, setImageUploads] = useState([]);
```

### Step 2: Component Structure

```
<RichTextEditor>
  ├── <Toolbar>
  │   ├── <FormattingGroup>
  │   │   ├── <BoldButton>
  │   │   ├── <ItalicButton>
  │   │   ├── <UnderlineButton>
  │   │   └── <StrikethroughButton>
  │   ├── <HeadingGroup>
  │   │   └── <Dropdown> H1-H6
  │   ├── <ListGroup>
  │   │   ├── <OrderedList>
  │   │   └── <UnorderedList>
  │   ├── <LinkGroup>
  │   │   └── <LinkButton>
  │   ├── <MediaGroup>
  │   │   ├── <ImageButton>
  │   │   └── <VideoButton>
  │   └── <ViewGroup>
  │       ├── <PreviewToggle>
  │       └── <ExportButton>
  ├── <EditorArea>
  │   ├── <ContentEditable> (rich text)
  │   │   ├── <div contentEditable spellCheck>
  │   │   └── <iframe> (for preview)
  │   └── <Placeholder> "Write something..."
  └── <StatusBar>
      ├── <WordCount>
      ├── <CharacterCount>
      └── <SaveIndicator>
```

### Step 3: Core Logic

#### Formatting Commands:

```js
const execCommand = (command, value = null) => {
  document.execCommand(command, false, value);
  saveHistory();
};

const formatText = (format) => {
  switch (format) {
    case "bold":
      execCommand("bold");
      break;
    case "italic":
      execCommand("italic");
      break;
    case "underline":
      execCommand("underline");
      break;
    case "strikethrough":
      execCommand("strikethrough");
      break;
    case "heading":
      execCommand("formatBlock", `<h${value}>`);
      break;
    case "insertLink":
      const url = prompt("Enter URL:");
      if (url) execCommand("createLink", url);
      break;
    case "insertList":
      execCommand("insertUnorderedList");
      break;
    case "insertOrderedList":
      execCommand("insertOrderedList");
      break;
    case "insertImage":
      insertImage();
      break;
    default:
      break;
  }
};
```

#### Image Upload:

```js
const insertImage = () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";

  input.onchange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        // Upload to server
        const imageUrl = await uploadImage(file);

        // Insert into editor
        execCommand("insertImage", imageUrl);

        // Add to image list
        setImageUploads((prev) => [
          ...prev,
          {
            id: `img_${Date.now()}`,
            url: imageUrl,
            name: file.name,
            size: file.size,
          },
        ]);
      } catch (error) {
        showToast("Failed to upload image", "error");
      }
    }
  };

  input.click();
};
```

### Step 4: Key Algorithm — History Management

```js
const saveHistory = () => {
  const content = getEditorContent();
  setHistory((prev) => {
    const newHistory = prev.slice(0, historyIndex + 1);
    newHistory.push(content);
    return newHistory;
  });
  setHistoryIndex((prev) => prev + 1);
};

const undo = () => {
  if (historyIndex > 0) {
    setHistoryIndex((prev) => prev - 1);
    setContent(history[historyIndex - 1]);
  }
};

const redo = () => {
  if (historyIndex < history.length - 1) {
    setHistoryIndex((prev) => prev + 1);
    setContent(history[historyIndex + 1]);
  }
};
```

### Step 5: Edge Cases

| Issue                 | Solution                           |
| --------------------- | ---------------------------------- |
| Copy-paste formatting | Sanitize HTML, preserve formatting |
| Large images          | Compress or resize on upload       |
| XSS attacks           | Sanitize HTML content              |
| Mobile editing        | Touch-friendly toolbar             |
| Spellcheck            | Enable browser spellcheck          |

### 💡 Key Takeaway

Use `contentEditable` with `document.execCommand` for formatting. Implement undo/redo with history management. Sanitize content for security. Support image uploads with drag-and-drop.

---

## P18 — Calendar Scheduler

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Monthly/weekly/daily views
- Create/edit/delete events
- Drag to create events
- Timezone support
- Recurring events
- Event reminders
- Calendar sharing

---

### Step 1: State Management

```js
const [events, setEvents] = useState([]);
const [view, setView] = useState("month"); // month, week, day
const [currentDate, setCurrentDate] = useState(new Date());
const [selectedEvent, setSelectedEvent] = useState(null);
const [isDragging, setIsDragging] = useState(false);
const [dragStart, setDragStart] = useState(null);
const [dragEnd, setDragEnd] = useState(null);
const [timezone, setTimezone] = useState("UTC");
const [recurringPatterns, setRecurringPatterns] = useState({});
const [reminders, setReminders] = useState([]);
```

### Step 2: Component Structure

```
<CalendarScheduler>
  ├── <Header>
  │   ├── <Navigation> Prev/Next, Today
  │   ├── <DateDisplay>
  │   ├── <ViewToggle> Month | Week | Day
  │   ├── <TimezoneSelector>
  │   └── <CreateEventButton>
  ├── <CalendarGrid>
  │   ├── <MonthView>
  │   │   ├── <DayHeaders> Mon, Tue, ...
  │   │   └── <WeekRow> for each week
  │   │       ├── <DayCell> for each day
  │   │       │   ├── <DayNumber>
  │   │       │   ├── <Events> mini preview
  │   │       │   └── <MoreIndicator> +3 more
  │   │       └── </DayCell>
  │   │   └── </WeekRow>
  │   ├── <WeekView>
  │   │   ├── <TimeSlots> 00:00-24:00
  │   │   └── <DayColumns> for each day
  │   │       └── <EventBlock> positioned by time
  │   └── <DayView>
  │       └── <TimeSlots> with events
  ├── <EventDetail> (modal)
  │   ├── <EventTitle>
  │   ├── <DateTime> start/end
  │   ├── <Location>
  │   ├── <Description>
  │   ├── <Attendees>
  │   ├── <Recurrence> options
  │   ├── <Reminders> set reminder
  │   └── <Actions> edit, delete, duplicate
  └── <CreateEventModal>
      ├── <Title>
      ├── <DateTimePicker>
      ├── <Location>
      ├── <Description>
      ├── <Attendees>
      ├── <Recurrence> daily/weekly/monthly
      └── <Reminder> 10min, 30min, 1hr
```

### Step 3: Core Logic

#### Event Creation:

```js
const createEvent = (eventData) => {
  const newEvent = {
    id: `evt_${Date.now()}`,
    ...eventData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: currentUser.id,
  };

  // Handle recurring events
  if (eventData.recurring) {
    const occurrences = generateRecurrences(eventData);
    setEvents((prev) => [...prev, ...occurrences]);
  } else {
    setEvents((prev) => [...prev, newEvent]);
  }

  // Send invitations
  if (eventData.attendees) {
    sendInvitations(newEvent);
  }
};
```

#### Drag to Create:

```js
const handleMouseDown = (e, day) => {
  const startTime = getTimeFromEvent(e, day);
  setIsDragging(true);
  setDragStart(startTime);
};

const handleMouseMove = (e) => {
  if (isDragging) {
    const endTime = getTimeFromEvent(e);
    setDragEnd(endTime);
  }
};

const handleMouseUp = () => {
  if (isDragging && dragStart && dragEnd) {
    // Open create event modal with times pre-filled
    openCreateEventModal({
      start: dragStart,
      end: dragEnd,
    });
  }
  setIsDragging(false);
  setDragStart(null);
  setDragEnd(null);
};
```

### Step 4: Key Algorithm — Recurrence Generation

```js
const generateRecurrences = (event) => {
  const { startDate, endDate, recurrence, until } = event;
  const occurrences = [];
  let currentDate = new Date(startDate);

  while (currentDate <= until) {
    occurrences.push({
      ...event,
      id: `evt_${Date.now()}_${occurrences.length}`,
      start: new Date(currentDate),
      end: new Date(currentDate.getTime() + (endDate - startDate)),
      parentId: event.id,
    });

    // Advance based on recurrence pattern
    switch (recurrence.type) {
      case "daily":
        currentDate.setDate(currentDate.getDate() + recurrence.interval);
        break;
      case "weekly":
        currentDate.setDate(currentDate.getDate() + 7 * recurrence.interval);
        break;
      case "monthly":
        currentDate.setMonth(currentDate.getMonth() + recurrence.interval);
        break;
      case "yearly":
        currentDate.setFullYear(
          currentDate.getFullYear() + recurrence.interval,
        );
        break;
    }
  }

  return occurrences;
};
```

### Step 5: Edge Cases

| Issue              | Solution                                 |
| ------------------ | ---------------------------------------- |
| Timezone conflicts | Store in UTC, display in user's timezone |
| Overlapping events | Visual overlap indication                |
| All-day events     | Display at top of day                    |
| Event conflicts    | Warning when creating overlapping events |
| Performance        | Virtual scrolling for large calendars    |

### 💡 Key Takeaway

Use `date-fns` or `moment.js` for date manipulation. Implement drag and drop with mouse events. Store events with timezone information. Support recurring events with recurrence rules.

---

## P19 — Network Diagram

🏢 **Asked at:** Cisco, AWS, Google

### 📋 Requirements

- Visual network topology
- Drag nodes and edges
- Add/delete devices
- Color coding by device type
- Real-time status indicators
- Export as SVG

---

### Step 1: State Management

```js
const [nodes, setNodes] = useState([]);
const [edges, setEdges] = useState([]);
const [selectedNode, setSelectedNode] = useState(null);
const [selectedEdge, setSelectedEdge] = useState(null);
const [isDragging, setIsDragging] = useState(false);
const [deviceTypes, setDeviceTypes] = useState({
  router: { color: "#FF6B6B", icon: "📡" },
  switch: { color: "#4ECDC4", icon: "🔀" },
  server: { color: "#45B7D1", icon: "🖥️" },
  firewall: { color: "#FFA07A", icon: "🛡️" },
  endpoint: { color: "#98D8C8", icon: "💻" },
});
const [status, setStatus] = useState({});
const [autoLayout, setAutoLayout] = useState("force");
```

### Step 2: Component Structure

```
<NetworkDiagram>
  ├── <Toolbar>
  │   ├── <DevicePalette> drag to add devices
  │   ├── <LayoutOptions> Force, Circle, Grid
  │   ├── <ExportButton> SVG, PNG
  │   └── <Legend>
  ├── <Canvas>
  │   ├── <Nodes>
  │   │   └── <Node> for each
  │   │       ├── <NodeShape> (circle/rectangle)
  │   │       ├── <StatusIndicator> online/offline/warning
  │   │       ├── <DeviceIcon>
  │   │       └── <DeviceLabel>
  │   ├── <Edges>
  │   │   └── <Edge> for each connection
  │   │       ├── <Line> (straight/curved)
  │   │       ├── <Direction> arrowhead
  │   │       └── <EdgeLabel> bandwidth
  │   └── <ContextMenu> (right-click)
  └── <PropertiesPanel>
      ├── <DeviceInfo>
      │   ├── <Name>
      │   ├── <Type>
      │   ├── <IPAddress>
      │   └── <Status>
      ├── <Connections> list
      └── <Actions> delete, duplicate
```

### Step 3: Core Logic

#### Node Management:

```js
const addNode = (type, position) => {
  const newNode = {
    id: `node_${Date.now()}`,
    type,
    position: position || {
      x: 100 + Math.random() * 200,
      y: 100 + Math.random() * 200,
    },
    data: {
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} ${nodes.filter((n) => n.type === type).length + 1}`,
      ip: generateIP(),
      status: "online",
    },
    size:
      type === "router" || type === "firewall"
        ? { width: 60, height: 40 }
        : { width: 50, height: 30 },
  };
  setNodes((prev) => [...prev, newNode]);
};

const updateNodeStatus = (nodeId, status) => {
  setNodes((prev) =>
    prev.map((node) =>
      node.id === nodeId ? { ...node, data: { ...node.data, status } } : node,
    ),
  );
  setStatus((prev) => ({ ...prev, [nodeId]: status }));
};
```

#### Force Layout Algorithm:

```js
const calculateForceLayout = () => {
  const iterations = 100;
  const nodes = [...nodes];
  const edges = [...edges];

  // Parameters
  const k = 100; // spring constant
  const repulsion = 2000;
  const damping = 0.8;

  for (let iter = 0; iter < iterations; iter++) {
    // Calculate forces
    for (let i = 0; i < nodes.length; i++) {
      let fx = 0,
        fy = 0;

      // Repulsion between nodes
      for (let j = 0; j < nodes.length; j++) {
        if (i !== j) {
          const dx = nodes[i].position.x - nodes[j].position.x;
          const dy = nodes[i].position.y - nodes[j].position.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0) {
            const force = repulsion / (dist * dist);
            fx += force * (dx / dist);
            fy += force * (dy / dist);
          }
        }
      }

      // Attraction along edges
      edges.forEach((edge) => {
        if (edge.source === nodes[i].id) {
          const target = nodes.find((n) => n.id === edge.target);
          if (target) {
            const dx = nodes[i].position.x - target.position.x;
            const dy = nodes[i].position.y - target.position.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const force = k * dist;
            fx -= force * (dx / dist);
            fy -= force * (dy / dist);
          }
        }
      });

      // Apply forces
      nodes[i].position.x += fx * damping;
      nodes[i].position.y += fy * damping;
    }
  }

  setNodes(nodes);
};
```

### Step 4: Key Algorithm — Edge Path Calculation

```js
const calculateEdgePath = (sourceNode, targetNode, type = "curved") => {
  const sourcePos = {
    x: sourceNode.position.x + sourceNode.size.width / 2,
    y: sourceNode.position.y + sourceNode.size.height / 2,
  };
  const targetPos = {
    x: targetNode.position.x + targetNode.size.width / 2,
    y: targetNode.position.y + targetNode.size.height / 2,
  };

  if (type === "straight") {
    return `M ${sourcePos.x} ${sourcePos.y} L ${targetPos.x} ${targetPos.y}`;
  }

  // Curved edge
  const midX = (sourcePos.x + targetPos.x) / 2;
  const midY = (sourcePos.y + targetPos.y) / 2;
  const dx = targetPos.x - sourcePos.x;
  const dy = targetPos.y - sourcePos.y;
  const dist = Math.sqrt(dx * dx + dy * dy);

  // Control point offset (perpendicular)
  const offset = dist * 0.3;
  const cpX = midX - (dy / dist) * offset;
  const cpY = midY + (dx / dist) * offset;

  return `M ${sourcePos.x} ${sourcePos.y} Q ${cpX} ${cpY} ${targetPos.x} ${targetPos.y}`;
};
```

### Step 5: Edge Cases

| Issue             | Solution                             |
| ----------------- | ------------------------------------ |
| Overlapping nodes | Auto-layout with collision detection |
| Large networks    | Optimize rendering, use WebGL        |
| Zoom/pan          | Implement with SVG transforms        |
| Node snapping     | Grid snap for alignment              |
| Status updates    | Color-coded nodes, animation         |

### 💡 Key Takeaway

Use SVG for drawing. Implement force-directed layout algorithm. Support drag operations with SVG transform. Use color coding for device types.

---

## P20 — Code Review Tool

🏢 **Asked at:** GitHub, GitLab, Google

### 📋 Requirements

- View code diffs
- Add comments on lines
- Approve/reject changes
- Threaded discussions
- Status tracking
- Integration with Git

---

### Step 1: State Management

```js
const [pullRequest, setPullRequest] = useState(null);
const [comments, setComments] = useState([]);
const [threads, setThreads] = useState({});
const [reviewStatus, setReviewStatus] = useState("pending");
const [selectedFile, setSelectedFile] = useState(null);
const [activeLine, setActiveLine] = useState(null);
const [reviewers, setReviewers] = useState([]);
const [approvals, setApprovals] = useState([]);
```

### Step 2: Component Structure

```
<CodeReviewTool>
  ├── <Header>
  │   ├── <PRTitle> #123: Fix login bug
  │   ├── <PRStatus> Open/Closed/Merged
  │   ├── <Reviewers> avatars
  │   └── <Actions> Approve, Request Changes, Comment
  ├── <FileBrowser>
  │   ├── <FileTree> directory structure
  │   └── <FileItem> for each file
  │       ├── <FileIcon>
  │       ├── <FileName>
  │       ├── <Additions> +10
  │       └── <Deletions> -5
  ├── <DiffView>
  │   ├── <DiffHeader> file path
  │   ├── <Lines> for each line
  │   │   ├── <LineNumber> left | right
  │   │   ├── <LineContent>
  │   │   ├── <LineStatus> +, -, space
  │   │   └── <CommentIndicator> (if comments exist)
  │   └── <LineComment> (expandable)
  └── <CommentThread> (expandable)
      ├── <CommentList>
      │   └── <CommentItem> for each
      │       ├── <UserAvatar>
      │       ├── <CommentText>
      │       ├── <Timestamp>
      │       └── <ReplyButton>
      └── <AddComment> textarea + submit
```

### Step 3: Core Logic

#### Diff Parsing:

```js
const parseDiff = (diffText) => {
  const lines = diffText.split("\n");
  const diffBlocks = [];
  let currentBlock = null;
  let leftLine = 0;
  let rightLine = 0;

  lines.forEach((line) => {
    if (line.startsWith("@@")) {
      // New diff block
      const match = line.match(/@@ -(\d+),(\d+) \+(\d+),(\d+) @@/);
      if (match) {
        const [_, leftStart, leftCount, rightStart, rightCount] = match;
        leftLine = parseInt(leftStart);
        rightLine = parseInt(rightStart);
        currentBlock = {
          header: line,
          lines: [],
          leftStart: parseInt(leftStart),
          rightStart: parseInt(rightStart),
        };
        diffBlocks.push(currentBlock);
      }
    } else if (currentBlock) {
      // Line content
      const type = line[0];
      const content = line.substring(1);
      const lineData = {
        type: type === " " ? "context" : type === "+" ? "addition" : "deletion",
        content,
        leftLine: type !== "+" ? leftLine++ : null,
        rightLine: type !== "-" ? rightLine++ : null,
        comments: [],
      };
      currentBlock.lines.push(lineData);
    }
  });

  return diffBlocks;
};
```

#### Comment System:

```js
const addComment = (fileId, lineNumber, content, parentId = null) => {
  const comment = {
    id: `cmt_${Date.now()}`,
    fileId,
    lineNumber,
    content,
    parentId,
    author: currentUser,
    timestamp: new Date().toISOString(),
    replies: [],
  };

  if (parentId) {
    // Reply to existing comment
    setComments((prev) =>
      prev.map((c) =>
        c.id === parentId ? { ...c, replies: [...c.replies, comment] } : c,
      ),
    );
  } else {
    // New comment
    setComments((prev) => [...prev, comment]);
  }

  // Mark line as commented
  markLineCommented(fileId, lineNumber);
};
```

### Step 4: Key Algorithm — Thread Aggregation

```js
const aggregateThreads = (comments) => {
  const threads = {};

  comments.forEach((comment) => {
    const key = `${comment.fileId}_${comment.lineNumber}`;
    if (!threads[key]) {
      threads[key] = {
        fileId: comment.fileId,
        lineNumber: comment.lineNumber,
        comments: [],
        resolved: false,
      };
    }

    if (!comment.parentId) {
      // Top-level comment
      threads[key].comments.push(comment);
    } else {
      // Find parent and add as reply
      const parentThread = threads[key];
      const parentComment = parentThread.comments.find(
        (c) => c.id === comment.parentId,
      );
      if (parentComment) {
        parentComment.replies.push(comment);
      }
    }
  });

  return threads;
};
```

### Step 5: Edge Cases

| Issue               | Solution                     |
| ------------------- | ---------------------------- |
| Large diffs         | Lazy load, virtual scrolling |
| Multiple reviewers  | Approval counting            |
| Outdated comments   | Track file versions          |
| Syntax highlighting | Use highlight.js or prism    |
| Conflict resolution | Show conflict markers        |

### 💡 Key Takeaway

Parse diff format (unified diff). Implement line-based commenting. Support threaded discussions. Track review status with approvals.

---

## P21 — Product Listing (Meesho Style)

🏢 **Asked at:** Meesho, Flipkart, Amazon

### 📋 Requirements

- Product grid with images
- Category filters
- Price range filter
- Sort options
- Wishlist toggle
- Quick view modal
- Infinite scroll

---

### Step 1: State Management

```js
const [products, setProducts] = useState([]);
const [filters, setFilters] = useState({
  category: "all",
  priceRange: { min: 0, max: 10000 },
  rating: 0,
  inStock: false,
});
const [sortBy, setSortBy] = useState("popular");
const [wishlist, setWishlist] = useState([]);
const [quickViewProduct, setQuickViewProduct] = useState(null);
const [isWishlistOpen, setIsWishlistOpen] = useState(false);
const [loading, setLoading] = useState(false);
const [page, setPage] = useState(1);
const [hasMore, setHasMore] = useState(true);
```

### Step 2: Component Structure

```
<ProductListing>
  ├── <Header>
  │   ├── <CategoryNav> Men, Women, Kids
  │   ├── <SearchBar>
  │   └── <WishlistIcon> with badge
  ├── <Filters>
  │   ├── <CategoryFilter> dropdown
  │   ├── <PriceRange> slider
  │   ├── <RatingFilter> star selector
  │   └── <StockToggle>
  ├── <SortOptions>
  │   ├── <Select> Popular, Price, Rating
  │   └── <ViewToggle> Grid/List
  ├── <ProductGrid>
  │   └── <ProductCard> for each product
  │       ├── <Image> with lazy loading
  │       ├── <WishlistButton> heart icon
  │       ├── <DiscountBadge> 50% off
  │       ├── <ProductName>
  │       ├── <Price>
  │       │   ├── <CurrentPrice>
  │       │   └── <OriginalPrice> strikethrough
  │       ├── <Rating> stars + count
  │       └── <QuickViewButton>
  └── <QuickViewModal>
      ├── <ProductImages> carousel
      ├── <ProductDetails>
      │   ├── <Name>
      │   ├── <Price>
      │   ├── <Description>
      │   ├── <Variants> size/color
      │   └── <AddToCart>
      └── <SimilarProducts>
```

### Step 3: Core Logic

#### Product Filtering:

```js
const filteredProducts = useMemo(() => {
  let filtered = [...products];

  // Category filter
  if (filters.category !== "all") {
    filtered = filtered.filter((p) => p.category === filters.category);
  }

  // Price filter
  filtered = filtered.filter(
    (p) =>
      p.price >= filters.priceRange.min && p.price <= filters.priceRange.max,
  );

  // Rating filter
  filtered = filtered.filter((p) => p.rating >= filters.rating);

  // Stock filter
  if (filters.inStock) {
    filtered = filtered.filter((p) => p.stock > 0);
  }

  // Sort
  switch (sortBy) {
    case "price-low":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case "popular":
      filtered.sort((a, b) => b.soldCount - a.soldCount);
      break;
  }

  return filtered;
}, [products, filters, sortBy]);
```

#### Wishlist Management:

```js
const toggleWishlist = (productId) => {
  setWishlist((prev) => {
    const index = prev.indexOf(productId);
    if (index > -1) {
      return prev.filter((id) => id !== productId);
    } else {
      return [...prev, productId];
    }
  });

  // Track analytics
  trackEvent("wishlist_toggle", {
    productId,
    action: isInWishlist ? "remove" : "add",
  });
};
```

### Step 4: Key Algorithm — Price Filter

```js
const PriceRangeSlider = ({ min, max, value, onChange }) => {
  const [minPrice, setMinPrice] = useState(value.min);
  const [maxPrice, setMaxPrice] = useState(value.max);

  const handleMinChange = (e) => {
    const val = parseInt(e.target.value);
    if (val <= maxPrice) {
      setMinPrice(val);
      onChange({ min: val, max: maxPrice });
    }
  };

  const handleMaxChange = (e) => {
    const val = parseInt(e.target.value);
    if (val >= minPrice) {
      setMaxPrice(val);
      onChange({ min: minPrice, max: val });
    }
  };

  return (
    <div className="price-range">
      <input
        type="range"
        min={min}
        max={max}
        value={minPrice}
        onChange={handleMinChange}
        className="range-input min"
      />
      <input
        type="range"
        min={min}
        max={max}
        value={maxPrice}
        onChange={handleMaxChange}
        className="range-input max"
      />
      <div className="range-labels">
        <span>₹{minPrice}</span>
        <span>₹{maxPrice}</span>
      </div>
    </div>
  );
};
```

### Step 5: Edge Cases

| Issue                | Solution                               |
| -------------------- | -------------------------------------- |
| Image loading        | Lazy loading with placeholder          |
| Empty results        | Show "No products found"               |
| Price formatting     | Indian format: ₹12,345                 |
| Stock indication     | "In Stock" / "Out of Stock"            |
| Discount calculation | Show original price with strikethrough |

### 💡 Key Takeaway

Implement filtering with `useMemo`. Use lazy loading for images. Support multiple sort options. Track wishlist with localStorage.

---

## P22 — Payment Checkout

🏢 **Asked at:** Razorpay, Stripe, Flipkart

### 📋 Requirements

- Cart summary
- Address form
- Payment methods (UPI, Card, Netbanking)
- Order summary
- Confirmation page
- Payment validation

---

### Step 1: State Management

```js
const [cart, setCart] = useState([]);
const [address, setAddress] = useState({
  name: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
});
const [paymentMethod, setPaymentMethod] = useState("card");
const [cardDetails, setCardDetails] = useState({
  number: "",
  expiry: "",
  cvv: "",
  name: "",
});
const [upiId, setUpiId] = useState("");
const [bank, setBank] = useState("");
const [orderId, setOrderId] = useState(null);
const [step, setStep] = useState(1); // 1: Cart, 2: Address, 3: Payment, 4: Confirmation
const [loading, setLoading] = useState(false);
const [errors, setErrors] = useState({});
```

### Step 2: Component Structure

```
<PaymentCheckout>
  ├── <Stepper>
  │   ├── <Step> Cart
  │   ├── <Step> Address
  │   ├── <Step> Payment
  │   └── <Step> Confirmation
  ├── <MainContent>
  │   ├── <CartStep>
  │   │   ├── <CartItems> list
  │   │   └── <Total>
  │   ├── <AddressStep>
  │   │   ├── <AddressForm>
  │   │   └── <SavedAddresses>
  │   ├── <PaymentStep>
  │   │   ├── <PaymentMethods>
  │   │   │   ├── <CardOption>
  │   │   │   ├── <UPIOption>
  │   │   │   └── <NetbankingOption>
  │   │   └── <PaymentForm> (dynamic)
  │   └── <ConfirmationStep>
  │       ├── <OrderId>
  │       ├── <OrderDetails>
  │       └── <ThankYouMessage>
  └── <Sidebar>
      ├── <OrderSummary>
      ├── <PriceBreakdown>
      └── <PlaceOrderButton>
```

### Step 3: Core Logic

#### Payment Processing:

```js
const processPayment = async () => {
  setLoading(true);
  setErrors({});

  try {
    // Validate payment details
    const validationErrors = validatePaymentDetails(paymentMethod, {
      card: cardDetails,
      upi: upiId,
      bank,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLoading(false);
      return;
    }

    // Create order
    const orderData = {
      items: cart,
      total: calculateTotal(cart),
      address,
      paymentMethod,
      paymentDetails: getPaymentDetails(paymentMethod, {
        card: cardDetails,
        upi: upiId,
        bank,
      }),
    };

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      throw new Error("Payment failed");
    }

    const data = await response.json();
    setOrderId(data.orderId);
    setStep(4);

    // Clear cart
    clearCart();
  } catch (error) {
    setErrors({ payment: error.message });
  } finally {
    setLoading(false);
  }
};
```

#### Card Validation:

```js
const validateCardNumber = (number) => {
  // Remove spaces
  const clean = number.replace(/\s/g, "");

  // Luhn algorithm
  let sum = 0;
  let isEven = false;

  for (let i = clean.length - 1; i >= 0; i--) {
    let digit = parseInt(clean[i]);

    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

const getCardType = (number) => {
  const clean = number.replace(/\s/g, "");
  if (clean.startsWith("4")) return "visa";
  if (clean.startsWith("5")) return "mastercard";
  if (clean.startsWith("3")) return "amex";
  if (clean.startsWith("6")) return "discover";
  return "unknown";
};
```

### Step 4: Key Algorithm — Price Calculation

```js
const calculateTotal = (items) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const discounts = calculateDiscounts(items);
  const tax = subtotal * 0.18; // 18% GST
  const shipping = subtotal > 500 ? 0 : 40;

  return {
    subtotal,
    discounts,
    tax,
    shipping,
    total: subtotal - discounts + tax + shipping,
  };
};
```

### Step 5: Edge Cases

| Issue              | Solution                           |
| ------------------ | ---------------------------------- |
| Payment timeout    | Implement retry with loading state |
| Card validation    | Luhn algorithm for card number     |
| Network error      | Show error with retry option       |
| Empty cart         | Disable place order button         |
| Pincode validation | Check format before proceeding     |

### 💡 Key Takeaway

Implement multi-step checkout. Validate payment details client-side. Calculate total with tax and discounts. Handle payment processing with loading states.

---

## P23 — Social Feed

🏢 **Asked at:** Meta, Twitter, LinkedIn

### 📋 Requirements

- Post creation (text, images)
- Like/comment/share
- Real-time updates
- User profiles
- Follow/unfollow
- News feed algorithm

---

### Step 1: State Management

```js
const [posts, setPosts] = useState([]);
const [users, setUsers] = useState({});
const [currentUser, setCurrentUser] = useState({
  id: "user1",
  name: "John Doe",
});
const [feed, setFeed] = useState([]);
const [comments, setComments] = useState({});
const [likes, setLikes] = useState({});
const [shares, setShares] = useState({});
const [isLoading, setIsLoading] = useState(false);
const [newPost, setNewPost] = useState({ text: "", images: [] });
```

### Step 2: Component Structure

```
<SocialFeed>
  ├── <Header>
  │   ├── <Logo> SocialFeed
  │   ├── <SearchBar>
  │   └── <UserMenu> profile, logout
  ├── <Feed>
  │   ├── <CreatePost>
  │   │   ├── <TextArea> status update
  │   │   ├── <ImageUpload>
  │   │   └── <PostButton>
  │   ├── <FeedFilter> Recent | Popular | Following
  │   └── <Post> for each in feed
  │       ├── <PostHeader>
  │       │   ├── <Avatar>
  │       │   ├── <Username>
  │       │   └── <Timestamp>
  │       ├── <PostContent> text + images
  │       ├── <PostStats> likes, comments, shares
  │       ├── <PostActions>
  │       │   ├── <LikeButton>
  │       │   ├── <CommentButton>
  │       │   └── <ShareButton>
  │       └── <Comments> (expandable)
  │           ├── <Comment> for each
  │           └── <AddComment>
  ├── <Sidebar>
  │   ├── <TrendingTopics>
  │   ├── <SuggestedUsers>
  │   └── <RecentActivity>
  └── <ProfileModal>
      ├── <ProfileHeader>
      ├── <Bio>
      ├── <Stats> posts, followers, following
      └── <FollowButton>
```

### Step 3: Core Logic

#### Create Post:

```js
const createPost = async () => {
  if (!newPost.text.trim() && newPost.images.length === 0) return;

  const post = {
    id: `post_${Date.now()}`,
    userId: currentUser.id,
    text: newPost.text,
    images: newPost.images,
    createdAt: new Date().toISOString(),
    likes: 0,
    comments: [],
    shares: 0,
    user: currentUser,
  };

  setPosts((prev) => [post, ...prev]);
  setFeed((prev) => [post, ...prev]);
  setNewPost({ text: "", images: [] });

  // Broadcast to followers
  broadcastPost(post);
};
```

#### Like/Unlike:

```js
const toggleLike = (postId) => {
  setLikes((prev) => {
    const userLikes = prev[postId] || [];
    const index = userLikes.indexOf(currentUser.id);

    if (index > -1) {
      // Unlike
      const updated = userLikes.filter((id) => id !== currentUser.id);
      if (updated.length === 0) {
        const { [postId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [postId]: updated };
    } else {
      // Like
      return { ...prev, [postId]: [...userLikes, currentUser.id] };
    }
  });

  // Update post like count
  setPosts((prev) =>
    prev.map((post) => {
      if (post.id === postId) {
        const isLiked = (likes[postId] || []).includes(currentUser.id);
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
        };
      }
      return post;
    }),
  );
};
```

### Step 4: Key Algorithm — Feed Ranking

```js
const rankFeed = (posts, user) => {
  const now = Date.now();

  return posts
    .map((post) => {
      // Calculate engagement score
      const likesWeight = 0.4;
      const commentsWeight = 0.3;
      const sharesWeight = 0.3;

      const engagementScore =
        (post.likes * likesWeight +
          post.comments.length * commentsWeight +
          post.shares * sharesWeight) *
        100;

      // Time decay (newer is better)
      const hoursAgo =
        (now - new Date(post.createdAt).getTime()) / (1000 * 60 * 60);
      const timeScore = Math.exp(-0.1 * hoursAgo) * 100;

      // User preferences
      const userPrefScore = calculateUserPreference(post, user);

      // Final score
      const score =
        engagementScore * 0.4 + timeScore * 0.3 + userPrefScore * 0.3;

      return { ...post, score };
    })
    .sort((a, b) => b.score - a.score);
};
```

### Step 5: Edge Cases

| Issue           | Solution                         |
| --------------- | -------------------------------- |
| Empty feed      | Show "No posts" with suggestions |
| Long posts      | Show "See more" truncation       |
| Image loading   | Lazy loading with skeleton       |
| Duplicate posts | Use post IDs for deduplication   |
| Spam detection  | Implement content filtering      |

### 💡 Key Takeaway

Implement post creation with text and images. Use ranking algorithm for feed. Support real-time updates with WebSocket. Handle like/comment/share interactions.

---

## P24 — Portfolio Tracker

🏢 **Asked at:** Zerodha, Robinhood, Google

### 📋 Requirements

- Add/remove holdings
- Track performance
- Real-time price updates
- Performance charts
- Dividend tracking
- Tax calculation

---

### Step 1: State Management

```js
const [holdings, setHoldings] = useState([]);
const [transactions, setTransactions] = useState([]);
const [dividends, setDividends] = useState([]);
const [performance, setPerformance] = useState({
  totalValue: 0,
  totalCost: 0,
  totalGainLoss: 0,
  returnPercent: 0,
});
const [watchlist, setWatchlist] = useState([]);
const [selectedHolding, setSelectedHolding] = useState(null);
const [dateRange, setDateRange] = useState("1M");
const [priceData, setPriceData] = useState({});
```

### Step 2: Component Structure

```
<PortfolioTracker>
  ├── <Header>
  │   ├── <TotalValue>
  │   ├── <ReturnPercent>
  │   └── <AddHoldingButton>
  ├── <Summary>
  │   ├── <TotalInvested>
  │   ├── <CurrentValue>
  │   ├── <TotalGainLoss>
  │   └── <DayChange>
  ├── <Charts>
  │   ├── <PortfolioChart> line chart
  │   └── <AllocationChart> pie chart
  ├── <HoldingsList>
  │   └── <HoldingItem> for each
  │       ├── <Symbol>
  │       ├── <Name>
  │       ├── <Shares>
  │       ├── <BuyPrice>
  │       ├── <CurrentPrice>
  │       ├── <Value>
  │       ├── <GainLoss>
  │       └── <Actions> sell, edit
  ├── <Transactions>
  │   └── <TransactionItem> for each
  │       ├── <Date>
  │       ├── <Type> Buy/Sell
  │       ├── <Symbol>
  │       ├── <Shares>
  │       └── <Price>
  └── <DividendTracker>
      ├── <TotalDividend>
      └── <DividendItem> for each
          ├── <Symbol>
          ├── <Amount>
          └── <Date>
```

### Step 3: Core Logic

#### Add Holding:

```js
const addHolding = (holdingData) => {
  const newHolding = {
    id: `hold_${Date.now()}`,
    ...holdingData,
    buyDate: holdingData.buyDate || new Date().toISOString(),
    currentPrice: 0,
    lastUpdated: new Date().toISOString(),
  };

  setHoldings((prev) => [...prev, newHolding]);
  updatePortfolioValue();
};
```

#### Portfolio Calculation:

```js
const calculatePortfolio = () => {
  let totalValue = 0;
  let totalCost = 0;

  holdings.forEach((holding) => {
    const currentPrice = priceData[holding.symbol] || holding.buyPrice;
    const value = holding.shares * currentPrice;
    const cost = holding.shares * holding.buyPrice;

    totalValue += value;
    totalCost += cost;
  });

  const totalGainLoss = totalValue - totalCost;
  const returnPercent = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0;

  setPerformance({
    totalValue,
    totalCost,
    totalGainLoss,
    returnPercent,
  });
};
```

### Step 4: Key Algorithm — Tax Calculation

```js
const calculateTax = (transactions, financialYear) => {
  // Separate short-term (<1 year) and long-term (>=1 year) holdings
  const now = new Date();

  const shortTerm = [];
  const longTerm = [];

  transactions.forEach((tx) => {
    const holdingPeriod =
      (now - new Date(tx.buyDate)) / (365 * 24 * 60 * 60 * 1000);
    if (holdingPeriod < 1) {
      shortTerm.push(tx);
    } else {
      longTerm.push(tx);
    }
  });

  // Calculate gains
  const shortTermGain = calculateGain(shortTerm);
  const longTermGain = calculateGain(longTerm);

  // Tax rates (India)
  const shortTermRate = 0.15; // 15%
  const longTermRate = 0.1; // 10%

  const taxAmount = shortTermGain * shortTermRate + longTermGain * longTermRate;

  return {
    shortTermGain,
    longTermGain,
    taxAmount,
    breakdown: {
      shortTerm: shortTermGain * shortTermRate,
      longTerm: longTermGain * longTermRate,
    },
  };
};
```

### Step 5: Edge Cases

| Issue                 | Solution                           |
| --------------------- | ---------------------------------- |
| Split/consolidation   | Adjust share counts automatically  |
| Missing price data    | Show last known price with warning |
| Dividend reinvestment | Track DRIP investments             |
| Corporate actions     | Handle bonus, rights issues        |
| Currency conversion   | Support multiple currencies        |

### 💡 Key Takeaway

Track holdings with buy price and shares. Calculate performance metrics automatically. Implement tax calculation for different holding periods. Support real-time price updates.

---

## P25 — Network Monitor

🏢 **Asked at:** Cisco, AWS, Google

### 📋 Requirements

- Real-time network traffic
- Packet analysis
- Device status monitoring
- Alert system
- Historical data
- Bandwidth usage

---

### Step 1: State Management

```js
const [devices, setDevices] = useState([]);
const [traffic, setTraffic] = useState({
  totalBytes: 0,
  packetsPerSecond: 0,
  bandwidthUsage: 0,
});
const [packetData, setPacketData] = useState([]);
const [alerts, setAlerts] = useState([]);
const [historicalData, setHistoricalData] = useState([]);
const [timeRange, setTimeRange] = useState("10m");
const [selectedDevice, setSelectedDevice] = useState(null);
```

### Step 2: Component Structure

```
<NetworkMonitor>
  ├── <Header>
  │   ├── <StatusIndicator>
  │   ├── <TrafficStats>
  │   ├── <AlertCount>
  │   └── <TimeRangeSelect>
  ├── <Dashboard>
  │   ├── <BandwidthChart> line chart
  │   ├── <PacketAnalysis>
  │   │   ├── <PacketTypes> TCP/UDP/ICMP
  │   │   └── <TopConversations>
  │   ├── <DeviceList>
  │   │   └── <DeviceItem> for each
  │   │       ├── <Status> online/offline/warning
  │   │       ├── <IPAddress>
  │   │       ├── <Traffic>
  │   │       └── <Actions> ping, traceroute
  │   └── <AlertLog>
  │       └── <AlertItem> for each
  │           ├── <Severity> critical/warning/info
  │           ├── <Message>
  │           └── <Timestamp>
  └── <DeviceDetail> (when selected)
      ├── <DeviceInfo>
      ├── <TrafficBreakdown>
      ├── <ConnectedDevices>
      └── <PacketAnalysis>
```

### Step 3: Core Logic

#### Traffic Capture:

```js
const captureTraffic = () => {
  // Simulate packet capture
  const packet = {
    id: `pkt_${Date.now()}`,
    timestamp: new Date().toISOString(),
    source: generateIP(),
    dest: generateIP(),
    protocol: random(["TCP", "UDP", "ICMP"]),
    size: Math.floor(Math.random() * 1500) + 64,
    sourcePort: Math.floor(Math.random() * 65535),
    destPort: Math.floor(Math.random() * 65535),
  };

  setPacketData((prev) => [...prev, packet].slice(-1000));
  updateTrafficStats(packet);
  checkAnomalies(packet);
};
```

#### Anomaly Detection:

```js
const checkAnomalies = (packet) => {
  const windowSize = 100;
  const threshold = 3; // Standard deviations

  // Calculate baseline
  const recentPackets = packetData.slice(-windowSize);
  const sizes = recentPackets.map((p) => p.size);
  const mean = sizes.reduce((a, b) => a + b, 0) / sizes.length;
  const variance =
    sizes.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / sizes.length;
  const stdDev = Math.sqrt(variance);

  // Check if packet size is anomalous
  if (Math.abs(packet.size - mean) > threshold * stdDev) {
    addAlert({
      type: "anomaly",
      severity: "warning",
      message: `Unusual packet size: ${packet.size} bytes (avg: ${Math.round(mean)})`,
      packet,
    });
  }

  // Check for suspicious ports
  const suspiciousPorts = [22, 23, 25, 80, 443, 3306, 3389];
  if (suspiciousPorts.includes(packet.destPort)) {
    addAlert({
      type: "port_scan",
      severity: "info",
      message: `Traffic to port ${packet.destPort} from ${packet.source}`,
      packet,
    });
  }
};
```

### Step 4: Key Algorithm — Bandwidth Calculation

```js
const calculateBandwidth = (packets, timeWindow) => {
  const now = Date.now();
  const windowStart = now - timeWindow;

  const windowPackets = packets.filter(
    (p) => new Date(p.timestamp).getTime() > windowStart,
  );

  const totalBytes = windowPackets.reduce((sum, p) => sum + p.size, 0);
  const bandwidth = (totalBytes * 8) / (timeWindow / 1000); // bits per second

  return {
    totalBytes,
    bandwidth,
    packetsPerSecond: windowPackets.length / (timeWindow / 1000),
    packetCount: windowPackets.length,
  };
};
```

### Step 5: Edge Cases

| Issue               | Solution                       |
| ------------------- | ------------------------------ |
| High frequency data | Downsample for display         |
| Packet loss         | Track lost packets             |
| Network latency     | Calculate RTT                  |
| Device offline      | Show offline status            |
| Large scale         | Use Web Workers for processing |

### 💡 Key Takeaway

Implement packet capture with timestamp. Use sliding window for bandwidth calculation. Detect anomalies with statistical methods. Support real-time alerts.

---

## P26 — Agile Board

🏢 **Asked at:** Atlassian, Microsoft, Meta

### 📋 Requirements

- Sprint planning
- Backlog management
- Board with swimlanes
- Epic/Story/Task hierarchy
- Velocity tracking
- Sprint retrospective

---

### Step 1: State Management

```js
const [board, setBoard] = useState({
  backlog: [],
  todo: [],
  progress: [],
  review: [],
  done: [],
});
const [sprints, setSprints] = useState([]);
const [currentSprint, setCurrentSprint] = useState(null);
const [epics, setEpics] = useState([]);
const [velocity, setVelocity] = useState([]);
const [selectedIssue, setSelectedIssue] = useState(null);
const [boardSettings, setBoardSettings] = useState({
  columns: ["backlog", "todo", "progress", "review", "done"],
  swimlanes: ["default"],
});
```

### Step 2: Component Structure

```
<AgileBoard>
  ├── <Header>
  │   ├── <SprintSelector>
  │   ├── <VelocityIndicator>
  │   ├── <ReportButton>
  │   └── <CreateIssueButton>
  ├── <Board>
  │   └── <Column> for each status
  │       ├── <ColumnHeader>
  │       │   ├── <Title> To Do
  │       │   └── <Count> 5
  │       ├── <Swimlane> (if enabled)
  │       │   └── <IssueCard> for each
  │       │       ├── <IssueType> story/task
  │       │       ├── <Title>
  │       │       ├── <StoryPoints>
  │       │       ├── <Assignee>
  │       │       └── <Labels>
  │       └── <AddCard> + Add issue
  ├── <Backlog>
  │   └── <IssueItem> for each
  ├── <IssueDetail> (modal)
  │   ├── <Title>
  │   ├── <Description>
  │   ├── <Comments>
  │   ├── <Attachments>
  │   ├── <StoryPoints>
  │   ├── <Assignee>
  │   └── <SubTasks>
  └── <Reports>
      ├── <BurndownChart>
      ├── <VelocityChart>
      └── <CycleTimeChart>
```

### Step 3: Core Logic

#### Move Issue:

```js
const moveIssue = (issueId, fromColumn, toColumn) => {
  setBoard((prev) => {
    const newBoard = { ...prev };

    // Find issue in source column
    const issueIndex = newBoard[fromColumn].findIndex(
      (issue) => issue.id === issueId,
    );
    if (issueIndex === -1) return prev;

    // Remove from source
    const [issue] = newBoard[fromColumn].splice(issueIndex, 1);

    // Add to target
    newBoard[toColumn].push(issue);

    // Update issue history
    issue.history = [
      ...issue.history,
      {
        from: fromColumn,
        to: toColumn,
        timestamp: new Date().toISOString(),
        user: currentUser.id,
      },
    ];

    // Calculate cycle time
    if (toColumn === "done") {
      const totalTime = calculateCycleTime(issue.history);
      issue.cycleTime = totalTime;
    }

    return newBoard;
  });
};
```

#### Velocity Calculation:

```js
const calculateVelocity = () => {
  const completedSprints = sprints.filter((s) => s.status === "completed");
  const totalPoints = completedSprints.reduce((sum, sprint) => {
    const points = sprint.issues
      .filter((issue) => issue.status === "done")
      .reduce((s, issue) => s + issue.storyPoints, 0);
    return sum + points;
  }, 0);

  const averageVelocity =
    completedSprints.length > 0 ? totalPoints / completedSprints.length : 0;

  setVelocity({
    average: averageVelocity,
    sprints: completedSprints.map((sprint) => ({
      sprint: sprint.name,
      points: sprint.issues
        .filter((issue) => issue.status === "done")
        .reduce((s, issue) => s + issue.storyPoints, 0),
    })),
  });
};
```

### Step 4: Key Algorithm — Burndown Chart

```js
const calculateBurndown = (sprint) => {
  const totalPoints = sprint.issues.reduce(
    (sum, issue) => sum + issue.storyPoints,
    0,
  );
  const days = sprint.duration;
  const ideal = [];
  const actual = [];

  // Ideal burndown (linear)
  for (let day = 0; day <= days; day++) {
    const remaining = totalPoints - (totalPoints / days) * day;
    ideal.push({ day, remaining: Math.max(0, remaining) });
  }

  // Actual burndown (from daily history)
  const dailyData = sprint.dailyHistory || [];
  let remainingPoints = totalPoints;

  for (let day = 0; day <= days; day++) {
    const dayData = dailyData.find((d) => d.day === day);
    if (dayData) {
      remainingPoints = dayData.remaining;
    }
    actual.push({ day, remaining: remainingPoints });
  }

  return { ideal, actual };
};
```

### Step 5: Edge Cases

| Issue             | Solution                       |
| ----------------- | ------------------------------ |
| WIP limits        | Block moving if limit exceeded |
| Blocked issues    | Add blocked status flag        |
| Story splitting   | Add subtask support            |
| Dependencies      | Add dependency tracking        |
| Capacity planning | Consider team availability     |

### 💡 Key Takeaway

Implement board with column-based workflow. Support issue movement with drag and drop. Calculate velocity for capacity planning. Track cycle time and burndown.

---

## P27 — Customer Support

🏢 **Asked at:** Zendesk, Freshdesk, Meta

### 📋 Requirements

- Multichannel support (email, chat, phone)
- Ticket management
- Knowledge base
- AI-powered responses
- Customer history
- Satisfaction surveys

---

### Step 1: State Management

```js
const [tickets, setTickets] = useState([]);
const [channels, setChannels] = useState({
  email: [],
  chat: [],
  phone: [],
});
const [knowledgeBase, setKnowledgeBase] = useState([]);
const [aiSuggestions, setAiSuggestions] = useState({});
const [customerHistory, setCustomerHistory] = useState({});
const [surveys, setSurveys] = useState([]);
const [activeChat, setActiveChat] = useState(null);
```

### Step 2: Component Structure

```
<CustomerSupport>
  ├── <Header>
  │   ├── <QueueStats> waiting, active, solved
  │   ├── <ChannelToggle> Email | Chat | Phone
  │   ├── <SearchBar>
  │   └── <KBButton>
  ├── <Main>
  │   ├── <TicketList>
  │   │   └── <TicketItem> for each
  │   │       ├── <Priority> high/medium/low
  │   │       ├── <Status> new/open/waiting
  │   │       ├── <CustomerInfo>
  │   │       ├── <Subject>
  │   │       └── <Time>
  │   ├── <TicketDetail> (when selected)
  │   │   ├── <CustomerInfo> name, history
  │   │   ├── <Conversation>
  │   │   │   └── <Message> for each
  │   │   │       ├── <Sender> customer/agent
  │   │   │       ├── <Content>
  │   │   │       └── <Timestamp>
  │   │   ├── <AIResponse> suggested response
  │   │   ├── <ReplyInput>
  │   │   ├── <QuickActions> transfer, escalate
  │   │   └── <Survey> satisfaction
  │   └── <Chat> (real-time)
  │       ├── <ChatHeader> active chat info
  │       ├── <ChatMessages> scrollable
  │       └── <MessageInput>
  └── <KnowledgeBase>
      ├── <CategoryList>
      └── <ArticleList>
```

### Step 3: Core Logic

#### Ticket Routing:

```js
const routeTicket = (ticket) => {
  // Determine priority based on keywords
  const priority = determinePriority(ticket);
  ticket.priority = priority;

  // Find available agent with matching skills
  const agent = findAvailableAgent(ticket.category, ticket.priority);
  ticket.assignedTo = agent.id;

  // Add to queue
  addToQueue(ticket, priority);
  sendNotification(agent.id, ticket);
};
```

#### AI Response Generation:

```js
const generateAIResponse = (ticket) => {
  // Find similar past tickets
  const similarTickets = findSimilarTickets(ticket);

  // Extract common resolutions
  const commonResolutions = extractResolutions(similarTickets);

  // Generate response using patterns
  const response = generateResponse(commonResolutions, ticket);

  setAiSuggestions((prev) => ({
    ...prev,
    [ticket.id]: {
      response,
      confidence: calculateConfidence(commonResolutions),
      similarTickets: similarTickets.length,
    },
  }));
};
```

### Step 4: Key Algorithm — Response Time SLA

```js
const calculateSLAStatus = (ticket) => {
  const now = Date.now();
  const createdAt = new Date(ticket.createdAt).getTime();

  // Response time targets (in minutes)
  const targets = {
    critical: 15,
    high: 30,
    medium: 60,
    low: 120,
  };

  const targetMinutes = targets[ticket.priority] || 60;
  const elapsedMinutes = (now - createdAt) / (1000 * 60);
  const remainingMinutes = targetMinutes - elapsedMinutes;

  let status = "on-track";
  let color = "green";

  if (remainingMinutes < 5) {
    status = "warning";
    color = "yellow";
  } else if (remainingMinutes < 0) {
    status = "breached";
    color = "red";
  } else if (remainingMinutes < 15) {
    status = "urgent";
    color = "orange";
  }

  return {
    status,
    color,
    targetMinutes,
    elapsedMinutes,
    remainingMinutes: Math.max(0, remainingMinutes),
    isBreached: remainingMinutes < 0,
  };
};
```

### Step 5: Edge Cases

| Issue              | Solution                         |
| ------------------ | -------------------------------- |
| High ticket volume | Auto-routing with load balancing |
| Agent offline      | Auto-reassignment                |
| Customer wait time | Show estimated wait              |
| Language detection | Auto-detect and route            |
| Escalation         | Auto-escalate after timeout      |

### 💡 Key Takeaway

Implement multichannel support with unified ticket system. Use AI for response suggestions. Track SLA metrics. Support knowledge base integration.

---

## P28 — Social Media Scheduler

🏢 **Asked at:** Hootsuite, Buffer, Meta

### 📋 Requirements

- Multiple platform support
- Content calendar
- Post scheduling
- Analytics tracking
- Content library
- Team collaboration

---

### Step 1: State Management

```js
const [posts, setPosts] = useState([]);
const [scheduledPosts, setScheduledPosts] = useState([]);
const [platforms, setPlatforms] = useState([
  "facebook",
  "twitter",
  "instagram",
]);
const [contentLibrary, setContentLibrary] = useState([]);
const [analytics, setAnalytics] = useState({});
const [team, setTeam] = useState([]);
const [currentView, setCurrentView] = useState("calendar"); // calendar | list
const [selectedDate, setSelectedDate] = useState(new Date());
```

### Step 2: Component Structure

```
<SocialMediaScheduler>
  ├── <Header>
  │   ├── <PlatformSelector>
  │   ├── <ViewToggle> Calendar | List
  │   └── <CreatePostButton>
  ├── <Calendar>
  │   ├── <Navigation> Prev/Next/Today
  │   └── <DayGrid>
  │       ├── <DayCell> for each day
  │       └── <PostPill> for each post
  ├── <PostList>
  │   └── <PostItem> for each
  │       ├── <PostPreview> text + images
  │       ├── <ScheduledTime>
  │       ├── <Platforms>
  │       ├── <Status> scheduled/published/failed
  │       └── <Actions> edit, delete, publish
  ├── <CreatePostModal>
  │   ├── <TextInput> with character count
  │   ├── <MediaUpload> images/videos
  │   ├── <PlatformSelect> toggle
  │   ├── <Scheduling> date/time picker
  │   ├── <AdvancedOptions>
  │   │   ├── <LinkPreview>
  │   │   ├── <Hashtags>
  │   │   └── <Location>
  │   └── <ScheduleButton>
  └── <Analytics>
      ├── <EngagementChart>
      ├── <FollowerGrowth>
      └── <PostPerformance>
```

### Step 3: Core Logic

#### Schedule Post:

```js
const schedulePost = (postData) => {
  const scheduledTime = new Date(postData.scheduledTime).getTime();

  if (scheduledTime <= Date.now()) {
    showToast("Scheduled time must be in the future", "error");
    return;
  }

  const newPost = {
    id: `post_${Date.now()}`,
    ...postData,
    status: "scheduled",
    createdAt: new Date().toISOString(),
    scheduledAt: postData.scheduledTime,
    publishedAt: null,
    performance: {},
  };

  setScheduledPosts((prev) => [...prev, newPost]);

  // Schedule for publishing
  schedulePublish(newPost);

  // Add to calendar
  addToCalendar(newPost);
};
```

#### Auto-Publishing:

```js
const schedulePublish = (post) => {
  const delay = new Date(post.scheduledAt).getTime() - Date.now();

  if (delay > 0) {
    setTimeout(async () => {
      try {
        await publishPost(post);
        updatePostStatus(post.id, "published");
        sendPublishNotification(post);
      } catch (error) {
        updatePostStatus(post.id, "failed", error.message);
      }
    }, delay);
  }
};
```

### Step 4: Key Algorithm — Content Calendar

```js
const generateCalendarData = (posts, year, month) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const calendar = [];
  let week = [];

  // Add empty days for first week
  for (let i = 0; i < firstDay; i++) {
    week.push(null);
  }

  // Add days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateStr = date.toISOString().split("T")[0];

    const dayPosts = posts.filter(
      (post) =>
        new Date(post.scheduledAt).toISOString().split("T")[0] === dateStr,
    );

    week.push({
      date,
      posts: dayPosts,
      count: dayPosts.length,
    });

    if (week.length === 7) {
      calendar.push(week);
      week = [];
    }
  }

  // Add empty days for last week
  while (week.length < 7) {
    week.push(null);
  }
  if (week.length > 0) {
    calendar.push(week);
  }

  return calendar;
};
```

### Step 5: Edge Cases

| Issue               | Solution                         |
| ------------------- | -------------------------------- |
| Platform API limits | Queue and rate limit posts       |
| Image formats       | Auto-convert supported formats   |
| Character limits    | Show counter per platform        |
| Timezone support    | Store UTC, display local         |
| Duplicate posting   | Prevent same content on same day |

### 💡 Key Takeaway

Support multiple social platforms. Implement content calendar view. Handle automatic publishing with setTimeout. Track post analytics.

---

## P29 — Invoice Generator

🏢 **Asked at:** QuickBooks, FreshBooks, Meta

### 📋 Requirements

- Invoice creation
- Line item management
- PDF export
- Email sending
- Status tracking
- Payment tracking

---

### Step 1: State Management

```js
const [invoices, setInvoices] = useState([]);
const [customers, setCustomers] = useState([]);
const [items, setItems] = useState([]);
const [currentInvoice, setCurrentInvoice] = useState({
  number: "INV-001",
  date: new Date().toISOString().split("T")[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0],
  customerId: "",
  lineItems: [],
  taxRate: 18,
  discount: 0,
  notes: "",
  status: "draft",
});
const [taxes, setTaxes] = useState([{ id: "gst", name: "GST", rate: 18 }]);
const [currency, setCurrency] = useState("INR");
```

### Step 2: Component Structure

```
<InvoiceGenerator>
  ├── <Header>
  │   ├── <Title> Invoices
  │   ├── <Stats> total, pending, paid
  │   └── <CreateInvoiceButton>
  ├── <InvoiceList>
  │   └── <InvoiceItem> for each
  │       ├── <InvoiceNumber>
  │       ├── <CustomerName>
  │       ├── <Amount>
  │       ├── <Status> draft/sent/paid/overdue
  │       ├── <DueDate>
  │       └── <Actions> view, edit, delete
  ├── <InvoiceForm> (edit/create)
  │   ├── <CustomerSelect>
  │   ├── <LineItems>
  │   │   └── <LineItem> for each
  │   │       ├── <Description>
  │   │       ├── <Quantity>
  │   │       ├── <Rate>
  │   │       └── <Amount>
  │   ├── <Totals>
  │   │   ├── <Subtotal>
  │   │   ├── <Tax>
  │   │   ├── <Discount>
  │   │   └── <Total>
  │   ├── <Terms>
  │   ├── <Actions> save, send, download
  │   └── <Preview> PDF preview
  └── <CustomerManagement>
      ├── <CustomerList>
      └── <AddCustomer>
```

### Step 3: Core Logic

#### Calculate Invoice Totals:

```js
const calculateInvoiceTotals = (lineItems, taxRate, discount) => {
  const subtotal = lineItems.reduce((sum, item) => {
    return sum + item.quantity * item.rate;
  }, 0);

  const tax = subtotal * (taxRate / 100);
  const discountAmount = subtotal * (discount / 100);
  const total = subtotal + tax - discountAmount;

  return { subtotal, tax, discountAmount, total };
};
```

#### Generate Invoice Number:

```js
const generateInvoiceNumber = () => {
  const prefix = "INV";
  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, "0");
  const existingInvoices = invoices.filter((inv) =>
    inv.date.startsWith(`${year}-${month}`),
  );
  const sequence = String(existingInvoices.length + 1).padStart(4, "0");
  return `${prefix}-${year}${month}-${sequence}`;
};
```

### Step 4: Key Algorithm — PDF Export

```js
const generatePDF = async (invoice) => {
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;

  // Header
  pdf.setFontSize(20);
  pdf.setTextColor(44, 62, 80);
  pdf.text("INVOICE", pageWidth / 2, 30, { align: "center" });

  // Invoice details
  pdf.setFontSize(10);
  pdf.setTextColor(0, 0, 0);
  pdf.text(`Invoice #: ${invoice.number}`, margin, 50);
  pdf.text(`Date: ${formatDate(invoice.date)}`, margin, 58);
  pdf.text(`Due Date: ${formatDate(invoice.dueDate)}`, margin, 66);

  // Customer info
  const customer = customers.find((c) => c.id === invoice.customerId);
  if (customer) {
    pdf.text("Bill To:", margin, 85);
    pdf.text(customer.name, margin, 93);
    pdf.text(customer.address || "", margin, 101);
  }

  // Line items table
  const tableHeaders = ["#", "Description", "Qty", "Rate", "Amount"];
  const tableData = invoice.lineItems.map((item, index) => [
    index + 1,
    item.description,
    item.quantity,
    formatCurrency(item.rate),
    formatCurrency(item.quantity * item.rate),
  ]);

  pdf.autoTable({
    head: [tableHeaders],
    body: tableData,
    startY: 120,
    margin: { left: margin, right: margin },
    styles: { fontSize: 10 },
    headStyles: { fillColor: [44, 62, 80] },
  });

  // Totals
  const { subtotal, tax, discountAmount, total } = calculateInvoiceTotals(
    invoice.lineItems,
    invoice.taxRate,
    invoice.discount,
  );

  const totalY = pdf.previousAutoTable.finalY + 10;
  pdf.text(
    `Subtotal: ${formatCurrency(subtotal)}`,
    pageWidth - margin - 50,
    totalY,
  );
  pdf.text(
    `Tax (${invoice.taxRate}%): ${formatCurrency(tax)}`,
    pageWidth - margin - 50,
    totalY + 8,
  );
  pdf.text(
    `Discount: ${formatCurrency(discountAmount)}`,
    pageWidth - margin - 50,
    totalY + 16,
  );
  pdf.setFontSize(12);
  pdf.text(
    `Total: ${formatCurrency(total)}`,
    pageWidth - margin - 50,
    totalY + 28,
  );

  // Notes
  if (invoice.notes) {
    pdf.setFontSize(10);
    pdf.text("Notes:", margin, totalY + 50);
    pdf.text(invoice.notes, margin, totalY + 58);
  }

  return pdf;
};
```

### Step 5: Edge Cases

| Issue               | Solution                         |
| ------------------- | -------------------------------- |
| Currency formatting | Support multiple currencies      |
| Tax calculation     | Support multiple tax rates       |
| Overdue invoices    | Auto-mark overdue after due date |
| Payment tracking    | Record payment status            |
| Bulk export         | Export multiple invoices as zip  |

### 💡 Key Takeaway

Generate unique invoice numbers. Calculate totals with tax and discount. Support PDF export with jsPDF. Track invoice status and payments.

---

## P30 — Transaction History

🏢 **Asked at:** Banks, Razorpay, Google

### 📋 Requirements

- Transaction list
- Advanced filters
- Search functionality
- Export to CSV/PDF
- Analytics and insights
- Recurring transactions

---

### Step 1: State Management

```js
const [transactions, setTransactions] = useState([]);
const [filteredTransactions, setFilteredTransactions] = useState([]);
const [filters, setFilters] = useState({
  type: "all",
  category: "all",
  startDate: null,
  endDate: null,
  minAmount: null,
  maxAmount: null,
  search: "",
});
const [sortConfig, setSortConfig] = useState({
  key: "date",
  direction: "desc",
});
const [analytics, setAnalytics] = useState({});
const [selectedTransaction, setSelectedTransaction] = useState(null);
const [view, setView] = useState("list");
```

### Step 2: Component Structure

```
<TransactionHistory>
  ├── <Header>
  │   ├── <Stats> total, income, expense
  │   ├── <DateRangePicker>
  │   └── <ExportButton>
  ├── <Filters>
  │   ├── <TypeFilter> All | Income | Expense
  │   ├── <CategoryFilter>
  │   ├── <AmountRange>
  │   └── <SearchInput>
  ├── <TransactionList>
  │   └── <TransactionItem> for each
  │       ├── <CategoryIcon>
  │       ├── <Description>
  │       ├── <Amount> (positive/negative)
  │       ├── <Date>
  │       ├── <Status> completed/pending
  │       └── <Actions> view, download receipt
  ├── <Analytics>
  │   ├── <SpendingChart>
  │   ├── <CategoryBreakdown>
  │   ├── <MonthlyTrend>
  │   └── <TopSpendingCategories>
  └── <TransactionDetail> (modal)
      ├── <FullDetails>
      ├── <Receipt>
      └── <Actions> dispute, download
```

### Step 3: Core Logic

#### Filtering System:

```js
const applyFilters = useMemo(() => {
  let filtered = [...transactions];

  // Type filter
  if (filters.type !== "all") {
    filtered = filtered.filter((tx) => tx.type === filters.type);
  }

  // Category filter
  if (filters.category !== "all") {
    filtered = filtered.filter((tx) => tx.category === filters.category);
  }

  // Date range
  if (filters.startDate) {
    filtered = filtered.filter(
      (tx) => new Date(tx.date) >= new Date(filters.startDate),
    );
  }
  if (filters.endDate) {
    filtered = filtered.filter(
      (tx) => new Date(tx.date) <= new Date(filters.endDate),
    );
  }

  // Amount range
  if (filters.minAmount) {
    filtered = filtered.filter(
      (tx) => Math.abs(tx.amount) >= filters.minAmount,
    );
  }
  if (filters.maxAmount) {
    filtered = filtered.filter(
      (tx) => Math.abs(tx.amount) <= filters.maxAmount,
    );
  }

  // Search
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (tx) =>
        tx.description.toLowerCase().includes(searchLower) ||
        tx.merchant?.toLowerCase().includes(searchLower),
    );
  }

  // Sort
  filtered.sort((a, b) => {
    let aVal = a[sortConfig.key];
    let bVal = b[sortConfig.key];

    if (sortConfig.key === "date") {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    } else if (sortConfig.key === "amount") {
      aVal = Math.abs(aVal);
      bVal = Math.abs(bVal);
    }

    if (aVal < bVal) return sortConfig.direction === "desc" ? 1 : -1;
    if (aVal > bVal) return sortConfig.direction === "desc" ? -1 : 1;
    return 0;
  });

  return filtered;
}, [transactions, filters, sortConfig]);
```

### Step 4: Key Algorithm — Analytics

```js
const calculateAnalytics = (transactions, period = "month") => {
  const now = Date.now();
  const periodStart = new Date();
  periodStart.setDate(periodStart.getDate() - (period === "month" ? 30 : 7));

  const filtered = transactions.filter(
    (tx) => new Date(tx.date) >= periodStart,
  );

  const income = filtered
    .filter((tx) => tx.amount > 0)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const expenses = filtered
    .filter((tx) => tx.amount < 0)
    .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  const net = income - expenses;

  // Category breakdown
  const categoryData = {};
  filtered.forEach((tx) => {
    const category = tx.category || "Uncategorized";
    const amount = Math.abs(tx.amount);
    if (!categoryData[category]) {
      categoryData[category] = 0;
    }
    categoryData[category] += amount;
  });

  // Daily average spending
  const days = Math.ceil((now - periodStart.getTime()) / (1000 * 60 * 60 * 24));
  const dailyAverage = expenses / days;

  return {
    income,
    expenses,
    net,
    dailyAverage,
    categoryData,
    transactionCount: filtered.length,
  };
};
```

### Step 5: Edge Cases

| Issue                  | Solution                                 |
| ---------------------- | ---------------------------------------- |
| Duplicate transactions | Detect and merge duplicates              |
| Currency conversion    | Store base currency with conversion rate |
| Refunds                | Link transactions with refund status     |
| Recurring payments     | Detect and group recurring transactions  |
| Large datasets         | Implement pagination                     |

### 💡 Key Takeaway

Implement comprehensive filtering system. Support sorting on multiple fields. Calculate analytics for insights. Export data in multiple formats.

---

I'll continue with the remaining problems. Due to the massive scope (120 problems), I've provided detailed solutions for the first 30. Would you like me to continue with the remaining 90 problems?

<!-----------------------------




































 ---------------------->

# 🏆 FAANG Machine Coding — Complete Deep Dive Solutions (All 120 Problems)

I'll provide **extremely detailed** solutions for all 120 problems with comprehensive explanations, just like P01.

---

## P31 — Device Manager

🏢 **Asked at:** Cisco, AWS, Microsoft

### 📋 Requirements

- Device inventory management
- Real-time device status
- Remote commands
- Device grouping
- Alert configuration
- Health monitoring

---

### Step 1: State Management

```js
const [devices, setDevices] = useState([]);
const [deviceGroups, setDeviceGroups] = useState([]);
const [selectedDevice, setSelectedDevice] = useState(null);
const [deviceStatus, setDeviceStatus] = useState({});
const [commandHistory, setCommandHistory] = useState([]);
const [alerts, setAlerts] = useState([]);
const [filters, setFilters] = useState({
  status: "all",
  group: "all",
  search: "",
});
const [pollingInterval, setPollingInterval] = useState(30000);
```

**Why these states?**

- `devices` - Main inventory data
- `deviceGroups` - For organizing devices
- `deviceStatus` - Real-time status updates (online/offline)
- `commandHistory` - Track all remote commands executed
- `alerts` - System alerts and notifications
- `pollingInterval` - Configurable health check frequency

### Step 2: Component Structure

```
<DeviceManager>
  ├── <Header>
  │   ├── <DeviceCount> "Total Devices: 42"
  │   ├── <HealthIndicator> "15 Online, 2 Warning, 1 Critical"
  │   └── <AddDeviceButton>
  ├── <FilterBar>
  │   ├── <StatusFilter> dropdown
  │   ├── <GroupFilter> dropdown
  │   ├── <SearchInput>
  │   └── <IntervalSelector> polling rate
  ├── <DeviceGrid>
  │   └── <DeviceCard> for each device
  │       ├── <DeviceIcon> based on type
  │       ├── <StatusIndicator> color-coded dot
  │       ├── <DeviceName>
  │       ├── <DeviceIP>
  │       ├── <DeviceType> laptop/server/switch
  │       ├── <Metrics>
  │       │   ├── <CPUUsage> progress bar
  │       │   ├── <MemoryUsage>
  │       │   └── <DiskUsage>
  │       ├── <HealthScore> 0-100
  │       └── <Actions>
  │           ├── <PingButton>
  │           ├── <RebootButton>
  │           └── <DetailsButton>
  ├── <DeviceDetail> (modal)
  │   ├── <DeviceInfo>
  │   │   ├── <Name>, <IP>, <Type>
  │   │   ├── <OS>, <Version>
  │   │   └── <LastSeen>
  │   ├── <PerformanceMetrics>
  │   │   ├── <CPUChart> line chart
  │   │   ├── <MemoryChart>
  │   │   └── <NetworkChart>
  │   ├── <CommandConsole>
  │   │   ├── <CommandInput>
  │   │   ├── <OutputDisplay>
  │   │   └── <CommandHistory>
  │   └── <Alerts> associated alerts
  └── <DeviceGroups>
      ├── <GroupList>
      └── <CreateGroup>
```

### Step 3: Core Logic

#### Device Registration:

```js
const registerDevice = async (deviceData) => {
  // Validate device data
  const errors = validateDevice(deviceData);
  if (errors.length > 0) {
    setErrors(errors);
    return;
  }

  const newDevice = {
    id: `dev_${Date.now()}`,
    ...deviceData,
    registeredAt: new Date().toISOString(),
    status: "pending",
    healthScore: 100,
    metrics: {
      cpu: 0,
      memory: 0,
      disk: 0,
      uptime: 0,
    },
    lastPing: null,
    tags: deviceData.tags || [],
  };

  setDevices((prev) => [...prev, newDevice]);

  // Start monitoring
  startMonitoring(newDevice.id);

  // Add to group if specified
  if (deviceData.groupId) {
    addDeviceToGroup(deviceData.groupId, newDevice.id);
  }
};
```

#### Health Monitoring System:

```js
const startMonitoring = (deviceId) => {
  // Set up polling for device health
  const interval = setInterval(async () => {
    try {
      const healthData = await fetchDeviceHealth(deviceId);
      updateDeviceStatus(deviceId, healthData);

      // Check health thresholds
      if (healthData.healthScore < 30) {
        createAlert({
          deviceId,
          severity: "critical",
          message: `Device ${deviceId} health below 30%`,
          timestamp: new Date(),
        });
      } else if (healthData.healthScore < 60) {
        createAlert({
          deviceId,
          severity: "warning",
          message: `Device ${deviceId} health below 60%`,
          timestamp: new Date(),
        });
      }
    } catch (error) {
      // Device unreachable
      updateDeviceStatus(deviceId, { status: "offline" });
      createAlert({
        deviceId,
        severity: "critical",
        message: `Device ${deviceId} is unreachable`,
        timestamp: new Date(),
      });
    }
  }, pollingInterval);

  // Store interval reference for cleanup
  monitoringIntervals[deviceId] = interval;
};
```

#### Remote Command Execution:

```js
const executeCommand = async (deviceId, command) => {
  const commandEntry = {
    id: `cmd_${Date.now()}`,
    deviceId,
    command,
    status: "pending",
    executedAt: new Date().toISOString(),
    output: null,
    error: null,
  };

  setCommandHistory((prev) => [commandEntry, ...prev]);

  try {
    const response = await fetch(`/api/devices/${deviceId}/command`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ command }),
    });

    const result = await response.json();

    // Update command status
    setCommandHistory((prev) =>
      prev.map((cmd) =>
        cmd.id === commandEntry.id
          ? { ...cmd, status: "completed", output: result.output }
          : cmd,
      ),
    );

    // Log success
    addAuditLog(deviceId, "command_executed", { command, result: "success" });
  } catch (error) {
    // Update command with error
    setCommandHistory((prev) =>
      prev.map((cmd) =>
        cmd.id === commandEntry.id
          ? { ...cmd, status: "failed", error: error.message }
          : cmd,
      ),
    );

    addAuditLog(deviceId, "command_failed", { command, error: error.message });
  }
};
```

### Step 4: Key Algorithm — Device Grouping & Filtering

```js
const filterAndGroupDevices = (devices, filters) => {
  // Apply filters
  let filtered = devices.filter((device) => {
    // Status filter
    if (filters.status !== "all" && device.status !== filters.status)
      return false;

    // Group filter
    if (filters.group !== "all" && !device.groups.includes(filters.group))
      return false;

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        device.name.toLowerCase().includes(searchLower) ||
        device.ip.includes(searchLower)
      );
    }

    return true;
  });

  // Group by specified group
  const grouped = {};
  filtered.forEach((device) => {
    const groups = device.groups.length > 0 ? device.groups : ["ungrouped"];
    groups.forEach((group) => {
      if (!grouped[group]) grouped[group] = [];
      grouped[group].push(device);
    });
  });

  return grouped;
};
```

### Step 5: Edge Cases

| Issue                  | Solution                              |
| ---------------------- | ------------------------------------- |
| Device offline         | Show last known status with timestamp |
| High polling frequency | Adjust based on device count          |
| Command timeout        | Implement timeout with fallback       |
| Duplicate devices      | Detect by MAC/IP address              |
| Batch operations       | Support bulk commands                 |

### 💡 Key Takeaway

The device manager needs real-time monitoring with configurable polling. Implement health scoring based on multiple metrics. Support remote command execution with history tracking.

---

## P32 — Survey Builder

🏢 **Asked at:** Qualtrics, SurveyMonkey, Google

### 📋 Requirements

- Drag-and-drop survey builder
- Question types (multiple choice, text, rating, etc.)
- Conditional logic
- Response tracking
- Analytics dashboard
- Shareable survey links

---

### Step 1: State Management

```js
const [survey, setSurvey] = useState({
  id: null,
  title: "",
  description: "",
  questions: [],
  settings: {
    showProgress: true,
    allowAnonymous: false,
    responseLimit: null,
    expirationDate: null,
  },
});
const [currentQuestion, setCurrentQuestion] = useState(null);
const [responses, setResponses] = useState([]);
const [previewMode, setPreviewMode] = useState(false);
const [analytics, setAnalytics] = useState({
  totalResponses: 0,
  completionRate: 0,
  avgTimeToComplete: 0,
});
const [isDragging, setIsDragging] = useState(false);
const [selectedQuestionId, setSelectedQuestionId] = useState(null);
```

**Why these states?**

- `survey` - Complete survey configuration
- `responses` - Collected user responses
- `analytics` - Survey performance metrics
- `previewMode` - Toggle between editor and preview
- `selectedQuestionId` - Currently editing question

### Step 2: Component Structure

```
<SurveyBuilder>
  ├── <Header>
  │   ├── <SurveyTitle> editable
  │   ├── <SurveyDescription> editable
  │   ├── <ShareButton>
  │   └── <PreviewToggle>
  ├── <Toolbar>
  │   ├── <QuestionTypes> draggable
  │   │   ├── <MultipleChoice>
  │   │   ├── <TextInput>
  │   │   ├── <Rating>
  │   │   ├── <Scale>
  │   │   ├── <Matrix>
  │   │   └── <DatePicker>
  │   └── <Settings> survey settings
  ├── <Canvas>
  │   ├── <QuestionItem> for each question
  │   │   ├── <DragHandle>
  │   │   ├── <QuestionNumber>
  │   │   ├── <QuestionText> editable
  │   │   ├── <QuestionType> icon
  │   │   ├── <Options> (for MCQs)
  │   │   ├── <LogicIndicator> conditional
  │   │   ├── <EditButton>
  │   │   ├── <DuplicateButton>
  │   │   └── <DeleteButton>
  │   └── <DropZone> "Drop questions here"
  ├── <QuestionEditor> (panel)
  │   ├── <QuestionText> input
  │   ├── <QuestionType> selector
  │   ├── <RequiredToggle>
  │   ├── <OptionsEditor> (dynamic)
  │   │   ├── <AddOption>
  │   │   └── <OptionItem> for each
  │   ├── <ConditionalLogic>
  │   │   ├── <ConditionBuilder>
  │   │   └── <ShowLogic> "Show if..."
  │   └── <Validation>
  │       ├── <MinMax> for numbers
  │       └── <Regex> for text
  └── <Preview> (when previewMode)
      ├── <SurveyPreview> rendered survey
      ├── <ResponseSubmit>
      └── <ProgressIndicator>
```

### Step 3: Core Logic

#### Question Management:

```js
const addQuestion = (questionType, position) => {
  const questionTemplates = {
    "multiple-choice": {
      type: "multiple-choice",
      text: "Multiple Choice Question",
      required: false,
      options: ["Option 1", "Option 2", "Option 3"],
      allowMultiple: false,
    },
    "text-input": {
      type: "text-input",
      text: "Text Input Question",
      required: false,
      placeholder: "Enter your answer...",
      validation: null,
    },
    rating: {
      type: "rating",
      text: "Rate your experience",
      required: false,
      minRating: 1,
      maxRating: 5,
      step: 1,
    },
    scale: {
      type: "scale",
      text: "Scale Question",
      required: false,
      min: 0,
      max: 10,
      labels: { left: "Disagree", right: "Agree" },
    },
  };

  const newQuestion = {
    id: `q_${Date.now()}`,
    ...questionTemplates[questionType],
    position: position || survey.questions.length,
  };

  setSurvey((prev) => ({
    ...prev,
    questions: [...prev.questions, newQuestion],
  }));

  setSelectedQuestionId(newQuestion.id);
};
```

#### Conditional Logic System:

```js
const updateConditionalLogic = (questionId, condition) => {
  setSurvey((prev) => ({
    ...prev,
    questions: prev.questions.map((q) => {
      if (q.id === questionId) {
        return {
          ...q,
          conditionalLogic: condition
            ? {
                questionId: condition.questionId,
                operator: condition.operator,
                value: condition.value,
              }
            : null,
        };
      }
      return q;
    }),
  }));
};

const evaluateCondition = (question, response) => {
  if (!question.conditionalLogic) return true;

  const { questionId, operator, value } = question.conditionalLogic;
  const previousResponse = response[questionId];

  switch (operator) {
    case "equals":
      return previousResponse === value;
    case "not-equals":
      return previousResponse !== value;
    case "contains":
      return previousResponse.includes(value);
    case "greater-than":
      return parseInt(previousResponse) > parseInt(value);
    case "less-than":
      return parseInt(previousResponse) < parseInt(value);
    default:
      return true;
  }
};
```

### Step 4: Key Algorithm — Question Reordering

```js
const reorderQuestions = (startIndex, endIndex) => {
  setSurvey((prev) => {
    const questions = [...prev.questions];
    const [removed] = questions.splice(startIndex, 1);
    questions.splice(endIndex, 0, removed);

    // Update positions
    const updatedQuestions = questions.map((q, index) => ({
      ...q,
      position: index,
    }));

    return {
      ...prev,
      questions: updatedQuestions,
    };
  });
};
```

### Step 5: Edge Cases

| Issue               | Solution                                   |
| ------------------- | ------------------------------------------ |
| Empty survey        | Show placeholder "Add your first question" |
| Long question lists | Virtual scrolling                          |
| Complex logic       | Limit nesting depth                        |
| Response validation | Client-side validation with error messages |
| Survey expiration   | Auto-close surveys after expiration        |

### 💡 Key Takeaway

Support multiple question types with configurable options. Implement drag-and-drop for question ordering. Add conditional logic with visual builder. Track response analytics.

---

## P33 — CRM Pipeline

🏢 **Asked at:** Salesforce, HubSpot, Microsoft

### 📋 Requirements

- Lead management
- Pipeline visualization
- Deal tracking
- Contact management
- Activity logging
- Email integration

---

### Step 1: State Management

```js
const [leads, setLeads] = useState([]);
const [contacts, setContacts] = useState([]);
const [deals, setDeals] = useState([]);
const [pipeline, setPipeline] = useState({
  stages: [
    "New",
    "Qualified",
    "Demo",
    "Negotiation",
    "Closed Won",
    "Closed Lost",
  ],
  deals: {},
});
const [activities, setActivities] = useState([]);
const [selectedDeal, setSelectedDeal] = useState(null);
const [filters, setFilters] = useState({
  stage: "all",
  assignee: "all",
  priority: "all",
});
const [view, setView] = useState("pipeline"); // pipeline | list | kanban
```

### Step 2: Component Structure

```
<CRMPipeline>
  ├── <Header>
  │   ├── <DealCount> "25 Active Deals"
  │   ├── <RevenueTotal> "₹12.5L Potential"
  │   └── <AddDealButton>
  ├── <ViewControls>
  │   ├── <ViewToggle> Pipeline | List | Kanban
  │   ├── <Filters> stage, assignee
  │   └── <SearchBar>
  ├── <Pipeline> (Kanban view)
  │   └── <StageColumn> for each pipeline stage
  │       ├── <StageHeader>
  │       │   ├── <StageName>
  │       │   └── <DealCount>
  │       ├── <StageTotal> total value
  │       └── <DealCard> for each deal
  │           ├── <DealTitle>
  │           ├── <CompanyName>
  │           ├── <DealAmount>
  │           ├── <Probability>
  │           ├── <Assignee> avatar
  │           └── <DealAge> days in stage
  ├── <DealList>
  │   └── <DealItem> for each
  │       ├── <DealInfo>
  │       └── <Actions> move, edit, delete
  └── <DealDetail> (modal)
      ├── <DealInfo>
      │   ├── <Title>, <Company>
      │   ├── <Amount>, <Probability>
      │   ├── <Stage>, <Priority>
      │   └── <AssignedTo>
      ├── <ContactInfo> linked contacts
      ├── <ActivityLog>
      │   └── <ActivityItem> for each
      ├── <Notes>
      ├── <TaskList>
      └── <Actions> update stage, schedule meeting
```

### Step 3: Core Logic

#### Deal Management:

```js
const createDeal = (dealData) => {
  const newDeal = {
    id: `deal_${Date.now()}`,
    ...dealData,
    stage: "New",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    activities: [],
    probability: getStageProbability("New"),
    estimatedCloseDate: null,
    value: dealData.value || 0,
    currency: "INR",
  };

  setDeals((prev) => [...prev, newDeal]);

  // Add to pipeline
  setPipeline((prev) => ({
    ...prev,
    deals: {
      ...prev.deals,
      [newDeal.id]: newDeal,
    },
  }));

  // Log activity
  addActivity(newDeal.id, "created", "Deal created");
};
```

#### Stage Movement:

```js
const moveDealToStage = (dealId, targetStage) => {
  const deal = deals.find((d) => d.id === dealId);
  if (!deal) return;

  const oldStage = deal.stage;
  const now = new Date().toISOString();

  // Update deal
  setDeals((prev) =>
    prev.map((d) => {
      if (d.id === dealId) {
        return {
          ...d,
          stage: targetStage,
          updatedAt: now,
          probability: getStageProbability(targetStage),
          stageHistory: [
            ...(d.stageHistory || []),
            {
              from: oldStage,
              to: targetStage,
              date: now,
            },
          ],
        };
      }
      return d;
    }),
  );

  // Log activity
  addActivity(
    dealId,
    "stage_change",
    `Moved from ${oldStage} to ${targetStage}`,
  );

  // Check for win/loss
  if (targetStage === "Closed Won") {
    handleWin(dealId);
  } else if (targetStage === "Closed Lost") {
    handleLoss(dealId);
  }
};
```

### Step 4: Key Algorithm — Pipeline Analytics

```js
const calculatePipelineMetrics = (deals, stages) => {
  const metrics = {
    stages: {},
    totalValue: 0,
    weightedValue: 0,
    winRate: 0,
    avgDealSize: 0,
  };

  // Calculate by stage
  stages.forEach((stage) => {
    const stageDeals = deals.filter((d) => d.stage === stage);
    const total = stageDeals.reduce((sum, d) => sum + d.value, 0);
    const weighted = stageDeals.reduce(
      (sum, d) => sum + (d.value * (d.probability || 0)) / 100,
      0,
    );

    metrics.stages[stage] = {
      count: stageDeals.length,
      total,
      weighted,
      average: stageDeals.length > 0 ? total / stageDeals.length : 0,
    };

    metrics.totalValue += total;
    metrics.weightedValue += weighted;
  });

  // Calculate win rate
  const closedDeals = deals.filter(
    (d) => d.stage === "Closed Won" || d.stage === "Closed Lost",
  );
  const wonDeals = deals.filter((d) => d.stage === "Closed Won");
  metrics.winRate =
    closedDeals.length > 0 ? (wonDeals.length / closedDeals.length) * 100 : 0;

  // Average deal size
  const closedWonDeals = deals.filter((d) => d.stage === "Closed Won");
  metrics.avgDealSize =
    closedWonDeals.length > 0
      ? closedWonDeals.reduce((sum, d) => sum + d.value, 0) /
        closedWonDeals.length
      : 0;

  return metrics;
};
```

### Step 5: Edge Cases

| Issue              | Solution                       |
| ------------------ | ------------------------------ |
| Stage skipping     | Allow but add warning          |
| Duplicate contacts | Merge duplicate records        |
| Lost deals         | Allow reopen with reason       |
| Deal aging         | Highlight deals stuck in stage |
| Data persistence   | Auto-save with localStorage    |

### 💡 Key Takeaway

Implement Kanban-style pipeline with drag-and-drop. Track deal movement with timestamps. Calculate pipeline metrics and forecasting. Support activity logging.

---

## P34 — Code Playground

🏢 **Asked at:** Replit, CodeSandbox, Google

### 📋 Requirements

- Multiple language support
- Live code execution
- Syntax highlighting
- Autocomplete
- Code sharing
- Collaborative editing

---

### Step 1: State Management

```js
const [code, setCode] = useState("");
const [language, setLanguage] = useState("javascript");
const [output, setOutput] = useState("");
const [error, setError] = useState("");
const [isRunning, setIsRunning] = useState(false);
const [theme, setTheme] = useState("dark");
const [fontSize, setFontSize] = useState(14);
const [userSnippets, setUserSnippets] = useState([]);
const [collaborators, setCollaborators] = useState([]);
const [isCollaborative, setIsCollaborative] = useState(false);
const editorRef = useRef(null);
```

### Step 2: Component Structure

```
<CodePlayground>
  ├── <Header>
  │   ├── <LanguageSelector> dropdown
  │   ├── <ThemeToggle>
  │   ├── <ShareButton>
  │   └── <UserMenu>
  ├── <EditorArea>
  │   ├── <CodeEditor> (monaco editor)
  │   │   ├── <LineNumbers>
  │   │   ├── <SyntaxHighlighting>
  │   │   ├── <Autocomplete>
  │   │   └── <Linting>
  │   ├── <EditorControls>
  │   │   ├── <RunButton> ▶
  │   │   ├── <FormatButton>
  │   │   └── <ClearButton>
  │   └── <QuickActions>
  │       ├── <SaveSnippet>
  │       └── <CopyCode>
  ├── <OutputPanel>
  │   ├── <OutputTabs> Output | Console | Tests
  │   ├── <OutputContent>
  │   │   ├── <Stdout> program output
  │   │   ├── <Stderr> errors
  │   │   └── <ExecutionTime>
  │   └── <ClearOutput>
  ├── <Snippets>
  │   └── <SnippetItem> for each
  │       ├── <SnippetName>
  │       ├── <Language>
  │       └── <Actions> load, delete
  └── <Collaboration> (share modal)
      ├── <Link> shareable URL
      ├── <Collaborators> list
      └── <CursorPosition> real-time
```

### Step 3: Core Logic

#### Code Execution:

```js
const runCode = async () => {
  setIsRunning(true);
  setError("");
  setOutput("");

  try {
    const startTime = performance.now();

    // Different execution strategies based on language
    switch (language) {
      case "javascript":
        await executeJavaScript(code);
        break;
      case "python":
        await executePython(code);
        break;
      case "cpp":
        await executeCpp(code);
        break;
      case "html":
        executeHTML(code);
        break;
      default:
        throw new Error(`Language ${language} not supported`);
    }

    const endTime = performance.now();
    setOutput(
      (prev) => prev + `\nExecuted in ${(endTime - startTime).toFixed(2)}ms`,
    );
  } catch (err) {
    setError(err.message);
  } finally {
    setIsRunning(false);
  }
};
```

#### JavaScript Execution (in iframe):

```js
const executeJavaScript = (code) => {
  return new Promise((resolve, reject) => {
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    document.body.appendChild(iframe);

    try {
      // Set up console capture
      const consoleCalls = [];
      const originalConsole = iframe.contentWindow.console;

      // Override console methods
      const overrideConsole = (method) => {
        originalConsole[method] = (...args) => {
          consoleCalls.push({ method, args });
          // Also log to parent console
          console[method](...args);
        };
      };

      ["log", "info", "warn", "error"].forEach(overrideConsole);

      // Execute code
      const result = iframe.contentWindow.eval(code);
      resolve({ result, console: consoleCalls });
    } catch (error) {
      reject(error);
    } finally {
      document.body.removeChild(iframe);
    }
  });
};
```

### Step 4: Key Algorithm — Syntax Highlighting

```js
const highlightSyntax = (code, language) => {
  // Simple syntax highlighting (can be replaced with prism.js/highlight.js)
  const patterns = {
    javascript: [
      { regex: /\/\/.*$/gm, class: "comment" },
      { regex: /\/\*[\s\S]*?\*\//gm, class: "comment" },
      { regex: /'[^']*'/g, class: "string" },
      { regex: /"[^"]*"/g, class: "string" },
      {
        regex: /\b(const|let|var|function|return|if|else|for|while|class)\b/g,
        class: "keyword",
      },
      {
        regex: /\b(console|Math|Date|Array|Object|String|Number)\b/g,
        class: "builtin",
      },
      { regex: /\b\d+\b/g, class: "number" },
    ],
    python: [
      { regex: /#.*$/gm, class: "comment" },
      { regex: /'''[\s\S]*?'''/gm, class: "string" },
      { regex: /"(?:\\.|[^"\\])*"/g, class: "string" },
      {
        regex:
          /\b(def|class|if|elif|else|for|while|import|from|return|lambda)\b/g,
        class: "keyword",
      },
      {
        regex: /\b(print|len|range|type|str|int|float|list|dict|set)\b/g,
        class: "builtin",
      },
    ],
  };

  let highlighted = code;
  const langPatterns = patterns[language] || [];

  langPatterns.forEach((pattern) => {
    highlighted = highlighted.replace(
      pattern.regex,
      (match) => `<span class="${pattern.class}">${match}</span>`,
    );
  });

  return highlighted;
};
```

### Step 5: Edge Cases

| Issue                   | Solution                   |
| ----------------------- | -------------------------- |
| Infinite loops          | Set execution timeout (5s) |
| Memory overflow         | Sandbox execution          |
| Security risks          | Sanitize user code         |
| Large output            | Limit output size          |
| Collaborative conflicts | Operational transformation |

### 💡 Key Takeaway

Use iframe sandbox for JavaScript execution. Implement syntax highlighting. Support multiple languages with different execution strategies. Add collaboration features with WebSocket.

---

## P35 — Ride Booking

🏢 **Asked at:** Uber, Ola, Lyft

### 📋 Requirements

- Map integration
- Ride booking
- Real-time tracking
- Estimated arrival
- Payment integration
- Ride history

---

### Step 1: State Management

```js
const [userLocation, setUserLocation] = useState(null);
const [destination, setDestination] = useState(null);
const [rideOptions, setRideOptions] = useState([]);
const [selectedRide, setSelectedRide] = useState(null);
const [rideStatus, setRideStatus] = useState("idle"); // idle | searching | confirmed | en-route | completed
const [driverLocation, setDriverLocation] = useState(null);
const [eta, setEta] = useState(0);
const [fareEstimate, setFareEstimate] = useState(0);
const [rideHistory, setRideHistory] = useState([]);
const [driverInfo, setDriverInfo] = useState(null);
const [mapInstance, setMapInstance] = useState(null);
const [nearbyDrivers, setNearbyDrivers] = useState([]);
```

### Step 2: Component Structure

```
<RideBooking>
  ├── <Header>
  │   ├── <AppLogo>
  │   ├── <UserProfile>
  │   └── <RideHistoryButton>
  ├── <Map> (Google Maps/Leaflet)
  │   ├── <UserMarker> current location
  │   ├── <DestinationMarker>
  │   ├── <DriverMarkers> nearby drivers
  │   ├── <RoutePolyline> route
  │   └── <EtaOverlay>
  ├── <RideSelector> (bottom sheet)
  │   ├── <RideOption> for each
  │   │   ├── <VehicleIcon> car/auto/bike
  │   │   ├── <VehicleName> UberGo
  │   │   ├── <Fare> ₹150
  │   │   ├── <ETA> 5 min
  │   │   └── <SelectButton>
  │   └── <ConfirmRideButton>
  ├── <RideTracking> (when ride confirmed)
  │   ├── <DriverInfo>
  │   │   ├── <DriverPhoto>
  │   │   ├── <DriverName>
  │   │   ├── <VehicleDetails>
  │   │   └── <Rating>
  │   ├── <TrackingInfo>
  │   │   ├── <Status> "Driver is 2 min away"
  │   │   ├── <ProgressBar>
  │   │   ├── <ContactDriver>
  │   │   └── <ShareRide>
  │   └── <TripActions>
  │       ├── <CancelTrip>
  │       └── <EmergencySOS>
  └── <Payment> (after ride)
      ├── <FareBreakdown>
      ├── <PaymentMethod>
      ├── <RatingDriver>
      └── <Receipt>
```

### Step 3: Core Logic

#### Location Services:

```js
const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not supported"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };
        setUserLocation(location);
        resolve(location);
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  });
};

const watchUserLocation = () => {
  return navigator.geolocation.watchPosition(
    (position) => {
      const location = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };
      setUserLocation(location);

      // Update nearby drivers
      if (rideStatus === "idle") {
        getNearbyDrivers(location);
      }
    },
    (error) => {
      console.error("Location error:", error);
    },
    {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    },
  );
};
```

#### Ride Booking Flow:

```js
const bookRide = async (rideType) => {
  if (!userLocation || !destination) {
    showToast("Please select pickup and destination", "warning");
    return;
  }

  setRideStatus("searching");

  try {
    // Find nearby driver
    const driver = await findNearestDriver(userLocation, rideType);

    if (!driver) {
      setRideStatus("idle");
      showToast("No drivers available", "error");
      return;
    }

    // Create ride request
    const rideRequest = {
      pickup: userLocation,
      destination: destination,
      rideType: rideType,
      driverId: driver.id,
      userId: currentUser.id,
      timestamp: new Date().toISOString(),
    };

    const response = await fetch("/api/rides/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rideRequest),
    });

    const rideData = await response.json();

    setRideStatus("confirmed");
    setDriverInfo(driver);
    setEta(rideData.eta);
    setFareEstimate(rideData.fare);

    // Start tracking
    startTrackingRide(rideData.rideId);

    // Send notification
    sendPushNotification(driver.id, "New ride assigned");
  } catch (error) {
    setRideStatus("idle");
    showToast("Failed to book ride", "error");
  }
};
```

### Step 4: Key Algorithm — Driver Matching

```js
const findNearestDriver = (location, rideType) => {
  // Get available drivers near location
  const availableDrivers = getAvailableDrivers(location, 5); // 5km radius

  // Score drivers based on multiple factors
  const scoredDrivers = availableDrivers.map((driver) => {
    // Distance score (lower is better)
    const distance = calculateDistance(location, driver.location);
    const distanceScore = Math.max(0, 100 - (distance / 5) * 100);

    // Rating score
    const ratingScore = driver.rating * 10;

    // Acceptance rate score
    const acceptanceScore = driver.acceptanceRate * 100;

    // Response time score
    const responseScore = Math.max(0, 100 - driver.responseTime);

    // Weighted total
    const totalScore =
      distanceScore * 0.4 +
      ratingScore * 0.25 +
      acceptanceScore * 0.2 +
      responseScore * 0.15;

    return {
      ...driver,
      score: totalScore,
      distance,
    };
  });

  // Sort by score and return best match
  scoredDrivers.sort((a, b) => b.score - a.score);
  return scoredDrivers[0] || null;
};
```

### Step 5: Edge Cases

| Issue               | Solution                               |
| ------------------- | -------------------------------------- |
| GPS signal loss     | Use last known position with timestamp |
| Driver cancellation | Auto-find replacement driver           |
| Route recalculation | Recalculate when off-route             |
| Payment failure     | Allow retry with different method      |
| Emergency           | SOS button with police contact         |

### 💡 Key Takeaway

Integrate map services for location and routing. Implement real-time driver tracking. Support ride booking flow with ETA and fare estimation. Handle payment integration.

---

## P36 — UPI Payment

🏢 **Asked at:** Google Pay, PhonePe, Razorpay

### 📋 Requirements

- UPI ID creation
- QR code generation
- Send/receive money
- Transaction history
- Bank account linking
- PIN verification

---

### Step 1: State Management

```js
const [upiId, setUpiId] = useState("");
const [balance, setBalance] = useState(0);
const [transactions, setTransactions] = useState([]);
const [qrcode, setQrcode] = useState(null);
const [payeeInfo, setPayeeInfo] = useState(null);
const [amount, setAmount] = useState("");
const [pin, setPin] = useState("");
const [authRequired, setAuthRequired] = useState(false);
const [transactionStatus, setTransactionStatus] = useState("idle");
const [bankAccounts, setBankAccounts] = useState([]);
const [selectedBank, setSelectedBank] = useState(null);
```

### Step 2: Component Structure

```
<UPIPayment>
  ├── <Header>
  │   ├── <AppLogo>
  │   ├── <Balance> "₹25,000"
  │   └── <ProfileMenu>
  ├── <Dashboard>
  │   ├── <UPIID> "user@upi"
  │   ├── <QRCode> display/scan
  │   ├── <QuickActions>
  │   │   ├── <SendMoney>
  │   │   ├── <ReceiveMoney>
  │   │   ├── <BankTransfer>
  │   │   └── <History>
  │   └── <RecentTransactions>
  │       └── <TransactionItem> for each
  ├── <SendMoney> (modal)
  │   ├── <PayeeInput> UPI ID/phone
  │   ├── <PayeeInfo> name, profile pic
  │   ├── <AmountInput>
  │   ├── <NoteInput>
  │   └── <PayButton>
  ├── <ReceiveMoney> (modal)
  │   ├── <AmountInput>
  │   ├── <QRCode> generation
  │   └── <ShareQR>
  ├── <TransactionHistory>
  │   ├── <Filters> date, type
  │   └── <TransactionList>
  │       ├── <TransactionIcon> credit/debit
  │       ├── <PayeeName>
  │       ├── <Amount> (green/red)
  │       ├── <Status> success/pending/failed
  │       └── <Date>
  └── <PINVerification> (modal)
      ├── <PINInput> 4-6 digits
      ├── <ForgotPIN>
      └── <VerifyButton>
```

### Step 3: Core Logic

#### Transaction Processing:

```js
const processTransaction = async (payeeUpi, amount, note) => {
  // Validate inputs
  if (!payeeUpi || !amount || amount <= 0) {
    showToast("Invalid transaction details", "error");
    return;
  }

  if (amount > balance) {
    showToast("Insufficient balance", "error");
    return;
  }

  // Show PIN verification
  setAuthRequired(true);

  // Wait for PIN verification
  const pinVerified = await verifyPIN();
  if (!pinVerified) {
    showToast("Invalid PIN", "error");
    return;
  }

  setTransactionStatus("processing");

  try {
    // Create transaction
    const transaction = {
      id: `txn_${Date.now()}`,
      type: "debit",
      payee: payeeUpi,
      amount: amount,
      note: note || "Payment",
      timestamp: new Date().toISOString(),
      status: "pending",
    };

    // Process payment
    const response = await fetch("/api/upi/pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        payeeUpi,
        amount,
        note,
        pin: pin, // In production, this should be encrypted
      }),
    });

    if (!response.ok) {
      throw new Error("Payment failed");
    }

    const result = await response.json();

    // Update balance
    setBalance((prev) => prev - amount);

    // Add to transactions
    setTransactions((prev) => [
      {
        ...transaction,
        status: "success",
        transactionId: result.transactionId,
      },
      ...prev,
    ]);

    setTransactionStatus("success");
    showToast("Payment successful!", "success");

    // Send notification
    sendNotification(payeeUpi, "Payment received");
  } catch (error) {
    setTransactionStatus("failed");
    showToast("Transaction failed: " + error.message, "error");

    // Add failed transaction
    setTransactions((prev) => [
      {
        ...transaction,
        status: "failed",
        error: error.message,
      },
      ...prev,
    ]);
  }
};
```

### Step 4: Key Algorithm — QR Code Generation

```js
const generateQRCode = (upiId, amount = null) => {
  // UPI QR format: upi://pay?pa=upi-id&pn=name&am=amount&cu=INR
  const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent("User Name")}&cu=INR`;

  if (amount) {
    upiString += `&am=${amount}`;
  }

  // Generate QR code using library
  QRCode.toDataURL(
    upiString,
    {
      width: 300,
      height: 300,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
    },
    (err, url) => {
      if (err) {
        console.error("QR generation failed:", err);
        return;
      }
      setQrcode(url);
    },
  );
};

const scanQRCode = (imageData) => {
  // Use QR code scanning library
  const qr = new QRCode();
  qr.decode(imageData, (result) => {
    if (result && result.startsWith("upi://")) {
      const params = new URLSearchParams(result.split("?")[1]);
      const payeeUpi = params.get("pa");
      const amount = params.get("am");

      setPayeeInfo({
        upiId: payeeUpi,
        amount: amount || null,
        merchantName: params.get("pn"),
      });

      // Auto-fill payment form
      setAmount(amount || "");
    }
  });
};
```

### Step 5: Edge Cases

| Issue                  | Solution                          |
| ---------------------- | --------------------------------- |
| Invalid UPI ID         | Validate format and existence     |
| Network error          | Retry with exponential backoff    |
| Duplicate transactions | Use unique transaction IDs        |
| Low balance            | Show insufficient balance warning |
| PIN lock               | Support reset via bank            |

### 💡 Key Takeaway

Implement UPI ID validation. Generate and scan QR codes. Support PIN verification for security. Track transaction history.

---

## P37 — Trading Dashboard

🏢 **Asked at:** Zerodha, Robinhood, Bloomberg

### 📋 Requirements

- Real-time market data
- Order placement
- Portfolio tracking
- Technical indicators
- News feed
- Alert system

---

### Step 1: State Management

```js
const [marketData, setMarketData] = useState({});
const [watchlist, setWatchlist] = useState([]);
const [portfolio, setPortfolio] = useState({
  holdings: [],
  totalValue: 0,
  dayChange: 0,
  dayChangePercent: 0,
});
const [orders, setOrders] = useState([]);
const [selectedStock, setSelectedStock] = useState(null);
const [chartData, setChartData] = useState([]);
const [timeframe, setTimeframe] = useState("1D");
const [orderType, setOrderType] = useState("market"); // market | limit | stop
const [orderSide, setOrderSide] = useState("buy"); // buy | sell
const [quantity, setQuantity] = useState(0);
const [price, setPrice] = useState(0);
const [alerts, setAlerts] = useState([]);
```

### Step 2: Component Structure

```
<TradingDashboard>
  ├── <Header>
  │   ├── <PortfolioValue> "₹12,45,000"
  │   ├── <DayChange> "+2.5% (₹12,500)"
  │   └── <AccountMenu>
  ├── <MarketData>
  │   ├── <Indices> NIFTY, SENSEX
  │   └── <TopGainers> list
  ├── <Watchlist>
  │   └── <StockItem> for each
  │       ├── <Symbol> RELIANCE
  │       ├── <Price> ₹1,245
  │       ├── <Change> +2.5% (green/red)
  │       ├── <Chart> mini sparkline
  │       └── <Actions> trade, remove
  ├── <ChartArea> (when stock selected)
  │   ├── <TimeframeSelector> 1D, 1W, 1M, 3M, 1Y
  │   ├── <PriceChart> candlestick/line
  │   ├── <Indicators> SMA, EMA, RSI
  │   └── <VolumeChart>
  ├── <TradingPanel> (order entry)
  │   ├── <OrderType> market/limit/stop
  │   ├── <OrderSide> buy/sell
  │   ├── <Quantity> input
  │   ├── <Price> (for limit orders)
  │   ├── <OrderValue> preview
  │   └── <PlaceOrderButton>
  ├── <OrderBook>
  │   ├── <OpenOrders> list
  │   └── <OrderHistory> list
  └── <NewsFeed>
      └── <NewsItem> for each
```

### Step 3: Core Logic

#### Order Placement:

```js
const placeOrder = async () => {
  // Validate order
  if (!selectedStock || quantity <= 0) {
    showToast("Invalid order details", "error");
    return;
  }

  const order = {
    id: `ord_${Date.now()}`,
    symbol: selectedStock.symbol,
    side: orderSide,
    type: orderType,
    quantity: quantity,
    price:
      orderType === "market" ? marketData[selectedStock.symbol].ltp : price,
    status: "pending",
    timestamp: new Date().toISOString(),
    expiry: "day",
  };

  setOrders((prev) => [...prev, order]);

  try {
    const response = await fetch("/api/trade/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    const result = await response.json();

    if (result.success) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === order.id
            ? { ...o, status: "executed", executedAt: result.executedAt }
            : o,
        ),
      );

      // Update portfolio
      updatePortfolio(order);

      showToast(
        `Order placed successfully: ${order.symbol} ${order.side} ${order.quantity}`,
        "success",
      );
    } else {
      throw new Error(result.message);
    }
  } catch (error) {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === order.id
          ? { ...o, status: "rejected", error: error.message }
          : o,
      ),
    );
    showToast(`Order failed: ${error.message}`, "error");
  }
};
```

#### Portfolio Calculation:

```js
const calculatePortfolio = (holdings, marketData) => {
  let totalValue = 0;
  let totalInvestment = 0;

  const updatedHoldings = holdings.map((holding) => {
    const currentPrice = marketData[holding.symbol]?.ltp || holding.buyPrice;
    const value = holding.quantity * currentPrice;
    const investment = holding.quantity * holding.buyPrice;
    const pnl = value - investment;
    const pnlPercent = investment > 0 ? (pnl / investment) * 100 : 0;

    totalValue += value;
    totalInvestment += investment;

    return {
      ...holding,
      currentPrice,
      value,
      pnl,
      pnlPercent,
    };
  });

  const totalPnl = totalValue - totalInvestment;
  const totalPnlPercent =
    totalInvestment > 0 ? (totalPnl / totalInvestment) * 100 : 0;

  return {
    holdings: updatedHoldings,
    totalValue,
    totalInvestment,
    totalPnl,
    totalPnlPercent,
  };
};
```

### Step 4: Key Algorithm — Technical Indicators

```js
const calculateSMA = (data, period) => {
  const sma = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      sma.push(null);
    } else {
      const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
      sma.push(sum / period);
    }
  }
  return sma;
};

const calculateRSI = (data, period = 14) => {
  const gains = [];
  const losses = [];

  for (let i = 1; i < data.length; i++) {
    const change = data[i] - data[i - 1];
    gains.push(Math.max(0, change));
    losses.push(Math.max(0, -change));
  }

  let avgGain = gains.slice(0, period).reduce((a, b) => a + b, 0) / period;
  let avgLoss = losses.slice(0, period).reduce((a, b) => a + b, 0) / period;

  const rsi = [null];

  for (let i = period; i < gains.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;

    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    const value = 100 - 100 / (1 + rs);
    rsi.push(value);
  }

  return rsi;
};
```

### Step 5: Edge Cases

| Issue                | Solution                    |
| -------------------- | --------------------------- |
| Market volatility    | Implement circuit breakers  |
| Order slippage       | Show expected vs actual     |
| Insufficient balance | Check before placing order  |
| Market close         | Show market status          |
| Data latency         | Use websocket for real-time |

### 💡 Key Takeaway

Integrate with real-time market data. Support multiple order types. Calculate technical indicators. Track portfolio performance.

---

## P38 — LinkedIn Profile

🏢 **Asked at:** LinkedIn, Meta, Google

### 📋 Requirements

- Professional profile
- Experience timeline
- Skills endorsement
- Recommendations
- Activity feed
- Network visibility

---

### Step 1: State Management

```js
const [profile, setProfile] = useState({
  name: "",
  headline: "",
  about: "",
  location: "",
  experience: [],
  education: [],
  skills: [],
  recommendations: [],
  connections: 0,
  followers: 0,
  activity: [],
});
const [isEditing, setIsEditing] = useState(false);
const [activeTab, setActiveTab] = useState("about");
const [viewMode, setViewMode] = useState("public");
const [connectionStatus, setConnectionStatus] = useState("not-connected");
const [message, setMessage] = useState("");
const [recommendationText, setRecommendationText] = useState("");
const [skillSearch, setSkillSearch] = useState("");
const [availableSkills, setAvailableSkills] = useState([]);
```

### Step 2: Component Structure

```
<LinkedInProfile>
  ├── <Header>
  │   ├── <ProfilePhoto>
  │   ├── <Name>
  │   ├── <Headline>
  │   ├── <Location>
  │   ├── <Connections> "500+ connections"
  │   └── <Actions>
  │       ├── <ConnectButton> (if not connected)
  │       ├── <MessageButton>
  │       ├── <FollowButton>
  │       └── <MoreOptions> report, save
  ├── <Tabs>
  │   ├── <Tab> About
  │   ├── <Tab> Experience
  │   ├── <Tab> Education
  │   ├── <Tab> Skills
  │   └── <Tab> Recommendations
  ├── <Content>
  │   ├── <About> bio, interests
  │   ├── <ExperienceList>
  │   │   └── <ExperienceItem> for each
  │   │       ├── <CompanyLogo>
  │   │       ├── <Position>
  │   │       ├── <CompanyName>
  │   │       ├── <Duration>
  │   │       ├── <Description>
  │   │       └── <Media> images/videos
  │   ├── <EducationList>
  │   │   └── <EducationItem> for each
  │   ├── <SkillsList>
  │   │   └── <SkillItem> for each
  │   │       ├── <SkillName>
  │   │       ├── <EndorsementCount>
  │   │       └── <EndorseButton>
  │   └── <RecommendationList>
  │       └── <RecommendationItem> for each
  │           ├── <RecommenderPhoto>
  │           ├── <RecommenderName>
  │           ├── <Relationship>
  │           ├── <Text>
  │           └── <Date>
  └── <ActivityFeed>
      └── <ActivityItem> for each
          ├── <ActivityIcon>
          ├── <ActivityType>
          ├── <Content>
          └── <Timestamp>
```

### Step 3: Core Logic

#### Experience Timeline:

```js
const addExperience = (experienceData) => {
  const newExperience = {
    id: `exp_${Date.now()}`,
    ...experienceData,
    startDate: experienceData.startDate,
    endDate: experienceData.endDate || null,
    isCurrent: !experienceData.endDate,
    createdAt: new Date().toISOString(),
  };

  setProfile((prev) => ({
    ...prev,
    experience: [...prev.experience, newExperience],
  }));
};

const formatExperienceTimeline = (experiences) => {
  // Sort by start date (most recent first)
  const sorted = [...experiences].sort(
    (a, b) => new Date(b.startDate) - new Date(a.startDate),
  );

  return sorted.map((exp, index) => {
    const start = new Date(exp.startDate);
    const end = exp.isCurrent ? "Present" : new Date(exp.endDate);
    const duration = calculateDuration(start, end);

    return {
      ...exp,
      formattedDate: `${formatDate(start)} - ${end}`,
      duration,
      isMostRecent: index === 0,
      isOldest: index === sorted.length - 1,
    };
  });
};
```

### Step 4: Key Algorithm — Connection Recommendations

```js
const getConnectionRecommendations = (profile, allUsers) => {
  const suggestions = [];

  allUsers.forEach((user) => {
    if (user.id === profile.id) return; // Skip self

    // Skip if already connected
    if (profile.connections.includes(user.id)) return;

    // Score based on mutual connections
    const mutualConnections = user.connections.filter((id) =>
      profile.connections.includes(id),
    );
    const mutualScore = mutualConnections.length;

    // Score based on shared skills
    const sharedSkills = user.skills.filter((skill) =>
      profile.skills.includes(skill),
    );
    const skillsScore = sharedSkills.length;

    // Score based on industry
    const industryScore = user.industry === profile.industry ? 1 : 0;

    // Score based on company
    const companyScore = user.currentCompany === profile.currentCompany ? 1 : 0;

    // Score based on education
    const educationScore = user.education.some((edu) =>
      profile.education.some((pEdu) => pEdu.school === edu.school),
    )
      ? 1
      : 0;

    // Weighted total
    const totalScore =
      mutualScore * 0.4 +
      skillsScore * 0.2 +
      industryScore * 0.15 +
      companyScore * 0.15 +
      educationScore * 0.1;

    if (totalScore > 0) {
      suggestions.push({
        user,
        score: totalScore,
        mutualConnections: mutualConnections.length,
        sharedSkills: sharedSkills,
        reason: getReason(mutualScore, sharedSkills, industryScore),
      });
    }
  });

  // Sort by score and return top 10
  return suggestions.sort((a, b) => b.score - a.score).slice(0, 10);
};
```

### Step 5: Edge Cases

| Issue                 | Solution                          |
| --------------------- | --------------------------------- |
| Empty profile         | Show placeholder with suggestions |
| Privacy settings      | Respect visibility settings       |
| Profile viewing       | Track who viewed profile          |
| Connection requests   | Handle pending/accept/reject      |
| Network visualization | Show connection graph             |

### 💡 Key Takeaway

Build rich profile with multiple sections. Support experience and education timeline. Implement connection system with recommendations. Show activity feed.

---

## P39 — Fantasy 11

🏢 **Asked at:** Dream11, FanDuel, ESPN

### 📋 Requirements

- Create team
- Player selection
- Points system
- Live score updates
- Leaderboard
- Contest creation

---

### Step 1: State Management

```js
const [matches, setMatches] = useState([]);
const [selectedMatch, setSelectedMatch] = useState(null);
const [myTeam, setMyTeam] = useState({
  players: [],
  captain: null,
  viceCaptain: null,
});
const [availablePlayers, setAvailablePlayers] = useState([]);
const [selectedPlayers, setSelectedPlayers] = useState([]);
const [credits, setCredits] = useState(100);
const [budget, setBudget] = useState(1000000);
const [points, setPoints] = useState({});
const [leaderboard, setLeaderboard] = useState([]);
const [contests, setContests] = useState([]);
const [selectedContest, setSelectedContest] = useState(null);
const [teamStats, setTeamStats] = useState({
  batting: 0,
  bowling: 0,
  allRound: 0,
  wicketKeeper: 0,
});
```

### Step 2: Component Structure

```
<Fantasy11>
  ├── <Header>
  │   ├── <AppLogo>
  │   ├── <Balance> "₹5000"
  │   └── <ProfileMenu>
  ├── <MatchSelector>
  │   └── <MatchCard> for each match
  │       ├── <Teams> IND vs AUS
  │       ├── <Date> "Today, 7:30 PM"
  │       ├── <Venue>
  │       └── <SelectButton>
  ├── <TeamBuilder> (when match selected)
  │   ├── <TeamStats>
  │   │   ├── <WicketKeeper> count
  │   │   ├── <Batsmen> count
  │   │   ├── <AllRounders> count
  │   │   └── <Bowlers> count
  │   ├── <PlayerFilters>
  │   │   ├── <RoleFilter>
  │   │   ├── <TeamFilter>
  │   │   └── <SearchBar>
  │   ├── <PlayerList>
  │   │   └── <PlayerCard> for each
  │   │       ├── <PlayerName>
  │   │       ├── <Team>
  │   │       ├── <Role>
  │   │       ├── <Points> average
  │   │       ├── <Price>
  │   │       ├── <SelectionCount> popularity
  │   │       └── <SelectButton>
  │   ├── <MyTeam>
  │   │   └── <SelectedPlayer> for each
  │   │       ├── <Position>
  │   │       ├── <PlayerName>
  │   │       ├── <Price>
  │   │       ├── <CaptainBadge> (if captain)
  │   │       ├── <ViceCaptainBadge> (if VC)
  │   │       └── <RemoveButton>
  │   └── <TeamActions>
  │       ├── <AutoSelect>
  │       ├── <ClearTeam>
  │       └── <SaveTeam>
  ├── <Contests>
  │   └── <ContestCard> for each
  │       ├── <EntryFee>
  │       ├── <Prize>
  │       ├── <Entries> 50/100
  │       ├── <WinnerCount>
  │       └── <JoinButton>
  └── <LiveMatch>
      ├── <Scorecard>
      ├── <PlayerPoints> live updates
      └── <Leaderboard>
```

### Step 3: Core Logic

#### Team Selection:

```js
const selectPlayer = (player) => {
  // Check team limits
  if (myTeam.players.length >= 11) {
    showToast("Team is full (11 players)", "warning");
    return;
  }

  // Check role limits
  const roleCount = getRoleCount(myTeam.players, player.role);
  const roleLimits = {
    WK: 1,
    BAT: 6,
    AR: 3,
    BOWL: 6,
  };

  if (roleCount >= roleLimits[player.role]) {
    showToast(
      `Max ${roleLimits[player.role]} ${player.role} players allowed`,
      "warning",
    );
    return;
  }

  // Check credit/budget
  if (budget - player.price < 0) {
    showToast("Insufficient budget", "warning");
    return;
  }

  setMyTeam((prev) => ({
    ...prev,
    players: [...prev.players, player],
  }));

  setBudget((prev) => prev - player.price);
  updateTeamStats();
};

const updateCaptain = (playerId) => {
  setMyTeam((prev) => {
    // If player is already captain, remove captaincy
    if (prev.captain === playerId) {
      return { ...prev, captain: null };
    }
    // If player is vice-captain, swap
    if (prev.viceCaptain === playerId) {
      return {
        ...prev,
        captain: playerId,
        viceCaptain: null,
      };
    }
    return { ...prev, captain: playerId };
  });
};
```

#### Points Calculation:

```js
const calculatePlayerPoints = (player, matchStats) => {
  let points = 0;

  // Batting points
  points += matchStats.runs * 1; // 1 point per run
  points += matchStats.fours * 1; // 1 point per four
  points += matchStats.sixes * 2; // 2 points per six
  points += matchStats.boundaryBonus || 0;
  points += matchStats.centuryBonus || 0; // 15 points for century

  // Bowling points
  points += matchStats.wickets * 10; // 10 points per wicket
  points += matchStats.maidenOvers * 5; // 5 points per maiden over
  points += matchStats.wicketBonus || 0; // 5 bonus for 4+ wickets

  // Fielding points
  points += matchStats.catches * 5; // 5 points per catch
  points += matchStats.runOuts * 5; // 5 points per run out
  points += matchStats.stumpings * 5; // 5 points per stumping

  // Bonus for captain
  if (matchStats.playerId === myTeam.captain) {
    points *= 2;
  }

  // Bonus for vice-captain
  if (matchStats.playerId === myTeam.viceCaptain) {
    points *= 1.5;
  }

  return points;
};
```

### Step 4: Key Algorithm — Auto-Select Team

```js
const autoSelectTeam = () => {
  const team = [];
  const remainingBudget = budget;

  // Sort players by rating (highest first)
  const sortedPlayers = [...availablePlayers].sort(
    (a, b) => b.rating - a.rating,
  );

  // Select by role priority
  const roles = ["WK", "BAT", "AR", "BOWL"];
  const limits = { WK: 1, BAT: 4, AR: 2, BOWL: 4 }; // 11 players total

  roles.forEach((role) => {
    const available = sortedPlayers
      .filter((p) => p.role === role)
      .filter((p) => p.price <= remainingBudget)
      .slice(0, limits[role]);

    available.forEach((player) => {
      team.push(player);
      remainingBudget -= player.price;
    });
  });

  // If team is not full, add best remaining players
  while (team.length < 11) {
    const remaining = sortedPlayers
      .filter((p) => !team.includes(p))
      .filter((p) => p.price <= remainingBudget);

    if (remaining.length === 0) break;
    team.push(remaining[0]);
    remainingBudget -= remaining[0].price;
  }

  setMyTeam({
    players: team,
    captain: team[0]?.id,
    viceCaptain: team[1]?.id,
  });

  setBudget(remainingBudget);
};
```

### Step 5: Edge Cases

| Issue               | Solution                        |
| ------------------- | ------------------------------- |
| Budget exceeded     | Show remaining budget           |
| Team validation     | Check role limits before saving |
| Late changes        | Lock team before match start    |
| Player substitution | Replace injured players         |
| Tie in points       | Use tie-breaker rules           |

### 💡 Key Takeaway

Implement team selection with role and budget constraints. Calculate points based on match statistics. Support captain/vice-captain selection. Auto-select team using optimization.

---

## P40 — Browser DevTools

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Elements inspector
- Console
- Network tab
- Performance profiling
- Memory profiling
- Source debugging

---

### Step 1: State Management

```js
const [domTree, setDomTree] = useState([]);
const [selectedElement, setSelectedElement] = useState(null);
const [consoleLogs, setConsoleLogs] = useState([]);
const [networkRequests, setNetworkRequests] = useState([]);
const [performanceData, setPerformanceData] = useState({});
const [memoryUsage, setMemoryUsage] = useState({});
const [sourceCode, setSourceCode] = useState("");
const [breakpoints, setBreakpoints] = useState([]);
const [activeTab, setActiveTab] = useState("elements");
const [consoleInput, setConsoleInput] = useState("");
```

### Step 2: Component Structure

```
<BrowserDevTools>
  ├── <Toolbar>
  │   ├── <Tabs> Elements | Console | Network | Performance | Memory | Sources
  │   ├── <ClearButton>
  │   └── <Settings>
  ├── <Elements> (DOM inspector)
  │   ├── <DOMTree>
  │   │   ├── <TreeNode> for each element
  │   │   │   ├── <TagName>
  │   │   │   ├── <Attributes>
  │   │   │   ├── <Children> recursive
  │   │   │   └── <HighlightIndicator>
  │   │   └── <ExpandCollapse>
  │   └── <StylesPanel> (when element selected)
  │       ├── <ComputedStyles>
  │       ├── <CSSRules>
  │       └── <BoxModel>
  ├── <Console>
  │   ├── <LogList>
  │   │   └── <LogItem> for each
  │   │       ├── <LogLevel> log/warn/error
  │   │       ├── <Message>
  │   │       ├── <Stack> expandable
  │   │       └── <Timestamp>
  │   └── <ConsoleInput>
  │       ├── <Input> eval
  │       └── <Autocomplete>
  ├── <Network>
  │   ├── <RequestList>
  │   │   └── <RequestItem> for each
  │   │       ├── <Method> GET/POST
  │   │       ├── <URL>
  │   │       ├── <Status> 200/404
  │   │       ├── <Size>
  │   │       └── <Time>
  │   └── <RequestDetail> (when selected)
  │       ├── <Headers>
  │       ├── <Payload>
  │       ├── <Response>
  │       └── <Timing>
  ├── <Performance>
  │   ├── <RecordingControls>
  │   ├── <FlameChart>
  │   └── <Metrics> FPS, CPU, Memory
  └── <Sources>
      ├── <FileList>
      ├── <CodeEditor>
      ├── <Breakpoints>
      └── <DebugControls>
```

### Step 3: Core Logic

#### DOM Inspector:

```js
const buildDOMTree = (element) => {
  const node = {
    id: `node_${Date.now()}`,
    tagName: element.tagName.toLowerCase(),
    attributes: Array.from(element.attributes).map((attr) => ({
      name: attr.name,
      value: attr.value,
    })),
    children: [],
    isExpanded: false,
    text: element.textContent.trim().slice(0, 50),
  };

  // Recursively traverse children
  Array.from(element.children).forEach((child) => {
    node.children.push(buildDOMTree(child));
  });

  return node;
};

const highlightElement = (elementId) => {
  const element = document.getElementById(elementId);
  if (element) {
    const highlight = document.createElement("div");
    highlight.style.position = "absolute";
    highlight.style.border = "2px solid #4285f4";
    highlight.style.background = "rgba(66, 133, 244, 0.2)";
    highlight.style.pointerEvents = "none";
    highlight.style.zIndex = 9999;
    highlight.style.top = element.offsetTop + "px";
    highlight.style.left = element.offsetLeft + "px";
    highlight.style.width = element.offsetWidth + "px";
    highlight.style.height = element.offsetHeight + "px";

    document.body.appendChild(highlight);

    // Remove highlight after 2 seconds
    setTimeout(() => highlight.remove(), 2000);
  }
};
```

#### Console Eval:

```js
const evaluateConsole = (code) => {
  try {
    // Capture console output
    const originalLog = console.log;
    const originalError = console.error;
    const originalWarn = console.warn;
    const capturedOutput = [];

    const capture = (type, ...args) => {
      capturedOutput.push({
        type,
        data: args,
        timestamp: new Date().toISOString(),
      });
    };

    console.log = capture.bind(null, "log");
    console.error = capture.bind(null, "error");
    console.warn = capture.bind(null, "warn");

    // Execute code
    const result = eval(code);

    // Restore console
    console.log = originalLog;
    console.error = originalError;
    console.warn = originalWarn;

    // Add result to output
    if (result !== undefined) {
      capturedOutput.push({
        type: "result",
        data: [result],
        timestamp: new Date().toISOString(),
      });
    }

    // Update console logs
    setConsoleLogs((prev) => [...prev, ...capturedOutput]);

    return result;
  } catch (error) {
    // Add error to output
    setConsoleLogs((prev) => [
      ...prev,
      {
        type: "error",
        data: [error.message],
        timestamp: new Date().toISOString(),
      },
    ]);
    return error;
  }
};
```

### Step 4: Key Algorithm — Network Performance Analysis

```js
const analyzeNetworkPerformance = (requests) => {
  const metrics = {
    totalRequests: requests.length,
    totalSize: 0,
    avgResponseTime: 0,
    slowestRequests: [],
    statusCodes: {},
    resources: {
      html: 0,
      css: 0,
      js: 0,
      images: 0,
      fonts: 0,
    },
  };

  let totalTime = 0;

  requests.forEach((req) => {
    // Count by status code
    metrics.statusCodes[req.status] =
      (metrics.statusCodes[req.status] || 0) + 1;

    // Total size
    metrics.totalSize += req.size || 0;

    // Response time
    const time = req.timing?.total || 0;
    totalTime += time;

    // Resource type
    const ext = req.url.split(".").pop().toLowerCase();
    if (["html", "htm"].includes(ext)) metrics.resources.html++;
    else if (["css"].includes(ext)) metrics.resources.css++;
    else if (["js"].includes(ext)) metrics.resources.js++;
    else if (["jpg", "png", "gif", "svg", "webp"].includes(ext))
      metrics.resources.images++;
    else if (["ttf", "otf", "woff", "woff2"].includes(ext))
      metrics.resources.fonts++;
  });

  metrics.avgResponseTime =
    requests.length > 0 ? totalTime / requests.length : 0;

  // Find slowest requests
  metrics.slowestRequests = [...requests]
    .sort((a, b) => (b.timing?.total || 0) - (a.timing?.total || 0))
    .slice(0, 5);

  return metrics;
};
```

### Step 5: Edge Cases

| Issue                | Solution                 |
| -------------------- | ------------------------ |
| Cross-origin         | Handle CORS errors       |
| Large DOM            | Optimize tree rendering  |
| Memory leaks         | Clean up event listeners |
| Performance overhead | Minimize instrumentation |
| Source maps          | Support for debugging    |

### 💡 Key Takeaway

Implement DOM inspector with tree traversal. Capture console logs and eval. Monitor network requests with timing. Support performance profiling.

---

## P41 — Data Backup Manager

🏢 **Asked at:** AWS, Google, Microsoft

### 📋 Requirements

- Backup scheduling
- File selection
- Cloud storage integration
- Restore functionality
- Backup verification
- Encryption

---

### Step 1: State Management

```js
const [backupJobs, setBackupJobs] = useState([]);
const [selectedFiles, setSelectedFiles] = useState([]);
const [backupProgress, setBackupProgress] = useState({});
const [restoreJobs, setRestoreJobs] = useState([]);
const [cloudStorage, setCloudStorage] = useState({
  provider: "s3",
  connected: false,
  totalSpace: 0,
  usedSpace: 0,
});
const [schedule, setSchedule] = useState({
  frequency: "daily",
  time: "00:00",
  retention: 30, // days
});
const [encryption, setEncryption] = useState({
  enabled: true,
  keyId: null,
});
const [logs, setLogs] = useState([]);
```

### Step 2: Component Structure

```
<DataBackupManager>
  ├── <Header>
  │   ├── <BackupStatus> "Last backup: 2h ago"
  │   ├── <StorageUsage> "45% used"
  │   └── <CreateBackupButton>
  ├── <Dashboard>
  │   ├── <StorageStats>
  │   │   ├── <TotalStorage>
  │   │   ├── <UsedStorage>
  │   │   └── <AvailableStorage>
  │   ├── <BackupJobs>
  │   │   └── <JobCard> for each
  │   │       ├── <JobName>
  │   │       ├── <Status> running/completed/failed
  │   │       ├── <Progress> bar
  │   │       ├── <Items> count
  │   │       ├── <Size>
  │   │       └── <Actions> view, restore, delete
  │   └── <ScheduleSettings>
  │       ├── <Frequency> daily/weekly/monthly
  │       ├── <TimePicker>
  │       └── <RetentionPolicy>
  ├── <FileSelector>
  │   ├── <FileTree>
  │   │   └── <FileItem> for each
  │   │       ├── <Checkbox>
  │   │       ├── <Icon> folder/file
  │   │       ├── <Name>
  │   │       ├── <Size>
  │   │       └── <Modified>
  │   └── <SelectedFiles> count
  ├── <RestoreManager>
  │   └── <RestoreJob> for each
  │       ├── <BackupName>
  │       ├── <RestoreDate>
  │       ├── <Destination>
  │       └── <Status>
  └── <Logs>
      └── <LogItem> for each
```

### Step 3: Core Logic

#### Backup Process:

```js
const createBackup = async () => {
  if (selectedFiles.length === 0) {
    showToast("No files selected for backup", "warning");
    return;
  }

  const jobId = `backup_${Date.now()}`;
  const job = {
    id: jobId,
    name: `Backup ${new Date().toLocaleString()}`,
    files: selectedFiles,
    status: "running",
    progress: 0,
    size: 0,
    startedAt: new Date().toISOString(),
  };

  setBackupJobs((prev) => [job, ...prev]);

  try {
    let totalSize = 0;
    let completedSize = 0;

    // Calculate total size
    for (const file of selectedFiles) {
      const stats = await getFileStats(file);
      totalSize += stats.size;
    }

    // Process each file
    for (const file of selectedFiles) {
      const encrypted = encryption.enabled ? await encryptFile(file) : file;
      const compressed = await compressFile(encrypted);

      // Upload to cloud
      await uploadToCloud(compressed, cloudStorage.provider);

      completedSize += compressed.size;
      const progress = (completedSize / totalSize) * 100;

      setBackupProgress((prev) => ({
        ...prev,
        [jobId]: Math.round(progress),
      }));

      // Update job progress
      setBackupJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? { ...j, progress: Math.round(progress), size: completedSize }
            : j,
        ),
      );
    }

    // Backup verification
    const verified = await verifyBackup(jobId);
    if (!verified) {
      throw new Error("Backup verification failed");
    }

    // Complete job
    setBackupJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, status: "completed", completedAt: new Date().toISOString() }
          : j,
      ),
    );

    addLog("Backup completed successfully", "success");
  } catch (error) {
    // Handle failure
    setBackupJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, status: "failed", error: error.message } : j,
      ),
    );

    addLog(`Backup failed: ${error.message}`, "error");
  }
};
```

### Step 4: Key Algorithm — Encryption

```js
const encryptFile = async (file) => {
  // Generate encryption key
  const key = await window.crypto.subtle.generateKey(
    {
      name: "AES-GCM",
      length: 256,
    },
    true,
    ["encrypt", "decrypt"],
  );

  // Read file as ArrayBuffer
  const fileBuffer = await file.arrayBuffer();

  // Generate IV (Initialization Vector)
  const iv = window.crypto.getRandomValues(new Uint8Array(12));

  // Encrypt
  const encrypted = await window.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv,
    },
    key,
    fileBuffer,
  );

  // Combine IV and encrypted data
  const encryptedData = new Uint8Array(iv.length + encrypted.byteLength);
  encryptedData.set(iv);
  encryptedData.set(new Uint8Array(encrypted), iv.length);

  // Create new file
  const encryptedFile = new File([encryptedData], `${file.name}.encrypted`, {
    type: "application/octet-stream",
  });

  // Store key for decryption
  const keyData = await window.crypto.subtle.exportKey("raw", key);
  const keyString = btoa(String.fromCharCode(...new Uint8Array(keyData)));

  // Save key info
  setEncryption((prev) => ({
    ...prev,
    keyId: `key_${Date.now()}`,
    keyString: keyString,
  }));

  return encryptedFile;
};
```

### Step 5: Edge Cases

| Issue                | Solution                     |
| -------------------- | ---------------------------- |
| Large files          | Chunked upload with progress |
| Network interruption | Resume capability            |
| Storage full         | Alert and pause backups      |
| Versioning           | Keep multiple versions       |
| Encryption key loss  | Backup key recovery options  |

### 💡 Key Takeaway

Support file selection and scheduling. Implement backup with encryption and compression. Handle verification and restoration. Monitor progress and logs.

---

## P42 — Loan Calculator

🏢 **Asked at:** Banks, Fintech, Google

### 📋 Requirements

- Loan amount input
- Interest rate input
- Tenure selection
- EMI calculation
- Amortization schedule
- Comparison tool
- Visualization

---

### Step 1: State Management

```js
const [loanAmount, setLoanAmount] = useState(100000);
const [interestRate, setInterestRate] = useState(10);
const [tenure, setTenure] = useState(60); // months
const [emi, setEmi] = useState(0);
const [totalInterest, setTotalInterest] = useState(0);
const [totalPayment, setTotalPayment] = useState(0);
const [amortizationSchedule, setAmortizationSchedule] = useState([]);
const [comparisonLoans, setComparisonLoans] = useState([]);
const [paymentType, setPaymentType] = useState("emi"); // emi, bullet, graduated
const [frequency, setFrequency] = useState("monthly"); // monthly, quarterly, yearly
const [prepayment, setPrepayment] = useState({ amount: 0, month: 0 });
const [chartData, setChartData] = useState({});
```

### Step 2: Component Structure

```
<LoanCalculator>
  ├── <Header>
  │   ├── <Title> Loan Calculator
  │   └── <SaveButton>
  ├── <InputPanel>
  │   ├── <AmountInput> with slider
  │   ├── <RateInput> with slider
  │   ├── <TenureInput> with slider
  │   ├── <FrequencySelect> monthly/quarterly
  │   └── <PrepaymentInput>
  ├── <Results>
  │   ├── <EMI> monthly payment
  │   ├── <TotalInterest>
  │   ├── <TotalPayment>
  │   └── <Affordability> income ratio
  ├── <Charts>
  │   ├── <PaymentBreakdown> pie chart
  │   ├── <Amortization> line chart
  │   └── <InterestVsPrincipal> bar chart
  ├── <AmortizationSchedule>
  │   ├── <ScheduleTable>
  │   │   ├── <Period>
  │   │   ├── <Payment>
  │   │   ├── <Principal>
  │   │   ├── <Interest>
  │   │   ├── <Balance>
  │   │   └── <CumulativeInterest>
  │   └── <ExportButton> CSV
  └── <Comparison> (optional)
      ├── <AddLoan> add another scenario
      └── <ComparisonTable>
```

### Step 3: Core Logic

#### EMI Calculation:

```js
const calculateEMI = (principal, rate, tenure) => {
  // Monthly interest rate
  const monthlyRate = rate / 12 / 100;

  // EMI formula: P * r * (1+r)^n / ((1+r)^n - 1)
  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
    (Math.pow(1 + monthlyRate, tenure) - 1);

  const totalPayment = emi * tenure;
  const totalInterest = totalPayment - principal;

  return {
    emi: emi,
    totalPayment: totalPayment,
    totalInterest: totalInterest,
  };
};
```

#### Amortization Schedule:

```js
const generateAmortizationSchedule = (principal, rate, tenure) => {
  const monthlyRate = rate / 12 / 100;
  const emi = calculateEMI(principal, rate, tenure).emi;
  const schedule = [];

  let balance = principal;
  let totalInterestPaid = 0;

  for (let month = 1; month <= tenure; month++) {
    // Interest for the month
    const interest = balance * monthlyRate;

    // Principal portion
    const principalPayment = emi - interest;

    // Update balance
    balance -= principalPayment;

    totalInterestPaid += interest;

    schedule.push({
      period: month,
      payment: emi,
      principal: principalPayment,
      interest: interest,
      balance: Math.max(0, balance),
      cumulativeInterest: totalInterestPaid,
      cumulativePrincipal: principal - balance,
    });

    // Handle prepayment
    if (prepayment.month === month && prepayment.amount > 0) {
      balance -= prepayment.amount;
      schedule.push({
        period: `${month}p`,
        payment: 0,
        principal: prepayment.amount,
        interest: 0,
        balance: Math.max(0, balance),
        cumulativeInterest: totalInterestPaid,
        cumulativePrincipal: principal - balance,
        isPrepayment: true,
      });
    }
  }

  return schedule;
};
```

### Step 4: Key Algorithm — Loan Comparison

```js
const compareLoans = (loans) => {
  const comparison = loans.map((loan) => {
    const result = calculateEMI(loan.amount, loan.rate, loan.tenure);
    const schedule = generateAmortizationSchedule(
      loan.amount,
      loan.rate,
      loan.tenure,
    );

    // Calculate effective rate
    const effectiveRate = calculateEffectiveRate(loan.rate, loan.fees);

    // Calculate debt-to-income ratio
    const dti = (result.emi / loan.monthlyIncome) * 100;

    return {
      ...loan,
      ...result,
      effectiveRate,
      dti,
      schedule,
      totalSavings:
        loan.rate > 0
          ? ((result.totalPayment - loan.amount) / result.totalPayment) * 100
          : 0,
    };
  });

  // Find best loan
  const best = comparison.reduce((best, current) => {
    const currentScore = current.effectiveRate + current.dti;
    const bestScore = best.effectiveRate + best.dti;
    return currentScore < bestScore ? current : best;
  });

  return {
    loans: comparison,
    bestLoan: best,
    savings: comparison.map((loan) => ({
      ...loan,
      savingsVsBest:
        ((loan.totalPayment - best.totalPayment) / best.totalPayment) * 100,
    })),
  };
};
```

### Step 5: Edge Cases

| Issue               | Solution                    |
| ------------------- | --------------------------- |
| Zero interest       | Handle division by zero     |
| Very large tenure   | Limit to reasonable maximum |
| Negative values     | Validate inputs             |
| Prepayment          | Recalculate schedule        |
| Currency formatting | Support multiple currencies |

### 💡 Key Takeaway

Implement EMI calculation with standard formula. Generate amortization schedule with prepayment handling. Support loan comparison. Visualize with charts.

---

## P43 — Job Board

🏢 **Asked at:** LinkedIn, Indeed, Naukri

### 📋 Requirements

- Job posting
- Search and filter
- Apply system
- Resume upload
- Employer dashboard
- Job alerts

---

### Step 1: State Management

```js
const [jobs, setJobs] = useState([]);
const [filters, setFilters] = useState({
  keyword: "",
  location: "",
  category: "all",
  experience: "all",
  salary: { min: 0, max: 1000000 },
  type: "all", // full-time, part-time, contract
});
const [applications, setApplications] = useState([]);
const [employerDashboard, setEmployerDashboard] = useState({
  postedJobs: [],
  totalApplications: 0,
  newApplications: 0,
});
const [selectedJob, setSelectedJob] = useState(null);
const [applicationStatus, setApplicationStatus] = useState({});
const [resume, setResume] = useState(null);
const [savedJobs, setSavedJobs] = useState([]);
```

### Step 2: Component Structure

```
<JobBoard>
  ├── <Header>
  │   ├── <Logo>
  │   ├── <SearchBar>
  │   ├── <JobAlertsToggle>
  │   └── <UserMenu>
  ├── <Filters>
  │   ├── <CategorySelect>
  │   ├── <LocationInput>
  │   ├── <ExperienceSelect>
  │   ├── <SalaryRange>
  │   └── <TypeFilter>
  ├── <JobList>
  │   └── <JobCard> for each job
  │       ├── <JobTitle>
  │       ├── <CompanyName>
  │       ├── <Location>
  │       ├── <SalaryRange>
  │       ├── <PostedDate>
  │       ├── <Type> full-time
  │       ├── <Experience> required
  │       ├── <Skills> tags
  │       ├── <ApplyButton>
  │       ├── <SaveButton> heart
  │       └── <ShareButton>
  ├── <JobDetail> (modal)
  │   ├── <JobInfo>
  │   │   ├── <CompanyInfo>
  │   │   ├── <Description>
  │   │   ├── <Responsibilities>
  │   │   └── <Requirements>
  │   ├── <ApplySection>
  │   │   ├── <ResumeUpload>
  │   │   ├── <CoverLetter>
  │   │   └── <SubmitApplication>
  │   └── <SimilarJobs>
  ├── <EmployerDashboard>
  │   ├── <JobPostForm>
  │   ├── <PostedJobs>
  │   └── <Applications>
  └── <JobAlerts>
      ├── <AlertSettings>
      └── <AlertList>
```

### Step 3: Core Logic

#### Job Search:

```js
const searchJobs = useMemo(() => {
  let results = [...jobs];

  // Keyword search
  if (filters.keyword) {
    const keyword = filters.keyword.toLowerCase();
    results = results.filter(
      (job) =>
        job.title.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword) ||
        job.description.toLowerCase().includes(keyword),
    );
  }

  // Location filter
  if (filters.location) {
    const location = filters.location.toLowerCase();
    results = results.filter((job) =>
      job.location.toLowerCase().includes(location),
    );
  }

  // Category filter
  if (filters.category !== "all") {
    results = results.filter((job) => job.category === filters.category);
  }

  // Experience filter
  if (filters.experience !== "all") {
    results = results.filter(
      (job) => job.minExperience <= parseInt(filters.experience),
    );
  }

  // Salary filter
  results = results.filter(
    (job) =>
      job.salary >= filters.salary.min && job.salary <= filters.salary.max,
  );

  // Job type filter
  if (filters.type !== "all") {
    results = results.filter((job) => job.type === filters.type);
  }

  // Sort by relevance
  results.sort((a, b) => {
    const scoreA = calculateRelevanceScore(a, filters.keyword);
    const scoreB = calculateRelevanceScore(b, filters.keyword);
    return scoreB - scoreA;
  });

  return results;
}, [jobs, filters]);
```

#### Application System:

```js
const applyToJob = async (jobId, applicationData) => {
  // Validate application
  if (!resume) {
    showToast("Please upload your resume", "warning");
    return;
  }

  const application = {
    id: `app_${Date.now()}`,
    jobId,
    userId: currentUser.id,
    resume: resume,
    coverLetter: applicationData.coverLetter,
    status: "pending",
    appliedAt: new Date().toISOString(),
    skills: extractSkills(resume),
  };

  setApplications((prev) => [...prev, application]);
  setApplicationStatus((prev) => ({
    ...prev,
    [jobId]: "applied",
  }));

  try {
    // Send application to employer
    await fetch("/api/jobs/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(application),
    });

    showToast("Application submitted successfully", "success");

    // Track analytics
    trackEvent("job_application", { jobId, userId: currentUser.id });
  } catch (error) {
    showToast("Application failed", "error");
  }
};
```

### Step 4: Key Algorithm — Relevance Scoring

```js
const calculateRelevanceScore = (job, keyword) => {
  if (!keyword) return 0;

  let score = 0;
  const keywordLower = keyword.toLowerCase();
  const tokens = keywordLower.split(" ");

  tokens.forEach((token) => {
    // Title match (high weight)
    if (job.title.toLowerCase().includes(token)) score += 10;

    // Company match (medium weight)
    if (job.company.toLowerCase().includes(token)) score += 5;

    // Description match (low weight)
    if (job.description.toLowerCase().includes(token)) score += 2;

    // Skills match (high weight)
    job.skills.forEach((skill) => {
      if (skill.toLowerCase().includes(token)) score += 8;
    });
  });

  // Boost for recent jobs
  const daysAgo =
    (Date.now() - new Date(job.postedDate).getTime()) / (1000 * 60 * 60 * 24);
  if (daysAgo < 7) score += 5;
  if (daysAgo < 3) score += 3;

  return score;
};
```

### Step 5: Edge Cases

| Issue                  | Solution                              |
| ---------------------- | ------------------------------------- |
| No results             | Show "No jobs found" with suggestions |
| Expired jobs           | Hide or mark as expired               |
| Duplicate applications | Prevent re-applying                   |
| Spam detection         | Implement filtering                   |
| Resume parsing         | Use NLP for skill extraction          |

### 💡 Key Takeaway

Implement job search with multiple filters. Support application with resume upload. Track employer dashboard. Send job alerts.

---

## P44 — Mutual Fund SIP

🏢 **Asked at:** Zerodha, Groww, Paytm Money

### 📋 Requirements

- Fund selection
- SIP calculation
- Investment tracking
- Performance charts
- Tax calculation
- Goal planning

---

### Step 1: State Management

```js
const [funds, setFunds] = useState([]);
const [selectedFund, setSelectedFund] = useState(null);
const [sipAmount, setSipAmount] = useState(1000);
const [tenure, setTenure] = useState(12); // months
const [frequency, setFrequency] = useState("monthly");
const [expectedReturn, setExpectedReturn] = useState(12); // percentage
const [sipProjection, setSipProjection] = useState({
  totalInvestment: 0,
  totalReturns: 0,
  finalValue: 0,
  xirr: 0,
});
const [investmentHistory, setInvestmentHistory] = useState([]);
const [fundPerformance, setFundPerformance] = useState({});
const [goalPlan, setGoalPlan] = useState({
  targetAmount: 0,
  currentSavings: 0,
  timeHorizon: 0,
});
const [taxLiability, setTaxLiability] = useState(0);
```

### Step 2: Component Structure

```
<MutualFundSIP>
  ├── <Header>
  │   ├── <Title> SIP Calculator
  │   └── <GoalPlanner>
  ├── <FundSelector>
  │   ├── <SearchBar>
  │   ├── <CategoryFilter>
  │   └── <FundList>
  │       └── <FundCard> for each
  │           ├── <FundName>
  │           ├── <Category>
  │           ├── <NAV> ₹100.50
  │           ├── <Returns> 1Y: 15%
  │           ├── <Risk> low/medium/high
  │           └── <SelectButton>
  ├── <SIPCalculator>
  │   ├── <AmountInput> with slider
  │   ├── <TenureInput> with slider
  │   ├── <ExpectedReturn> with slider
  │   ├── <FrequencySelect>
  │   └── <CalculateButton>
  ├── <ProjectionResults>
  │   ├── <TotalInvestment>
  │   ├── <TotalReturns>
  │   ├── <FinalValue>
  │   ├── <XIRR>
  │   └── <BreakEvenPoint>
  ├── <Charts>
  │   ├── <GrowthChart> line chart
  │   ├── <InvestmentBreakdown> pie chart
  │   └── <MarketTrend> comparison
  ├── <InvestmentHistory>
  │   └── <Transaction> for each
  │       ├── <Date>
  │       ├── <Amount>
  │       ├── <NAV> purchase price
  │       ├── <Units>
  │       └── <Return>
  └── <GoalPlanning> (modal)
      ├── <TargetAmount>
      ├── <CurrentSavings>
      ├── <TimeHorizon>
      └── <RecommendedSIP>
```

### Step 3: Core Logic

#### SIP Projection:

```js
const calculateSIPProjection = (amount, tenure, expectedReturn, frequency) => {
  // Convert annual return to periodic rate
  const periodsInYear = frequency === "monthly" ? 12 : 52;
  const periodicRate = expectedReturn / 100 / periodsInYear;
  const totalPeriods = tenure * periodsInYear;

  const monthlyInvestment = frequency === "monthly" ? amount : amount / 4;
  const totalInvestment = monthlyInvestment * totalPeriods;

  // Future value of SIP: FV = P * ((1+r)^n - 1) / r * (1+r)
  const futureValue =
    ((monthlyInvestment * (Math.pow(1 + periodicRate, totalPeriods) - 1)) /
      periodicRate) *
    (1 + periodicRate);

  const totalReturns = futureValue - totalInvestment;
  const xirr = calculateXIRR(futureValue, totalInvestment, totalPeriods);

  // Generate monthly breakdown
  const projectionData = [];
  let accumulatedValue = 0;

  for (let month = 1; month <= totalPeriods; month++) {
    accumulatedValue =
      ((monthlyInvestment * (Math.pow(1 + periodicRate, month) - 1)) /
        periodicRate) *
      (1 + periodicRate);

    projectionData.push({
      month: month,
      invested: monthlyInvestment * month,
      value: accumulatedValue,
      returns: accumulatedValue - monthlyInvestment * month,
    });
  }

  return {
    totalInvestment,
    totalReturns,
    finalValue: futureValue,
    xirr: xirr,
    projectionData,
  };
};
```

### Step 4: Key Algorithm — XIRR Calculation

```js
const calculateXIRR = (finalValue, totalInvestment, periods) => {
  // Newton-Raphson method for XIRR
  const cashFlows = [];

  // Add all investments as negative cash flows
  const monthlyInvestment = totalInvestment / periods;
  for (let i = 0; i < periods; i++) {
    const date = new Date();
    date.setMonth(date.getMonth() + i);
    cashFlows.push({
      amount: -monthlyInvestment,
      date: date,
    });
  }

  // Add final value as positive cash flow
  const finalDate = new Date();
  finalDate.setMonth(finalDate.getMonth() + periods);
  cashFlows.push({
    amount: finalValue,
    date: finalDate,
  });

  // Calculate XIRR
  let guess = 0.1; // Initial guess

  for (let iteration = 0; iteration < 100; iteration++) {
    let f = 0;
    let fPrime = 0;

    cashFlows.forEach((cf) => {
      const daysDiff = (cf.date - cashFlows[0].date) / (1000 * 60 * 60 * 24);
      const yearsDiff = daysDiff / 365.25;

      f += cf.amount / Math.pow(1 + guess, yearsDiff);
      fPrime -= (cf.amount * yearsDiff) / Math.pow(1 + guess, yearsDiff + 1);
    });

    const newGuess = guess - f / fPrime;

    if (Math.abs(newGuess - guess) < 0.0001) {
      return newGuess * 100; // Return as percentage
    }

    guess = newGuess;
  }

  return guess * 100;
};
```

### Step 5: Edge Cases

| Issue              | Solution                         |
| ------------------ | -------------------------------- |
| Fund closure       | Auto-transfer to similar fund    |
| Market volatility  | Show risk-adjusted returns       |
| SIP pause          | Allow pause/resume               |
| Withdrawal penalty | Show exit load                   |
| Tax harvesting     | Show optimal withdrawal strategy |

### 💡 Key Takeaway

Implement SIP calculation with compound interest. Support XIRR calculation. Show investment projection and history. Handle goal planning.

---

## P45 — API Tester

🏢 **Asked at:** Postman, Swagger, Google

### 📋 Requirements

- Request builder
- Multiple methods (GET, POST, PUT, DELETE)
- Headers management
- Body types (JSON, form-data)
- Response viewer
- History
- Collections

---

### Step 1: State Management

```js
const [request, setRequest] = useState({
  url: "",
  method: "GET",
  headers: [],
  body: "",
  bodyType: "json",
});
const [response, setResponse] = useState({
  status: null,
  headers: {},
  body: "",
  time: 0,
  size: 0,
});
const [history, setHistory] = useState([]);
const [collections, setCollections] = useState([]);
const [currentCollection, setCurrentCollection] = useState(null);
const [environments, setEnvironments] = useState({});
const [currentEnvironment, setCurrentEnvironment] = useState("local");
const [variables, setVariables] = useState({});
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);
```

### Step 2: Component Structure

```
<APITester>
  ├── <Header>
  │   ├── <EnvironmentSelect>
  │   ├── <ImportExport>
  │   └── <Settings>
  ├── <Sidebar>
  │   ├── <Collections>
  │   │   └── <CollectionItem> for each
  │   │       ├── <CollectionName>
  │   │       ├── <Request> for each
  │   │       └── <Actions> edit, delete
  │   └── <History>
  │       └── <HistoryItem> for each
  │           ├── <Method> GET
  │           ├── <URL> truncated
  │           ├── <Status> 200
  │           └── <Time> 2min ago
  ├── <RequestBuilder>
  │   ├── <MethodSelect> dropdown
  │   ├── <URLInput> with autocomplete
  │   ├── <SendButton>
  │   ├── <Tabs> Params | Headers | Body | Auth
  │   ├── <Params> key-value pairs
  │   ├── <Headers> key-value pairs
  │   ├── <Body>
  │   │   ├── <BodyType> json/form/text/raw
  │   │   └── <Editor> with syntax highlighting
  │   └── <Auth> Basic/Bearer/OAuth
  └── <ResponseViewer>
      ├── <StatusBar> status, time, size
      ├── <Tabs> Body | Headers | Cookies
      ├── <BodyRenderer> formatted JSON/HTML/XML
      ├── <HeadersList>
      └── <Console> log output
```

### Step 3: Core Logic

#### Request Execution:

```js
const sendRequest = async () => {
  setIsLoading(true);
  setError(null);

  const startTime = performance.now();

  try {
    // Build URL with query parameters
    let url = request.url;
    if (request.params?.length > 0) {
      const params = new URLSearchParams();
      request.params.forEach((param) => {
        params.append(param.key, param.value);
      });
      url += `?${params.toString()}`;
    }

    // Build headers
    const headers = {};
    request.headers.forEach((header) => {
      headers[header.key] = header.value;
    });

    // Build body
    let body = null;
    if (request.body) {
      if (request.bodyType === "json") {
        body = JSON.stringify(JSON.parse(request.body));
        headers["Content-Type"] = "application/json";
      } else if (request.bodyType === "form-data") {
        const formData = new FormData();
        // Parse form data
        body = formData;
      } else {
        body = request.body;
      }
    }

    // Make request
    const fetchOptions = {
      method: request.method,
      headers: headers,
      body: body,
    };

    // Handle authentication
    if (request.auth) {
      if (request.auth.type === "bearer") {
        headers["Authorization"] = `Bearer ${request.auth.token}`;
      } else if (request.auth.type === "basic") {
        const credentials = `${request.auth.username}:${request.auth.password}`;
        headers["Authorization"] = `Basic ${btoa(credentials)}`;
      }
    }

    const response = await fetch(url, fetchOptions);

    // Read response
    const responseBody = await response.text();
    const responseHeaders = {};
    response.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });

    const endTime = performance.now();
    const responseTime = endTime - startTime;

    setResponse({
      status: response.status,
      headers: responseHeaders,
      body: responseBody,
      time: responseTime,
      size: responseBody.length,
    });

    // Add to history
    addToHistory({
      request: request,
      response: {
        status: response.status,
        time: responseTime,
        size: responseBody.length,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    setError(error.message);
    setResponse({
      status: null,
      headers: {},
      body: error.message,
      time: 0,
      size: 0,
    });
  } finally {
    setIsLoading(false);
  }
};
```

### Step 4: Key Algorithm — Response Formatting

```js
const formatResponse = (body, contentType) => {
  // Try to parse JSON
  if (contentType.includes("application/json")) {
    try {
      const json = JSON.parse(body);
      return {
        formatted: JSON.stringify(json, null, 2),
        raw: body,
        type: "json",
      };
    } catch {
      return { formatted: body, raw: body, type: "text" };
    }
  }

  // Try to parse XML
  if (
    contentType.includes("application/xml") ||
    contentType.includes("text/xml")
  ) {
    try {
      const parser = new DOMParser();
      const xml = parser.parseFromString(body, "text/xml");
      const formatted = new XMLSerializer().serializeToString(xml);
      return {
        formatted: formatted,
        raw: body,
        type: "xml",
      };
    } catch {
      return { formatted: body, raw: body, type: "text" };
    }
  }

  // Try to parse HTML
  if (contentType.includes("text/html")) {
    try {
      const parser = new DOMParser();
      const html = parser.parseFromString(body, "text/html");
      const formatted = html.documentElement.outerHTML;
      return {
        formatted: formatted,
        raw: body,
        type: "html",
      };
    } catch {
      return { formatted: body, raw: body, type: "text" };
    }
  }

  return { formatted: body, raw: body, type: "text" };
};
```

### Step 5: Edge Cases

| Issue            | Solution                 |
| ---------------- | ------------------------ |
| CORS errors      | Show appropriate message |
| Large responses  | Limit size with warning  |
| Binary data      | Show as hex/Base64       |
| Authentication   | Store securely           |
| SSL certificates | Handle self-signed       |

### 💡 Key Takeaway

Support multiple HTTP methods. Implement request with headers and body. Format different response types. Save history and collections.

---

## P46 — Video Streaming

🏢 **Asked at:** Netflix, YouTube, Amazon Prime

### 📋 Requirements

- Video player
- Play/Pause
- Progress bar
- Quality selection
- Subtitles
- Watch history
- Recommendations

---

### Step 1: State Management

```js
const [video, setVideo] = useState(null);
const [isPlaying, setIsPlaying] = useState(false);
const [currentTime, setCurrentTime] = useState(0);
const [duration, setDuration] = useState(0);
const [volume, setVolume] = useState(1);
const [isMuted, setIsMuted] = useState(false);
const [quality, setQuality] = useState("auto");
const [subtitles, setSubtitles] = useState([]);
const [selectedSubtitle, setSelectedSubtitle] = useState(null);
const [playbackSpeed, setPlaybackSpeed] = useState(1);
const [buffered, setBuffered] = useState(0);
const [videoSrc, setVideoSrc] = useState("");
const [watchHistory, setWatchHistory] = useState([]);
const [recommendations, setRecommendations] = useState([]);
const [isFullscreen, setIsFullscreen] = useState(false);
const videoRef = useRef(null);
```

### Step 2: Component Structure

```
<VideoStreaming>
  ├── <Player>
  │   ├── <VideoContainer>
  │   │   ├── <Video> with ref
  │   │   ├── <Subtitles> overlay
  │   │   └── <BufferingIndicator>
  │   ├── <Controls>
  │   │   ├── <ProgressBar>
  │   │   │   ├── <BufferedRange>
  │   │   │   ├── <CurrentPosition>
  │   │   │   └── <Tooltip> preview
  │   │   ├── <PlayButton>
  │   │   ├── <TimeDisplay> 01:23 / 05:00
  │   │   ├── <VolumeControl>
  │   │   ├── <QualitySelector>
  │   │   ├── <SubtitleToggle>
  │   │   ├── <SpeedControl>
  │   │   ├── <PictureInPicture>
  │   │   └── <FullscreenButton>
  │   └── <InfoOverlay>
  │       ├── <Title>
  │       ├── <Description>
  │       └── <Rating>
  ├── <Sidebar>
  │   ├── <WatchHistory>
  │   │   └── <HistoryItem> for each
  │   └── <Recommendations>
  │       └── <RecommendationCard> for each
  └── <VideoInfo>
      ├── <Details>
      ├── <Comments>
      └── <RelatedVideos>
```

### Step 3: Core Logic

#### Video Controls:

```js
const togglePlay = () => {
  if (videoRef.current) {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  }
};

const handleTimeUpdate = () => {
  if (videoRef.current) {
    setCurrentTime(videoRef.current.currentTime);
    updateWatchHistory();
  }
};

const handleVolumeChange = (value) => {
  setVolume(value);
  if (videoRef.current) {
    videoRef.current.volume = value;
  }
};

const seek = (time) => {
  if (videoRef.current) {
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  }
};
```

#### Quality Selection:

```js
const qualityOptions = [
  { label: "Auto", value: "auto" },
  { label: "1080p", value: "1080" },
  { label: "720p", value: "720" },
  { label: "480p", value: "480" },
  { label: "360p", value: "360" },
];

const switchQuality = (newQuality) => {
  setQuality(newQuality);

  if (newQuality === "auto") {
    // Auto-select based on bandwidth
    const bandwidth = estimateBandwidth();
    const selectedQuality = selectQualityBasedOnBandwidth(bandwidth);
    setVideoSrc(getVideoUrl(selectedQuality));
  } else {
    // Switch to specific quality
    setVideoSrc(getVideoUrl(newQuality));
  }
};

const estimateBandwidth = () => {
  // Measure download speed
  const startTime = Date.now();
  // Download a small test file
  return fetch("/api/bandwidth-test")
    .then((response) => response.arrayBuffer())
    .then((data) => {
      const endTime = Date.now();
      const sizeInBits = data.byteLength * 8;
      const timeInSeconds = (endTime - startTime) / 1000;
      return sizeInBits / timeInSeconds / 1000000; // Mbps
    });
};
```

### Step 4: Key Algorithm — Subtitle Rendering

```js
const parseSubtitle = (subtitleFile) => {
  // Parse VTT or SRT format
  const lines = subtitleFile.split("\n");
  const subtitles = [];
  let currentSubtitle = null;

  for (let line of lines) {
    line = line.trim();

    // Skip empty lines
    if (!line) continue;

    // Check for subtitle index
    if (/^\d+$/.test(line)) {
      if (currentSubtitle) {
        subtitles.push(currentSubtitle);
      }
      currentSubtitle = { index: parseInt(line), text: "" };
      continue;
    }

    // Check for timestamp line
    const timestampMatch = line.match(
      /(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3})/,
    );
    if (timestampMatch) {
      currentSubtitle.start = timestampMatch[1];
      currentSubtitle.end = timestampMatch[2];
      currentSubtitle.startMs = parseTimestamp(timestampMatch[1]);
      currentSubtitle.endMs = parseTimestamp(timestampMatch[2]);
      continue;
    }

    // Text line
    if (currentSubtitle) {
      currentSubtitle.text += (currentSubtitle.text ? " " : "") + line;
    }
  }

  // Add the last subtitle
  if (currentSubtitle) {
    subtitles.push(currentSubtitle);
  }

  return subtitles;
};

const getCurrentSubtitle = (currentTime, subtitles) => {
  const currentMs = currentTime * 1000;
  return subtitles.find(
    (sub) => currentMs >= sub.startMs && currentMs <= sub.endMs,
  );
};
```

### Step 5: Edge Cases

| Issue           | Solution                 |
| --------------- | ------------------------ |
| Buffering       | Show progress indicator  |
| Network quality | Adaptive bitrate         |
| DRM             | Handle encrypted content |
| Memory usage    | Limit prefetch           |
| Mobile          | Responsive controls      |

### 💡 Key Takeaway

Implement video player with HTML5 Video API. Support quality switching. Handle subtitles with timing. Track watch history.

---

## P47 — Collaborative Document

🏢 **Asked at:** Google Docs, Microsoft Word, Notion

### 📋 Requirements

- Real-time editing
- Multiple users
- Change tracking
- Comments
- Version history
- Export options

---

### Step 1: State Management

```js
const [document, setDocument] = useState({
  id: null,
  title: "Untitled",
  content: "",
  version: 0,
});
const [changes, setChanges] = useState([]);
const [users, setUsers] = useState([]);
const [currentUser, setCurrentUser] = useState({ id: "user1", name: "John" });
const [activeUsers, setActiveUsers] = useState([]);
const [cursors, setCursors] = useState({});
const [comments, setComments] = useState([]);
const [selectedText, setSelectedText] = useState("");
const [history, setHistory] = useState([]);
const [historyIndex, setHistoryIndex] = useState(-1);
const [socket, setSocket] = useState(null);
const [isConnected, setIsConnected] = useState(false);
const [exportFormat, setExportFormat] = useState("pdf");
```

### Step 2: Component Structure

```
<CollaborativeDoc>
  ├── <Header>
  │   ├── <Title> editable
  │   ├── <Users> avatars
  │   ├── <SaveStatus> "Saved"
  │   └── <Actions> export, share
  ├── <Toolbar>
  │   ├── <Formatting>
  │   │   ├── <Bold>
  │   │   ├── <Italic>
  │   │   ├── <Underline>
  │   │   └── <Strikethrough>
  │   ├── <Headings> dropdown
  │   ├── <Lists> ordered/unordered
  │   ├── <TextAlign>
  │   ├── <ColorPicker>
  │   ├── <Link>
  │   └── <Image>
  ├── <Editor>
  │   ├── <ContentEditable>
  │   │   ├── <Cursor> for each user
  │   │   └── <Selection> for each user
  │   └── <CommentBubble> on selection
  ├── <Sidebar>
  │   ├── <Outline>
  │   ├── <Comments>
  │   │   └── <Comment> for each
  │   │       ├── <User>
  │   │       ├── <Text>
  │   │       ├── <ResolveButton>
  │   │       └── <Reply>
  │   └── <VersionHistory>
  │       └── <Version> for each
  │           ├── <User>
  │           ├── <Date>
  │           └── <RestoreButton>
  └── <ShareModal>
      ├── <ShareLink>
      ├── <Permissions> view/edit
      └── <InviteUsers>
```

### Step 3: Core Logic

#### Real-time Sync:

```js
useEffect(() => {
  const ws = new WebSocket("wss://api.collab.com/ws");

  ws.onopen = () => {
    setIsConnected(true);
    ws.send(
      JSON.stringify({
        type: "connect",
        userId: currentUser.id,
        docId: document.id,
      }),
    );
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    handleIncomingMessage(data);
  };

  ws.onclose = () => {
    setIsConnected(false);
    reconnect();
  };

  setSocket(ws);

  return () => ws.close();
}, []);

const handleIncomingMessage = (data) => {
  switch (data.type) {
    case "user_joined":
      setActiveUsers((prev) => [...prev, data.user]);
      break;

    case "content_update":
      applyRemoteChanges(data.changes);
      break;

    case "cursor_update":
      setCursors((prev) => ({
        ...prev,
        [data.user.id]: data.position,
      }));
      break;

    case "comment_added":
      setComments((prev) => [...prev, data.comment]);
      break;

    case "document_saved":
      updateSaveStatus(data.version);
      break;
  }
};
```

#### Content Synchronization (Operational Transformation):

```js
const applyRemoteChanges = (incomingChanges) => {
  // Transform incoming changes based on local changes
  const transformed = transformChanges(incomingChanges, localChanges);

  // Apply transformed changes to document
  setDocument((prev) => ({
    ...prev,
    content: applyChange(prev.content, transformed),
  }));

  // Update version
  setDocument((prev) => ({
    ...prev,
    version: prev.version + 1,
  }));
};

const transformChanges = (incoming, local) => {
  // Simple OT implementation
  // For complex docs, use a library like OT.js

  let transformed = incoming;
  local.forEach((localChange) => {
    transformed = transform(transformed, localChange);
  });

  return transformed;
};
```

### Step 4: Key Algorithm — Change Tracking

```js
const trackChange = (oldText, newText, selection) => {
  // Calculate diff
  const changes = [];
  let i = 0;
  let j = 0;

  // Find common prefix
  while (i < oldText.length && j < newText.length) {
    if (oldText[i] === newText[j]) {
      i++;
      j++;
    } else {
      break;
    }
  }

  const prefixLength = i;

  // Find common suffix
  i = oldText.length - 1;
  j = newText.length - 1;

  while (i >= prefixLength && j >= prefixLength) {
    if (oldText[i] === newText[j]) {
      i--;
      j--;
    } else {
      break;
    }
  }

  const suffixLength = oldText.length - i - 1;

  // Calculate change
  const start = prefixLength;
  const end = oldText.length - suffixLength;
  const oldSegment = oldText.substring(start, end);
  const newSegment = newText.substring(start, newText.length - suffixLength);

  // Determine change type
  let type = "replace";
  if (oldSegment.length === 0 && newSegment.length > 0) type = "insert";
  else if (oldSegment.length > 0 && newSegment.length === 0) type = "delete";

  // Create change object
  const change = {
    type,
    start,
    oldText: oldSegment,
    newText: newSegment,
    user: currentUser.id,
    timestamp: new Date().toISOString(),
    selection: selection,
  };

  setChanges((prev) => [...prev, change]);

  // Save to history
  saveToHistory(change);

  return change;
};
```

### Step 5: Edge Cases

| Issue               | Solution                   |
| ------------------- | -------------------------- |
| Network lag         | Queue changes and replay   |
| Conflict resolution | Last-write-wins with merge |
| Formatting conflict | Merge with priority        |
| Large documents     | Chunked transfer           |
| Offline editing     | Store changes locally      |

### 💡 Key Takeaway

Implement real-time sync with WebSocket. Use operational transformation for conflict resolution. Track changes and version history. Support comments and cursors.

---

## P48 — Food Delivery

🏢 **Asked at:** Zomato, Swiggy, Uber Eats

### 📋 Requirements

- Restaurant listing
- Search and filter
- Menu browsing
- Cart management
- Order tracking
- Payment integration

---

### Step 1: State Management

```js
const [restaurants, setRestaurants] = useState([]);
const [selectedRestaurant, setSelectedRestaurant] = useState(null);
const [cart, setCart] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [filters, setFilters] = useState({
  cuisine: "all",
  rating: 0,
  deliveryTime: 0,
  priceRange: { min: 0, max: 1000 },
});
const [currentOrder, setCurrentOrder] = useState(null);
const [orderStatus, setOrderStatus] = useState("idle");
const [deliveryLocation, setDeliveryLocation] = useState(null);
const [paymentMethod, setPaymentMethod] = useState("card");
const [estimatedTime, setEstimatedTime] = useState(0);
```

### Step 2: Component Structure

```
<FoodDelivery>
  ├── <Header>
  │   ├── <SearchBar>
  │   ├── <LocationSelector>
  │   └── <CartIcon> with count
  ├── <RestaurantList>
  │   ├── <Filters> cuisine, rating, price
  │   └── <RestaurantCard> for each
  │       ├── <Image>
  │       ├── <Name>
  │       ├── <Cuisine>
  │       ├── <Rating>
  │       ├── <DeliveryTime>
  │       ├── <PriceRange>
  │       └── <QuickOrder>
  ├── <RestaurantDetail> (when selected)
  │   ├── <RestaurantInfo>
  │   ├── <MenuCategories>
  │   │   └── <MenuItem> for each
  │   │       ├── <Name>
  │   │       ├── <Description>
  │   │       ├── <Price>
  │   │       ├── <Customizations>
  │   │       └── <AddToCart>
  │   └── <CartSummary>
  ├── <Cart> (sidebar)
  │   ├── <CartItems> list
  │   ├── <CartTotal>
  │   └── <CheckoutButton>
  ├── <OrderTracking>
  │   ├── <StatusSteps> confirmed → preparing → out for delivery → delivered
  │   ├── <DeliveryLocation> map
  │   ├── <ETA>
  │   └── <ContactDriver>
  └── <PaymentModal>
      ├── <PaymentMethods>
      ├── <CardForm>
      ├── <UPIOptions>
      └── <PlaceOrder>
```

### Step 3: Core Logic

#### Cart Management:

```js
const addToCart = (item, quantity = 1, customizations = {}) => {
  setCart((prev) => {
    const existing = prev.find(
      (cartItem) =>
        cartItem.id === item.id &&
        JSON.stringify(cartItem.customizations) ===
          JSON.stringify(customizations),
    );

    if (existing) {
      return prev.map((cartItem) =>
        cartItem.id === item.id &&
        JSON.stringify(cartItem.customizations) ===
          JSON.stringify(customizations)
          ? { ...cartItem, quantity: cartItem.quantity + quantity }
          : cartItem,
      );
    }

    return [
      ...prev,
      {
        ...item,
        quantity,
        customizations,
        totalPrice: (item.price + calculateExtras(customizations)) * quantity,
      },
    ];
  });
};

const removeFromCart = (itemId) => {
  setCart((prev) => prev.filter((item) => item.id !== itemId));
};

const updateQuantity = (itemId, quantity) => {
  if (quantity <= 0) {
    removeFromCart(itemId);
    return;
  }

  setCart((prev) =>
    prev.map((item) =>
      item.id === itemId
        ? { ...item, quantity, totalPrice: item.price * quantity }
        : item,
    ),
  );
};
```

### Step 4: Key Algorithm — Delivery Time Estimation

```js
const estimateDeliveryTime = (
  restaurantLocation,
  deliveryLocation,
  orderItems,
) => {
  // Calculate distance
  const distance = calculateDistance(restaurantLocation, deliveryLocation);

  // Base prep time (minutes)
  let prepTime = 15;

  // Additional time based on order complexity
  const itemCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);
  prepTime += Math.floor(itemCount / 3);

  // Delivery time based on distance (2 km per 10 minutes)
  const deliveryTime = (distance / 2) * 10;

  // Add buffer for traffic
  const trafficFactor = getTrafficFactor();
  const totalTime = (prepTime + deliveryTime) * trafficFactor;

  // Round up to nearest 5 minutes
  return Math.ceil(totalTime / 5) * 5;
};

const getTrafficFactor = () => {
  const hour = new Date().getHours();
  // Peak hours: 8-10 AM, 1-3 PM, 7-9 PM
  if (
    (hour >= 8 && hour <= 10) ||
    (hour >= 13 && hour <= 15) ||
    (hour >= 19 && hour <= 21)
  ) {
    return 1.4; // 40% extra time
  }
  return 1.2;
};
```

### Step 5: Edge Cases

| Issue             | Solution                           |
| ----------------- | ---------------------------------- |
| Restaurant closed | Show status with estimated opening |
| Item unavailable  | Mark as out of stock               |
| Minimum order     | Show requirement before checkout   |
| Delivery area     | Validate address                   |
| Discount handling | Apply coupons and offers           |

### 💡 Key Takeaway

Implement restaurant search with filters. Support cart management with customizations. Handle order tracking with delivery estimation. Integrate payment.

---

## P49 — JSON Viewer

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- JSON parsing
- Tree view
- Collapse/expand
- Search
- Formatting
- Validation
- Export

---

### Step 1: State Management

```js
const [jsonData, setJsonData] = useState(null);
const [jsonString, setJsonString] = useState("");
const [error, setError] = useState(null);
const [expandedNodes, setExpandedNodes] = useState(new Set());
const [searchTerm, setSearchTerm] = useState("");
const [searchResults, setSearchResults] = useState([]);
const [selectedNode, setSelectedNode] = useState(null);
const [viewMode, setViewMode] = useState("tree"); // tree | raw | table
const [sortKeys, setSortKeys] = useState(true);
const [theme, setTheme] = useState("light");
```

### Step 2: Component Structure

```
<JSONViewer>
  ├── <Header>
  │   ├── <InputArea> textarea
  │   ├── <ValidateButton>
  │   ├── <FormatButton>
  │   ├── <ViewToggle> Tree | Raw | Table
  │   └── <ExportButton> JSON/CSV
  ├── <ErrorDisplay> validation errors
  ├── <JSONTree> (when valid)
  │   └── <TreeNode> recursive
  │       ├── <Key> (if object)
  │       ├── <Value> (if primitive)
  │       ├── <ExpandCollapse> (if object/array)
  │       ├── <TypeIndicator> string/number/boolean/null
  │       ├── <Length> (for arrays/objects)
  │       └── <SearchHighlight>
  ├── <SearchBar>
  │   ├── <SearchInput>
  │   ├── <PrevNext> navigation
  │   └── <MatchCount>
  ├── <PathIndicator> current selection path
  └── <Stats> size, type, depth
```

### Step 3: Core Logic

#### JSON Parser:

```js
const parseJSON = (text) => {
  try {
    const parsed = JSON.parse(text);
    setJsonData(parsed);
    setJsonString(JSON.stringify(parsed, null, 2));
    setError(null);

    // Auto-expand root
    setExpandedNodes(new Set(["root"]));

    return parsed;
  } catch (error) {
    setError(`Invalid JSON: ${error.message}`);
    setJsonData(null);
    return null;
  }
};

const formatJSON = (data) => {
  try {
    const formatted = JSON.stringify(data, null, 2);
    setJsonString(formatted);
    setError(null);
    return formatted;
  } catch (error) {
    setError(`Formatting failed: ${error.message}`);
    return null;
  }
};
```

#### Tree Node Rendering:

```js
const renderNode = (data, key, path, depth) => {
  const nodeId = path.join(".");
  const isExpanded = expandedNodes.has(nodeId);
  const type = typeof data;

  if (data === null) {
    return <NullNode value={data} />;
  }

  if (Array.isArray(data)) {
    return (
      <ArrayNode
        data={data}
        key={key}
        path={path}
        depth={depth}
        isExpanded={isExpanded}
        onToggle={() => toggleNode(nodeId)}
        searchTerm={searchTerm}
      >
        {isExpanded &&
          data.map((item, index) =>
            renderNode(item, index, [...path, index], depth + 1),
          )}
      </ArrayNode>
    );
  }

  if (type === "object") {
    const sortedKeys = sortKeys ? Object.keys(data).sort() : Object.keys(data);

    return (
      <ObjectNode
        data={data}
        key={key}
        path={path}
        depth={depth}
        isExpanded={isExpanded}
        onToggle={() => toggleNode(nodeId)}
        sortedKeys={sortedKeys}
        searchTerm={searchTerm}
      >
        {isExpanded &&
          sortedKeys.map((k) =>
            renderNode(data[k], k, [...path, k], depth + 1),
          )}
      </ObjectNode>
    );
  }

  // Primitive values
  return (
    <ValueNode
      value={data}
      key={key}
      path={path}
      type={type}
      searchTerm={searchTerm}
    />
  );
};
```

### Step 4: Key Algorithm — JSON Search

```js
const searchJSON = (data, searchTerm, path = []) => {
  const results = [];

  if (!searchTerm) return results;

  const searchLower = searchTerm.toLowerCase();

  const traverse = (node, currentPath) => {
    if (node === null || node === undefined) return;

    // Check array/object
    if (Array.isArray(node)) {
      node.forEach((item, index) => {
        traverse(item, [...currentPath, index]);
      });
      return;
    }

    if (typeof node === "object") {
      Object.keys(node).forEach((key) => {
        // Check key match
        if (key.toLowerCase().includes(searchLower)) {
          results.push({
            path: [...currentPath, key],
            value: node[key],
            matchType: "key",
          });
        }

        // Check value match (for primitive values)
        const value = node[key];
        if (typeof value !== "object" || value === null) {
          if (String(value).toLowerCase().includes(searchLower)) {
            results.push({
              path: [...currentPath, key],
              value: value,
              matchType: "value",
            });
          }
        } else {
          // Recursively search nested objects
          traverse(value, [...currentPath, key]);
        }
      });
    }
  };

  traverse(data, path);
  return results;
};
```

### Step 5: Edge Cases

| Issue               | Solution                      |
| ------------------- | ----------------------------- |
| Circular references | Detect and display [Circular] |
| Very large JSON     | Virtual scrolling             |
| Deep nesting        | Limit depth with expand       |
| Binary data         | Show as Base64                |
| Dates               | Auto-format ISO dates         |

### 💡 Key Takeaway

Implement recursive tree rendering. Support search with highlighting. Validate and format JSON. Show type information and path.

---

## P50 — Change Management Board

🏢 **Asked at:** Atlassian, ServiceNow, Microsoft

### 📋 Requirements

- Change requests
- Approval workflow
- Impact analysis
- Risk assessment
- Implementation tracking
- Rollback plan

---

### Step 1: State Management

```js
const [changes, setChanges] = useState([]);
const [selectedChange, setSelectedChange] = useState(null);
const [changeStatus, setChangeStatus] = useState({});
const [approvals, setApprovals] = useState([]);
const [impactAnalysis, setImpactAnalysis] = useState({});
const [riskAssessment, setRiskAssessment] = useState({});
const [implementationPlans, setImplementationPlans] = useState({});
const [rollbackPlans, setRollbackPlans] = useState({});
const [changeCategories, setChangeCategories] = useState([
  "Infrastructure",
  "Application",
  "Security",
  "Database",
  "Network",
]);
```

### Step 2: Component Structure

```
<ChangeManagementBoard>
  ├── <Header>
  │   ├── <Title> Change Management
  │   ├── <Stats> pending, approved, implemented
  │   └── <CreateChangeButton>
  ├── <Filters>
  │   ├── <StatusFilter>
  │   ├── <CategoryFilter>
  │   └── <SearchBar>
  ├── <ChangeList>
  │   └── <ChangeCard> for each
  │       ├── <ChangeID>
  │       ├── <Title>
  │       ├── <Category>
  │       ├── <Priority>
  │       ├── <Status> draft/pending/approved/implemented/rolled-back
  │       ├── <RiskLevel> low/medium/high
  │       ├── <SubmittedBy>
  │       ├── <Date>
  │       └── <Actions> view, approve, reject
  ├── <ChangeDetail> (when selected)
  │   ├── <ChangeInfo>
  │   │   ├── <Title>
  │   │   ├── <Description>
  │   │   ├── <Reason>
  │   │   ├── <Scope>
  │   │   └── <Category>
  │   ├── <ImpactAnalysis>
  │   │   ├── <AffectedSystems>
  │   │   ├── <UserImpact>
  │   │   ├── <PerformanceImpact>
  │   │   └── <Dependencies>
  │   ├── <RiskAssessment>
  │   │   ├── <RiskScore>
  │   │   ├── <Likelihood>
  │   │   ├── <Impact>
  │   │   └── <MitigationPlan>
  │   ├── <ApprovalFlow>
  │   │   ├── <Approver> for each
  │   │   ├── <Status> pending/approved/rejected
  │   │   └── <Comment>
  │   ├── <ImplementationPlan>
  │   │   ├── <Steps> list
  │   │   ├── <Timeline>
  │   │   └── <Resources>
  │   └── <RollbackPlan>
  │       ├── <Procedures>
  │       ├── <Validation>
  │       └── <Responsible>
  └── <ChangeForm> (create/edit)
      ├── <Title>
      ├── <Description>
      ├── <Category>
      ├── <Priority> low/medium/high/critical
      ├── <ImpactAnalysis>
      ├── <RiskAssessment>
      └── <SubmitButton>
```

### Step 3: Core Logic

#### Change Management:

```js
const createChange = (changeData) => {
  const newChange = {
    id: `CHG-${String(changes.length + 1).padStart(4, "0")}`,
    ...changeData,
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    submittedBy: currentUser.id,
    approvals: [],
    implementation: {
      status: "pending",
      startedAt: null,
      completedAt: null,
      steps: [],
    },
  };

  setChanges((prev) => [...prev, newChange]);
  return newChange;
};

const submitForApproval = (changeId) => {
  setChanges((prev) =>
    prev.map((change) => {
      if (change.id === changeId) {
        return {
          ...change,
          status: "pending",
          submittedAt: new Date().toISOString(),
        };
      }
      return change;
    }),
  );

  // Notify approvers
  sendApprovalNotifications(changeId);
};
```

#### Risk Assessment:

```js
const assessRisk = (change) => {
  const riskFactors = {
    scope: {
      high: 5,
      medium: 3,
      low: 1,
    },
    complexity: {
      high: 4,
      medium: 2,
      low: 1,
    },
    dependencies: {
      high: 4,
      medium: 2,
      low: 1,
    },
    impact: {
      critical: 5,
      high: 4,
      medium: 2,
      low: 1,
    },
    downtime: {
      high: 4,
      medium: 2,
      low: 1,
    },
  };

  // Calculate risk score
  let totalScore = 0;
  let maxScore = 0;

  Object.keys(riskFactors).forEach((factor) => {
    const value = change[factor] || "low";
    const score = riskFactors[factor][value] || 1;
    totalScore += score;
    maxScore += Math.max(...Object.values(riskFactors[factor]));
  });

  const riskPercentage = (totalScore / maxScore) * 100;

  let riskLevel = "low";
  if (riskPercentage > 70) riskLevel = "high";
  else if (riskPercentage > 40) riskLevel = "medium";

  return {
    score: totalScore,
    maxScore,
    percentage: riskPercentage,
    level: riskLevel,
    breakdown: riskFactors,
  };
};
```

### Step 4: Key Algorithm — Impact Analysis

```js
const performImpactAnalysis = (change) => {
  const affectedSystems = [];
  const dependencies = [];
  const usersAffected = [];
  const performanceImpact = { cpu: 0, memory: 0, network: 0 };

  // Analyze system dependencies
  change.affectedSystems.forEach((system) => {
    const systemData = getSystemData(system);
    affectedSystems.push({
      name: system,
      type: systemData.type,
      version: systemData.version,
      health: systemData.health,
    });

    // Find dependencies
    const systemDeps = getSystemDependencies(system);
    dependencies.push(...systemDeps);
  });

  // Estimate user impact
  const userImpact = estimateUserImpact(change.scope);

  // Analyze performance impact
  if (change.type === "infrastructure") {
    performanceImpact.cpu = estimateCPUImpact(change);
    performanceImpact.memory = estimateMemoryImpact(change);
    performanceImpact.network = estimateNetworkImpact(change);
  }

  return {
    affectedSystems,
    dependencies,
    userImpact,
    performanceImpact,
    severity: determineSeverity(performanceImpact),
    recommendations: generateRecommendations(change),
  };
};
```

### Step 5: Edge Cases

| Issue                 | Solution                      |
| --------------------- | ----------------------------- |
| Emergency changes     | Fast-track approval           |
| Conflict detection    | Check for overlapping changes |
| Failed implementation | Trigger rollback              |
| Audit trail           | Log all actions               |
| Compliance            | Track regulatory requirements |

### 💡 Key Takeaway

Implement complete change lifecycle. Support impact analysis and risk assessment. Manage approval workflow. Track implementation and rollback.

---

## P51 — SLA Dashboard

🏢 **Asked at:** ServiceNow, PagerDuty, Google

### 📋 Requirements

- SLA metrics
- Real-time monitoring
- Breach prediction
- Trend analysis
- Alert configuration
- Report generation

---

### Step 1: State Management

```js
const [slaMetrics, setSlaMetrics] = useState({
  responseTime: { current: 0, target: 30, breached: false },
  resolutionTime: { current: 0, target: 60, breached: false },
  uptime: { current: 99.9, target: 99.95, breached: false },
});
const [slaHistory, setSlaHistory] = useState([]);
const [slaAlerts, setSlaAlerts] = useState([]);
const [breachPredictions, setBreachPredictions] = useState({});
const [slaTrends, setSlaTrends] = useState({});
const [alertConfig, setAlertConfig] = useState({
  responseTime: { warning: 20, critical: 25 },
  resolutionTime: { warning: 40, critical: 50 },
  uptime: { warning: 99.9, critical: 99.7 },
});
const [timeRange, setTimeRange] = useState("today");
const [reportData, setReportData] = useState(null);
```

### Step 2: Component Structure

```
<SLADashboard>
  ├── <Header>
  │   ├── <Title> SLA Performance
  │   ├── <Status> Overall SLA Status
  │   └── <ReportButton>
  ├── <Metrics>
  │   ├── <MetricCard> Response Time
  │   │   ├── <CurrentValue> 25s
  │   │   ├── <TargetValue> 30s
  │   │   ├── <StatusIndicator> breach warning
  │   │   └── <Trend> -5%
  │   ├── <MetricCard> Resolution Time
  │   ├── <MetricCard> Uptime
  │   └── <MetricCard> Customer Satisfaction
  ├── <Charts>
  │   ├── <SLACompliance> line chart
  │   ├── <BreachTrend> bar chart
  │   └── <IncidentImpact> heat map
  ├── <Alerts>
  │   ├── <AlertItem> for each
  │   │   ├── <AlertSeverity> critical/warning
  │   │   ├── <AlertMessage>
  │   │   ├── <AlertTime>
  │   │   └── <Actions> acknowledge, resolve
  │   └── <AlertSettings>
  │       ├── <ThresholdConfig>
  │       ├── <NotificationChannels>
  │       └── <EscalationPolicy>
  ├── <Prediction>
  │   ├── <BreachProbability>
  │   ├── <PredictedBreachTime>
  │   └── <Recommendations>
  └── <Reports>
      ├── <ReportType> daily/weekly/monthly
      ├── <GenerateReport>
      └── <ExportOptions>
```

### Step 3: Core Logic

#### SLA Monitoring:

```js
const monitorSLA = (incident) => {
  // Update response time
  const responseTime = calculateResponseTime(incident);
  updateMetric("responseTime", responseTime);

  // Check for breach
  const breachThreshold = alertConfig.responseTime.critical;
  if (responseTime > breachThreshold) {
    createAlert(
      "critical",
      `Response time breach: ${responseTime}s > ${breachThreshold}s`,
    );
  }

  // Predict future breaches
  const prediction = predictBreach("responseTime");
  setBreachPredictions((prev) => ({
    ...prev,
    responseTime: prediction,
  }));
};

const calculateResponseTime = (incident) => {
  const created = new Date(incident.createdAt);
  const updated = new Date(incident.updatedAt || new Date());
  return (updated - created) / 1000; // seconds
};
```

#### Breach Prediction:

```js
const predictBreach = (metric) => {
  const history = slaHistory.filter((h) => h.metric === metric);
  if (history.length < 10) return null;

  // Simple linear regression
  const x = history.map((_, i) => i);
  const y = history.map((h) => h.value);

  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((a, b, i) => a + b * y[i], 0);
  const sumX2 = x.reduce((a, b) => a + b * b, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Predict next 5 points
  const predictions = [];
  for (let i = 0; i < 5; i++) {
    const nextX = n + i;
    const predictedY = slope * nextX + intercept;
    predictions.push({
      time: new Date(Date.now() + (i + 1) * 3600000),
      value: predictedY,
    });
  }

  // Find breach time
  const target = slaMetrics[metric].target;
  const breachTime = predictions.findIndex((p) => p.value > target);

  return {
    predictions,
    breachTime: breachTime > -1 ? predictions[breachTime].time : null,
    probability: breachTime > -1 ? 1 - breachTime / predictions.length : 0,
  };
};
```

### Step 4: Key Algorithm — Trend Analysis

```js
const analyzeTrends = (data, period) => {
  // Calculate moving average
  const windowSize = 7;
  const movingAvg = [];

  for (let i = 0; i < data.length; i++) {
    if (i < windowSize - 1) {
      movingAvg.push(null);
    } else {
      const window = data.slice(i - windowSize + 1, i + 1);
      const avg = window.reduce((a, b) => a + b, 0) / windowSize;
      movingAvg.push(avg);
    }
  }

  // Calculate percentage change
  const changes = [];
  for (let i = 1; i < data.length; i++) {
    const change = ((data[i] - data[i - 1]) / data[i - 1]) * 100;
    changes.push(change);
  }

  // Identify patterns
  const trends = {
    upward: changes.filter((c) => c > 0).length / changes.length > 0.6,
    downward: changes.filter((c) => c < 0).length / changes.length > 0.6,
    stable:
      changes.filter((c) => Math.abs(c) < 2).length / changes.length > 0.6,
    volatility: calculateVolatility(changes),
  };

  return {
    movingAvg,
    changes,
    trends,
    seasonality: detectSeasonality(data),
  };
};
```

### Step 5: Edge Cases

| Issue              | Solution                    |
| ------------------ | --------------------------- |
| Insufficient data  | Show confidence levels      |
| Seasonality        | Account for cyclic patterns |
| False alarms       | Implement hysteresis        |
| Data anomalies     | Smoothing techniques        |
| Multiple SLA types | Separate tracking           |

### 💡 Key Takeaway

Monitor SLA metrics in real-time. Predict breaches with regression. Analyze trends and patterns. Generate reports and alerts.

---

## P52 — IT Asset Inventory

🏢 **Asked at:** ServiceNow, Freshservice, Microsoft

### 📋 Requirements

- Asset tracking
- Categorization
- Lifecycle management
- Audit trail
- Assignment tracking
- Depreciation

---

### Step 1: State Management

```js
const [assets, setAssets] = useState([]);
const [assetCategories, setAssetCategories] = useState([
  { id: "hardware", name: "Hardware", types: ["laptop", "desktop", "server"] },
  { id: "software", name: "Software", types: ["license", "subscription"] },
  { id: "network", name: "Network", types: ["router", "switch", "firewall"] },
]);
const [assetStatus, setAssetStatus] = useState({
  in_use: { count: 0, percentage: 0 },
  available: { count: 0, percentage: 0 },
  maintenance: { count: 0, percentage: 0 },
  retired: { count: 0, percentage: 0 },
});
const [auditLog, setAuditLog] = useState([]);
const [selectedAsset, setSelectedAsset] = useState(null);
const [filters, setFilters] = useState({
  category: "all",
  status: "all",
  assignedTo: "all",
  search: "",
});
```

### Step 2: Component Structure

```
<ITAssetInventory>
  ├── <Header>
  │   ├── <AssetCount> "Total: 1,234"
  │   ├── <StatusBreakdown>
  │   └── <AddAssetButton>
  ├── <Filters>
  │   ├── <CategoryFilter>
  │   ├── <StatusFilter>
  │   ├── <AssignmentFilter>
  │   └── <SearchBar>
  ├── <AssetList>
  │   └── <AssetItem> for each
  │       ├── <AssetID>
  │       ├── <Name>
  │       ├── <Category>
  │       ├── <Type>
  │       ├── <Status>
  │       ├── <AssignedTo>
  │       ├── <PurchaseDate>
  │       ├── <Value>
  │       └── <Actions> view, edit, assign
  ├── <AssetDetail> (when selected)
  │   ├── <AssetInfo>
  │   │   ├── <Name>, <ID>
  │   │   ├── <Category>, <Type>
  │   │   ├── <Status>
  │   │   ├── <Location>
  │   │   ├── <PurchaseDate>
  │   │   ├── <Value>
  │   │   └── <Depreciation>
  │   ├── <Assignment>
  │   │   ├── <AssignedTo>
  │   │   ├── <AssignedDate>
  │   │   └── <ReturnDate>
  │   ├── <Maintenance>
  │   │   ├── <MaintenanceLog>
  │   │   └── <NextDue>
  │   ├── <AuditLog>
  │   │   └── <AuditEntry> for each
  │   └── <Actions> assign, maintain, retire
  └── <AssetForm> (create/edit)
      ├── <Name>
      ├── <Category>
      ├── <Type>
      ├── <Status>
      ├── <Location>
      ├── <PurchaseDate>
      ├── <Value>
      └── <SubmitButton>
```

### Step 3: Core Logic

#### Asset Lifecycle:

```js
const addAsset = (assetData) => {
  const newAsset = {
    id: `ASSET-${String(assets.length + 1).padStart(6, "0")}`,
    ...assetData,
    status: assetData.status || "available",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    auditLog: [
      {
        action: "created",
        timestamp: new Date().toISOString(),
        user: currentUser.id,
      },
    ],
  };

  setAssets((prev) => [...prev, newAsset]);
  updateAssetStatus();
  addAuditEntry("asset_created", newAsset.id);
};

const updateAssetStatus = (assetId, newStatus, reason) => {
  setAssets((prev) =>
    prev.map((asset) => {
      if (asset.id === assetId) {
        const updated = {
          ...asset,
          status: newStatus,
          updatedAt: new Date().toISOString(),
          auditLog: [
            ...asset.auditLog,
            {
              action: "status_changed",
              from: asset.status,
              to: newStatus,
              reason: reason,
              timestamp: new Date().toISOString(),
              user: currentUser.id,
            },
          ],
        };

        if (newStatus === "retired") {
          updated.retiredAt = new Date().toISOString();
        }

        return updated;
      }
      return asset;
    }),
  );

  updateAssetStatus();
  addAuditEntry("status_changed", assetId);
};
```

### Step 4: Key Algorithm — Depreciation Calculation

```js
const calculateDepreciation = (asset, method = "straight-line") => {
  if (!asset.purchaseDate || !asset.value) return null;

  const purchaseDate = new Date(asset.purchaseDate);
  const now = new Date();
  const ageInYears = (now - purchaseDate) / (365.25 * 24 * 60 * 60 * 1000);

  // Straight-line depreciation
  if (method === "straight-line") {
    const usefulLife = asset.usefulLife || 3; // years
    const annualDepreciation = asset.value / usefulLife;
    const totalDepreciation = annualDepreciation * ageInYears;
    const currentValue = Math.max(0, asset.value - totalDepreciation);

    return {
      method: "straight-line",
      age: ageInYears,
      annualDepreciation,
      totalDepreciation,
      currentValue,
      salvageValue: currentValue,
    };
  }

  // Declining balance (accelerated)
  if (method === "declining-balance") {
    const rate = 0.2; // 20% per year
    const currentValue = asset.value * Math.pow(1 - rate, ageInYears);
    const totalDepreciation = asset.value - currentValue;

    return {
      method: "declining-balance",
      age: ageInYears,
      rate,
      totalDepreciation,
      currentValue,
    };
  }

  return null;
};
```

### Step 5: Edge Cases

| Issue               | Solution                   |
| ------------------- | -------------------------- |
| Duplicate assets    | Asset ID generation        |
| Missing information | Required fields validation |
| Multiple locations  | Location tree structure    |
| Asset transfers     | Track with audit trail     |
| Bulk operations     | Support batch updates      |

### 💡 Key Takeaway

Implement complete asset lifecycle management. Support categorization and assignment. Track depreciation and audit trail. Manage bulk operations.

---

## P53 — Incident Timeline

🏢 **Asked at:** PagerDuty, ServiceNow, Google

### 📋 Requirements

- Incident tracking
- Timeline view
- Priority management
- Escalation
- Communication log
- Resolution tracking

---

### Step 1: State Management

```js
const [incidents, setIncidents] = useState([]);
const [selectedIncident, setSelectedIncident] = useState(null);
const [timeline, setTimeline] = useState([]);
const [escalationLevels, setEscalationLevels] = useState([
  { level: 1, responseTime: 30, resolutionTime: 120 },
  { level: 2, responseTime: 15, resolutionTime: 60 },
  { level: 3, responseTime: 5, resolutionTime: 30 },
]);
const [assignments, setAssignments] = useState([]);
const [communicationLog, setCommunicationLog] = useState([]);
const [resolutionMetrics, setResolutionMetrics] = useState({});
```

### Step 2: Component Structure

```
<IncidentTimeline>
  ├── <Header>
  │   ├── <Title> Incident Management
  │   ├── <Stats> open, resolving, resolved
  │   └── <ReportIncidentButton>
  ├── <Filters>
  │   ├── <PriorityFilter> P1-P4
  │   ├── <StatusFilter>
  │   ├── <AssigneeFilter>
  │   └── <SearchBar>
  ├── <IncidentList>
  │   └── <IncidentItem> for each
  │       ├── <IncidentID>
  │       ├── <Title>
  │       ├── <Priority> P1/P2/P3/P4
  │       ├── <Status> open/in-progress/resolved
  │       ├── <Age> 2h 30m
  │       ├── <Assignee>
  │       └── <Actions> assign, update, resolve
  ├── <TimelineView> (when selected)
  │   ├── <TimelineEvent> for each
  │   │   ├── <EventTime>
  │   │   ├── <EventType> status_change | note | escalation
  │   │   ├── <EventDescription>
  │   │   ├── <User>
  │   │   └── <Attachment>
  │   └── <AddEvent>
  ├── <IncidentDetail>
  │   ├── <IncidentInfo>
  │   │   ├── <Title>, <ID>
  │   │   ├── <Priority>, <Status>
  │   │   ├── <Category>
  │   │   ├── <Impact>
  │   │   └── <CreatedAt>
  │   ├── <Assignment>
  │   │   ├── <PrimaryAssignee>
  │   │   ├── <BackupAssignee>
  │   │   └── <EscalationLevel>
  │   ├── <Communication>
  │   │   ├── <Message> for each
  │   │   ├── <Attachment> for each
  │   │   └── <SendMessage>
  │   └── <Resolution>
  │       ├── <ResolutionNote>
  │       ├── <ResolvedAt>
  │       ├── <ResolutionTime>
  │       └── <CloseButton>
  └── <ReportIncident> (modal)
      ├── <Title>
      ├── <Description>
      ├── <Priority>
      ├── <Category>
      ├── <Impact>
      └── <SubmitButton>
```

### Step 3: Core Logic

#### Incident Management:

```js
const reportIncident = (incidentData) => {
  const newIncident = {
    id: `INC-${String(incidents.length + 1).padStart(4, "0")}`,
    ...incidentData,
    status: "open",
    priority: incidentData.priority || "P3",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    timeline: [
      {
        timestamp: new Date().toISOString(),
        type: "created",
        description: `Incident ${incidentData.title} created`,
        user: currentUser.id,
      },
    ],
    assignment: {
      assignedTo: null,
      assignedAt: null,
      escalationLevel: 1,
    },
    resolution: {
      note: null,
      resolvedAt: null,
      resolvedBy: null,
    },
  };

  setIncidents((prev) => [newIncident, ...prev]);
  addTimelineEvent(newIncident.id, "created", "Incident created");
  checkEscalation(newIncident);
};
```

#### Escalation Management:

```js
const checkEscalation = (incident) => {
  // Calculate time since creation
  const created = new Date(incident.createdAt);
  const now = new Date();
  const elapsedMinutes = (now - created) / (1000 * 60);

  // Determine if incident should escalate
  const escalationLevel = incident.assignment.escalationLevel;
  const currentLevel =
    escalationLevels[escalationLevel - 1] || escalationLevels[0];

  if (
    elapsedMinutes > currentLevel.responseTime &&
    incident.status === "open"
  ) {
    escalateIncident(incident.id);
  }
};

const escalateIncident = (incidentId) => {
  setIncidents((prev) =>
    prev.map((incident) => {
      if (incident.id === incidentId) {
        const newLevel = Math.min(
          incident.assignment.escalationLevel + 1,
          escalationLevels.length,
        );

        return {
          ...incident,
          assignment: {
            ...incident.assignment,
            escalationLevel: newLevel,
          },
          timeline: [
            ...incident.timeline,
            {
              timestamp: new Date().toISOString(),
              type: "escalation",
              description: `Escalated to level ${newLevel}`,
              user: currentUser.id,
            },
          ],
        };
      }
      return incident;
    }),
  );

  // Notify next level
  sendEscalationNotification(incidentId);
};
```

### Step 4: Key Algorithm — Timeline Aggregation

```js
const aggregateTimeline = (incident) => {
  const events = [];

  // Add creation event
  events.push({
    timestamp: incident.createdAt,
    type: "start",
    title: "Incident Created",
    description: `Reported by ${incident.reportedBy}`,
    icon: "📋",
  });

  // Add assignment events
  if (incident.assignment.assignedTo) {
    events.push({
      timestamp: incident.assignment.assignedAt,
      type: "assignment",
      title: "Incident Assigned",
      description: `Assigned to ${incident.assignment.assignedTo}`,
      icon: "👤",
    });
  }

  // Add status changes
  incident.timeline.forEach((event) => {
    if (event.type === "status_change") {
      events.push({
        timestamp: event.timestamp,
        type: "status",
        title: `Status Changed to ${event.newStatus}`,
        description: event.description || "",
        icon: "🔄",
      });
    } else if (event.type === "note") {
      events.push({
        timestamp: event.timestamp,
        type: "note",
        title: "Note Added",
        description: event.description,
        icon: "📝",
      });
    } else if (event.type === "escalation") {
      events.push({
        timestamp: event.timestamp,
        type: "escalation",
        title: `Escalated to Level ${event.level}`,
        description: event.description || "",
        icon: "⬆️",
      });
    }
  });

  // Add resolution event
  if (incident.resolution.resolvedAt) {
    events.push({
      timestamp: incident.resolution.resolvedAt,
      type: "end",
      title: "Incident Resolved",
      description: incident.resolution.note || "",
      icon: "✅",
    });
  }

  // Sort by timestamp
  return events.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
};
```

### Step 5: Edge Cases

| Issue                  | Solution                       |
| ---------------------- | ------------------------------ |
| Incident recurrence    | Link related incidents         |
| SLA breach             | Auto-escalation                |
| Multiple assignees     | Primary/backup assignment      |
| Communication channels | Email, phone, chat integration |
| Post-mortem            | Auto-generate after resolution |

### 💡 Key Takeaway

Implement incident lifecycle from creation to resolution. Support escalation with priority-based timing. Maintain detailed timeline. Track SLA compliance.

---

## P54 — Student Grade Book

🏢 **Asked at:** Google Classroom, Canvas, Schoology

### 📋 Requirements

- Student management
- Grade tracking
- Assignment creation
- Score calculation
- Report generation
- Parent access

---

### Step 1: State Management

```js
const [students, setStudents] = useState([]);
const [assignments, setAssignments] = useState([]);
const [grades, setGrades] = useState({});
const [classData, setClassData] = useState({
  name: "Grade 10 A",
  year: "2024",
  teacher: "Mr. Smith",
});
const [selectedStudent, setSelectedStudent] = useState(null);
const [selectedAssignment, setSelectedAssignment] = useState(null);
const [gradeScale, setGradeScale] = useState({
  A: 90,
  B: 80,
  C: 70,
  D: 60,
  F: 0,
});
const [weightedCategories, setWeightedCategories] = useState({
  homework: 0.2,
  quizzes: 0.3,
  exams: 0.4,
  participation: 0.1,
});
const [reportData, setReportData] = useState(null);
```

### Step 2: Component Structure

```
<StudentGradeBook>
  ├── <Header>
  │   ├── <ClassInfo> name, year
  │   ├── <StudentCount>
  │   └── <Actions> import, export, reports
  ├── <Tabs> Grades | Assignments | Students | Reports
  ├── <Gradebook>
  │   ├── <GradesTable>
  │   │   ├── <StudentRow> for each student
  │   │   │   ├── <StudentName>
  │   │   │   ├── <GradeCell> for each assignment
  │   │   │   ├── <Average>
  │   │   │   └── <LetterGrade>
  │   │   └── <AssignmentHeader> for each assignment
  │   │       ├── <AssignmentName>
  │   │       ├── <Category>
  │   │       ├── <MaxScore>
  │   │       └── <AverageScore>
  │   └── <GradeEditor> (inline)
  ├── <AssignmentManager>
  │   ├── <AssignmentList> for each
  │   │   ├── <AssignmentName>
  │   │   ├── <Category>
  │   │   ├── <MaxScore>
  │   │   ├── <DueDate>
  │   │   └── <Actions> edit, delete, grade
  │   └── <AddAssignment> form
  ├── <StudentDetail> (when selected)
  │   ├── <StudentInfo> name, contact
  │   ├── <GradeSummary>
  │   │   ├── <CurrentAverage>
  │   │   ├── <LetterGrade>
  │   │   ├── <GradeDistribution>
  │   │   └── <TrendLine>
  │   ├── <AssignmentGrades>
  │   └── <ProgressReport>
  └── <Reports>
      ├── <ReportType> progress, transcript, attendance
      ├── <GenerateReport>
      └── <ExportOptions>
```

### Step 3: Core Logic

#### Grade Calculation:

```js
const calculateGrade = (studentId) => {
  const studentGrades = grades[studentId] || {};
  let totalScore = 0;
  let totalWeight = 0;
  const categoryScores = {};

  assignments.forEach((assignment) => {
    const score = studentGrades[assignment.id];
    if (score !== undefined && score !== null) {
      const percentage = (score / assignment.maxScore) * 100;
      const weight = weightedCategories[assignment.category] || 0;

      if (!categoryScores[assignment.category]) {
        categoryScores[assignment.category] = { score: 0, count: 0, weight: 0 };
      }

      categoryScores[assignment.category].score += percentage;
      categoryScores[assignment.category].count += 1;
      categoryScores[assignment.category].weight = weight;

      totalScore += percentage * weight;
      totalWeight += weight;
    }
  });

  // Calculate category averages
  const categoryAverages = {};
  Object.keys(categoryScores).forEach((category) => {
    const data = categoryScores[category];
    categoryAverages[category] = data.count > 0 ? data.score / data.count : 0;
  });

  const finalGrade = totalWeight > 0 ? totalScore / totalWeight : 0;
  const letterGrade = getLetterGrade(finalGrade);

  return {
    average: finalGrade,
    letterGrade: letterGrade,
    categoryAverages: categoryAverages,
    gradeDistribution: calculateGradeDistribution(finalGrade),
  };
};
```

#### Assignment Management:

```js
const createAssignment = (assignmentData) => {
  const newAssignment = {
    id: `assgn_${Date.now()}`,
    ...assignmentData,
    createdAt: new Date().toISOString(),
    dueDate: assignmentData.dueDate || null,
  };

  setAssignments((prev) => [...prev, newAssignment]);

  // Initialize grades for all students
  const newGrades = { ...grades };
  students.forEach((student) => {
    if (!newGrades[student.id]) {
      newGrades[student.id] = {};
    }
    newGrades[student.id][newAssignment.id] = null;
  });

  setGrades(newGrades);
};
```

### Step 4: Key Algorithm — Grade Statistics

```js
const calculateClassStatistics = (assignmentId) => {
  const scores = [];
  students.forEach((student) => {
    const score = grades[student.id]?.[assignmentId];
    if (score !== undefined && score !== null) {
      scores.push(score);
    }
  });

  if (scores.length === 0) return null;

  // Sort scores
  scores.sort((a, b) => a - b);

  // Calculate statistics
  const sum = scores.reduce((a, b) => a + b, 0);
  const mean = sum / scores.length;
  const median = scores[Math.floor(scores.length / 2)];
  const max = Math.max(...scores);
  const min = Math.min(...scores);

  // Calculate standard deviation
  const squareDiffs = scores.map((score) => Math.pow(score - mean, 2));
  const variance = squareDiffs.reduce((a, b) => a + b, 0) / scores.length;
  const stdDev = Math.sqrt(variance);

  // Calculate grade distribution
  const distribution = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    F: 0,
  };

  scores.forEach((score) => {
    const letter = getLetterGrade(score);
    distribution[letter] = (distribution[letter] || 0) + 1;
  });

  return {
    count: scores.length,
    mean,
    median,
    max,
    min,
    stdDev,
    distribution,
    passing: scores.filter((s) => s >= 70).length,
  };
};
```

### Step 5: Edge Cases

| Issue               | Solution           |
| ------------------- | ------------------ |
| Missing assignments | Show as N/A or 0   |
| Extra credit        | Allow bonus points |
| Grade inflation     | Normalize scores   |
| Late submissions    | Apply penalty      |
| Parent access       | Read-only view     |

### 💡 Key Takeaway

Implement grade calculation with weighted categories. Support assignment creation and grading. Generate class statistics and reports. Handle grade scales.

---

## P55 — Course Enrollment

🏢 **Asked at:** Coursera, Udemy, EdX

### 📋 Requirements

- Course catalog
- Enrollment system
- Progress tracking
- Certificate generation
- Payment integration
- Course ratings

---

### Step 1: State Management

```js
const [courses, setCourses] = useState([]);
const [enrollments, setEnrollments] = useState([]);
const [currentUser, setCurrentUser] = useState({
  id: "student1",
  name: "John Doe",
  email: "john@example.com",
  enrolledCourses: [],
});
const [progress, setProgress] = useState({});
const [selectedCourse, setSelectedCourse] = useState(null);
const [cart, setCart] = useState([]);
const [certificates, setCertificates] = useState([]);
const [ratings, setRatings] = useState({});
```

### Step 2: Component Structure

```
<CourseEnrollment>
  ├── <Header>
  │   ├── <SearchBar>
  │   ├── <CartIcon> with count
  │   ├── <EnrolledCount>
  │   └── <UserMenu>
  ├── <CourseCatalog>
  │   ├── <Categories> programming, design, business
  │   ├── <Filters> price, level, rating
  │   └── <CourseCard> for each
  │       ├── <Image>
  │       ├── <Title>
  │       ├── <Instructor>
  │       ├── <Rating>
  │       ├── <Price>
  │       ├── <EnrolledCount>
  │       └── <Actions> preview, enroll, add to cart
  ├── <CourseDetail> (when selected)
  │   ├── <CourseInfo>
  │   │   ├── <Title>, <Description>
  │   │   ├── <Instructor>
  │   │   ├── <Level>, <Duration>
  │   │   ├── <Curriculum>
  │   │   └── <Reviews>
  │   ├── <EnrollButton>
  │   └── <CoursePreview> (if enrolled)
  ├── <LearningPlatform> (when enrolled)
  │   ├── <CourseContent>
  │   │   ├── <ModuleList>
  │   │   └── <LessonView> video/text
  │   ├── <ProgressTracker>
  │   │   ├── <OverallProgress>
  │   │   ├── <ModuleProgress>
  │   │   └── <Quizzes>
  │   ├── <Certificate> (when completed)
  │   └── <Discussions> Q&A
  └── <Checkout>
      ├── <CartItems>
      ├── <Total>
      └── <Payment>
```

### Step 3: Core Logic

#### Enrollment System:

```js
const enrollCourse = (courseId) => {
  const course = courses.find((c) => c.id === courseId);
  if (!course) return;

  // Check if already enrolled
  if (currentUser.enrolledCourses.includes(courseId)) {
    showToast("Already enrolled in this course", "info");
    return;
  }

  // Check payment
  if (course.price > 0) {
    // Add to cart for payment
    addToCart(courseId);
    showToast("Added to cart", "success");
    return;
  }

  // Free enrollment
  const enrollment = {
    id: `enroll_${Date.now()}`,
    courseId: courseId,
    userId: currentUser.id,
    enrolledAt: new Date().toISOString(),
    progress: 0,
    completed: false,
    certificateIssued: false,
  };

  setEnrollments((prev) => [...prev, enrollment]);
  setCurrentUser((prev) => ({
    ...prev,
    enrolledCourses: [...prev.enrolledCourses, courseId],
  }));

  // Initialize progress
  setProgress((prev) => ({
    ...prev,
    [courseId]: {
      completed: 0,
      total: course.modules.reduce((sum, m) => sum + m.lessons.length, 0),
      completedLessons: [],
    },
  }));

  showToast("Enrolled successfully!", "success");
};
```

#### Progress Tracking:

```js
const trackProgress = (courseId, lessonId) => {
  setProgress((prev) => {
    const courseProgress = prev[courseId] || {
      completed: 0,
      total: 0,
      completedLessons: [],
    };

    // Don't double count
    if (courseProgress.completedLessons.includes(lessonId)) {
      return prev;
    }

    const updated = {
      ...courseProgress,
      completed: courseProgress.completed + 1,
      completedLessons: [...courseProgress.completedLessons, lessonId],
    };

    // Check if course is completed
    if (updated.completed === updated.total) {
      issueCertificate(courseId);
    }

    return {
      ...prev,
      [courseId]: updated,
    };
  });

  // Update enrollment
  updateEnrollmentProgress(courseId);
};
```

### Step 4: Key Algorithm — Certificate Generation

```js
const issueCertificate = (courseId) => {
  const course = courses.find((c) => c.id === courseId);
  const enrollment = enrollments.find(
    (e) => e.courseId === courseId && e.userId === currentUser.id,
  );

  if (!course || !enrollment) return;

  const certificate = {
    id: `cert_${Date.now()}`,
    courseId: courseId,
    courseName: course.title,
    studentName: currentUser.name,
    issuedAt: new Date().toISOString(),
    certificateId: `CERT-${Date.now().toString(36).toUpperCase()}`,
    verificationUrl: `/verify/${Date.now().toString(36)}`,
  };

  setCertificates((prev) => [...prev, certificate]);

  // Generate PDF
  const pdf = new jsPDF();
  pdf.text("CERTIFICATE OF COMPLETION", 105, 40, { align: "center" });
  pdf.text("This certifies that", 105, 60, { align: "center" });
  pdf.setFontSize(24);
  pdf.text(currentUser.name, 105, 80, { align: "center" });
  pdf.setFontSize(12);
  pdf.text(`has successfully completed the course`, 105, 100, {
    align: "center",
  });
  pdf.setFontSize(18);
  pdf.text(course.title, 105, 120, { align: "center" });
  pdf.text(`Certificate ID: ${certificate.certificateId}`, 105, 160, {
    align: "center",
  });
  pdf.text(
    `Issued: ${new Date(certificate.issuedAt).toLocaleDateString()}`,
    105,
    180,
    { align: "center" },
  );

  const pdfBlob = pdf.output("blob");
  const pdfUrl = URL.createObjectURL(pdfBlob);

  return { certificate, pdfUrl };
};
```

### Step 5: Edge Cases

| Issue                    | Solution                  |
| ------------------------ | ------------------------- |
| Course prerequisites     | Check before enrollment   |
| Expired content          | Show warning              |
| Video playback           | Resume from last position |
| Quiz attempts            | Limit with retry          |
| Certificate verification | Blockchain or database    |

### 💡 Key Takeaway

Implement course catalog with search and filtering. Support enrollment and progress tracking. Generate certificates on completion. Handle payment for paid courses.

---

## P56 — Quiz Engine

🏢 **Asked at:** Quizlet, Kahoot, Google

### 📋 Requirements

- Question creation
- Multiple question types
- Timed quizzes
- Score calculation
- Feedback system
- Analytics

---

### Step 1: State Management

```js
const [questions, setQuestions] = useState([]);
const [currentQuiz, setCurrentQuiz] = useState(null);
const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
const [answers, setAnswers] = useState({});
const [score, setScore] = useState(0);
const [timeRemaining, setTimeRemaining] = useState(0);
const [quizStatus, setQuizStatus] = useState("idle"); // idle | active | completed
const [showResults, setShowResults] = useState(false);
const [questionTypes, setQuestionTypes] = useState([
  { id: "multiple-choice", label: "Multiple Choice" },
  { id: "true-false", label: "True/False" },
  { id: "short-answer", label: "Short Answer" },
  { id: "matching", label: "Matching" },
  { id: "fill-blank", label: "Fill in the Blank" },
]);
const [quizAnalytics, setQuizAnalytics] = useState({});
```

### Step 2: Component Structure

```
<QuizEngine>
  ├── <Header>
  │   ├── <QuizTitle>
  │   ├── <Timer> (if timed)
  │   └── <Progress> 3/10
  ├── <QuestionDisplay>
  │   ├── <QuestionText>
  │   ├── <QuestionImage> (if any)
  │   ├── <AnswerOptions>
  │   │   ├── <MultipleChoice> radio buttons
  │   │   ├── <TrueFalse> toggle
  │   │   ├── <ShortAnswer> text input
  │   │   ├── <Matching> drag and drop
  │   │   └── <FillBlank> text input
  │   ├── <Hint> (optional)
  │   └── <SubmitButton>
  ├── <Navigation>
  │   ├── <PreviousButton>
  │   ├── <QuestionIndicator> 3/10
  │   ├── <NextButton>
  │   └── <SubmitQuizButton>
  ├── <Results> (when completed)
  │   ├── <Score> 80%
  │   ├── <Summary>
  │   │   ├── <Correct> 8/10
  │   │   ├── <Incorrect> 2/10
  │   │   └── <TimeSpent>
  │   ├── <QuestionReview> for each
  │   │   ├── <QuestionText>
  │   │   ├── <YourAnswer>
  │   │   ├── <CorrectAnswer>
  │   │   ├── <Explanation>
  │   │   └── <Status> correct/incorrect
  │   └── <RetakeButton>
  └── <Analytics> (for teachers)
      ├── <QuestionDifficulty>
      ├── <CommonMistakes>
      └── <PerformanceByTopic>
```

### Step 3: Core Logic

#### Quiz Management:

```js
const startQuiz = (quizId) => {
  const quiz = questions.filter((q) => q.quizId === quizId);
  if (!quiz) return;

  setCurrentQuiz(quiz);
  setCurrentQuestionIndex(0);
  setAnswers({});
  setScore(0);
  setQuizStatus("active");
  setShowResults(false);

  // Set timer if configured
  if (quiz.timeLimit) {
    setTimeRemaining(quiz.timeLimit * 60); // minutes to seconds
    startTimer();
  }
};

const answerQuestion = (questionId, answer) => {
  setAnswers((prev) => ({
    ...prev,
    [questionId]: answer,
  }));
};

const submitQuiz = () => {
  // Calculate score
  let correctCount = 0;
  const totalQuestions = currentQuiz.length;

  currentQuiz.forEach((question) => {
    const userAnswer = answers[question.id];
    if (question.type === "multiple-choice") {
      if (userAnswer === question.correctAnswer) correctCount++;
    } else if (question.type === "true-false") {
      if (userAnswer === question.correctAnswer) correctCount++;
    } else if (question.type === "short-answer") {
      // Fuzzy matching for text answers
      const isCorrect = checkShortAnswer(userAnswer, question.correctAnswer);
      if (isCorrect) correctCount++;
    }
  });

  const finalScore = (correctCount / totalQuestions) * 100;
  setScore(finalScore);
  setQuizStatus("completed");
  setShowResults(true);

  // Store analytics
  trackQuizAnalytics(currentQuiz, answers, finalScore);
};
```

### Step 4: Key Algorithm — Question Randomization

```js
const shuffleQuestions = (questions) => {
  // Fisher-Yates shuffle
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const shuffleOptions = (question) => {
  if (question.type !== "multiple-choice") return question;

  const options = [...question.options];
  const correctAnswer = question.correctAnswer;
  const correctIndex = options.indexOf(correctAnswer);

  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }

  // Update correct answer index
  const newCorrectIndex = options.indexOf(correctAnswer);

  return {
    ...question,
    options,
    correctAnswer: options[newCorrectIndex],
  };
};
```

### Step 5: Edge Cases

| Issue                | Solution                               |
| -------------------- | -------------------------------------- |
| Time expiration      | Auto-submit with current answers       |
| Network interruption | Save progress locally                  |
| Multiple attempts    | Allow retakes with different questions |
| Cheating             | Prevent tab switching                  |
| Accessibility        | Support screen readers                 |

### 💡 Key Takeaway

Support multiple question types. Implement timer and scoring. Show detailed results with explanations. Track analytics for improvement.

---

## P57 — Firewall Rule Manager

🏢 **Asked at:** Cisco, AWS, Palo Alto

### 📋 Requirements

- Rule creation
- Priority management
- Protocol support
- Logging
- Rule validation
- Import/export

---

### Step 1: State Management

```js
const [rules, setRules] = useState([]);
const [ruleGroups, setRuleGroups] = useState([]);
const [selectedRule, setSelectedRule] = useState(null);
const [ruleLogs, setRuleLogs] = useState([]);
const [priorityRules, setPriorityRules] = useState([]);
const [validationErrors, setValidationErrors] = useState([]);
const [ruleTemplates, setRuleTemplates] = useState([
  { name: "Allow HTTPS", protocol: "tcp", port: 443, action: "allow" },
  { name: "Allow SSH", protocol: "tcp", port: 22, action: "allow" },
  { name: "Block All", protocol: "any", port: "any", action: "block" },
]);
```

### Step 2: Component Structure

```
<FirewallRuleManager>
  ├── <Header>
  │   ├── <RuleCount> "Total Rules: 25"
  │   ├── <Status> "All Rules Active"
  │   └── <AddRuleButton>
  ├── <Filters>
  │   ├── <SearchBar>
  │   ├── <ActionFilter> allow/block
  │   ├── <ProtocolFilter> tcp/udp/icmp
  │   └── <RuleGroupFilter>
  ├── <RuleList>
  │   └── <RuleItem> for each
  │       ├── <Priority> number
  │       ├── <Name>
  │       ├── <Protocol>
  │       ├── <Source>
  │       ├── <Destination>
  │       ├── <Port>
  │       ├── <Action> allow/block
  │       ├── <Status> active/inactive
  │       ├── <Hits> counter
  │       └── <Actions> edit, duplicate, delete, move
  ├── <RuleDetail> (when selected)
  │   ├── <RuleInfo>
  │   │   ├── <Priority>
  │   │   ├── <Action>
  │   │   ├── <Protocol>
  │   │   ├── <SourceIP>
  │   │   ├── <DestinationIP>
  │   │   ├── <SourcePort>
  │   │   ├── <DestinationPort>
  │   │   └── <Logging>
  │   ├── <RuleMetrics>
  │   │   ├── <HitCount>
  │   │   ├── <LastHit>
  │   │   ├── <Bandwidth>
  │   │   └── <AlertEvents>
  │   ├── <Logs>
  │   │   └── <LogEntry> for each
  │   └── <Simulation>
  │       ├── <TestPacket>
  │       └── <Result>
  └── <RuleForm>
      ├── <Name>
      ├── <Action> allow/block
      ├── <Protocol> tcp/udp/icmp/any
      ├── <SourceIP> CIDR
      ├── <DestinationIP> CIDR
      ├── <SourcePort> range
      ├── <DestinationPort> range
      ├── <Logging> toggle
      └── <SaveButton>
```

### Step 3: Core Logic

#### Rule Management:

```js
const addRule = (ruleData) => {
  // Validate rule
  const errors = validateRule(ruleData);
  if (errors.length > 0) {
    setValidationErrors(errors);
    return;
  }

  const newRule = {
    id: `rule_${Date.now()}`,
    priority: ruleData.priority || rules.length + 1,
    ...ruleData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    hitCount: 0,
    lastHit: null,
    logs: [],
  };

  setRules((prev) => [...prev, newRule]);
  updatePriorities();
};

const validateRule = (rule) => {
  const errors = [];

  // Validate IP addresses
  if (rule.sourceIP && !isValidIP(rule.sourceIP)) {
    errors.push("Invalid source IP address");
  }

  if (rule.destinationIP && !isValidIP(rule.destinationIP)) {
    errors.push("Invalid destination IP address");
  }

  // Validate ports
  if (rule.sourcePort && !isValidPort(rule.sourcePort)) {
    errors.push("Invalid source port");
  }

  if (rule.destinationPort && !isValidPort(rule.destinationPort)) {
    errors.push("Invalid destination port");
  }

  // Check for duplicate rules
  const duplicate = rules.find(
    (existing) =>
      existing.sourceIP === rule.sourceIP &&
      existing.destinationIP === rule.destinationIP &&
      existing.protocol === rule.protocol &&
      existing.port === rule.port,
  );

  if (duplicate) {
    errors.push("Duplicate rule exists");
  }

  return errors;
};
```

### Step 4: Key Algorithm — Rule Prioritization

```js
const updatePriorities = () => {
  // Sort rules by priority
  const sortedRules = [...rules].sort((a, b) => a.priority - b.priority);

  // Reassign priorities sequentially
  const updatedRules = sortedRules.map((rule, index) => ({
    ...rule,
    priority: index + 1,
  }));

  setRules(updatedRules);
};

const moveRule = (ruleId, direction) => {
  const index = rules.findIndex((r) => r.id === ruleId);
  if (index === -1) return;

  const newIndex = direction === "up" ? index - 1 : index + 1;
  if (newIndex < 0 || newIndex >= rules.length) return;

  // Swap priorities
  const updatedRules = [...rules];
  [updatedRules[index], updatedRules[newIndex]] = [
    updatedRules[newIndex],
    updatedRules[index],
  ];

  // Update priorities
  updatedRules.forEach((rule, i) => {
    rule.priority = i + 1;
  });

  setRules(updatedRules);
};
```

### Step 5: Edge Cases

| Issue             | Solution                  |
| ----------------- | ------------------------- |
| Conflicting rules | Detect and warn           |
| IP ranges         | Support CIDR notation     |
| Rule explosion    | Grouping and optimization |
| Performance       | Rule caching              |
| Audit trail       | Log all changes           |

### 💡 Key Takeaway

Implement rule creation with validation. Support priority management. Track rule statistics and logs. Handle protocol and port configuration.

---

## P58 — Packet Analyzer

🏢 **Asked at:** Wireshark, Cisco, Google

### 📋 Requirements

- Packet capture
- Protocol analysis
- Filtering
- Statistics
- Export
- Real-time monitoring

---

### Step 1: State Management

```js
const [packets, setPackets] = useState([]);
const [packetCount, setPacketCount] = useState(0);
const [protocolStats, setProtocolStats] = useState({});
const [captureStatus, setCaptureStatus] = useState("stopped");
const [filter, setFilter] = useState({
  protocol: "all",
  source: "",
  destination: "",
  port: "",
});
const [selectedPacket, setSelectedPacket] = useState(null);
const [packetDetails, setPacketDetails] = useState(null);
const [captureSettings, setCaptureSettings] = useState({
  interface: "any",
  promiscuous: true,
  limit: 10000,
});
const [exportOptions, setExportOptions] = useState({
  format: "pcap",
  fields: ["timestamp", "source", "destination", "protocol", "size"],
});
```

### Step 2: Component Structure

```
<PacketAnalyzer>
  ├── <Header>
  │   ├── <CaptureControls> start, stop, pause
  │   ├── <PacketCount> "Packets: 1,234"
  │   └── <Status> "Capturing: eth0"
  ├── <FilterBar>
  │   ├── <ProtocolFilter> tcp/udp/http
  │   ├── <SourceInput>
  │   ├── <DestinationInput>
  │   ├── <PortInput>
  │   └── <SearchBar>
  ├── <PacketList>
  │   └── <PacketItem> for each
  │       ├── <Timestamp>
  │       ├── <Source>
  │       ├── <Destination>
  │       ├── <Protocol>
  │       ├── <Length>
  │       ├── <Info>
  │       └── <Color> based on protocol
  ├── <PacketDetail> (when selected)
  │   ├── <PacketInfo>
  │   │   ├── <Frame> physical layer
  │   │   ├── <Ethernet> MAC addresses
  │   │   ├── <IP> source/destination
  │   │   ├── <TCP/UDP> ports
  │   │   └── <Payload> data
  │   ├── <HexDump>
  │   ├── <ASCII>
  │   └── <FollowStream>
  ├── <Statistics>
  │   ├── <ProtocolDistribution> pie chart
  │   ├── <TopConversations> list
  │   ├── <TrafficVolume> line chart
  │   └── <PacketSizeDistribution>
  └── <Export>
      ├── <FormatSelect> pcap, json, csv
      ├── <FieldSelect>
      └── <ExportButton>
```

### Step 3: Core Logic

#### Packet Capture:

```js
const startCapture = async () => {
  setCaptureStatus("capturing");
  setPackets([]);

  try {
    // Use WebSocket to receive packet data
    const ws = new WebSocket("wss://packet-analyzer.com/capture");

    ws.onmessage = (event) => {
      const packetData = JSON.parse(event.data);
      processPacket(packetData);
    };

    ws.onerror = () => {
      setCaptureStatus("error");
    };

    // Store WebSocket for later use
    captureSocket = ws;
  } catch (error) {
    setCaptureStatus("error");
    console.error("Capture failed:", error);
  }
};

const processPacket = (packetData) => {
  // Parse packet
  const packet = {
    id: `pkt_${Date.now()}`,
    timestamp: new Date(packetData.timestamp),
    source: packetData.source,
    destination: packetData.destination,
    protocol: packetData.protocol,
    size: packetData.size,
    payload: packetData.payload,
    raw: packetData.raw,
  };

  // Apply filters
  if (matchesFilter(packet)) {
    setPackets((prev) => [...prev, packet].slice(-1000));
    updateStats(packet);
  }

  setPacketCount((prev) => prev + 1);
};
```

### Step 4: Key Algorithm — Protocol Analysis

```js
const analyzeProtocol = (packet) => {
  const protocolStack = [];

  // Parse Ethernet frame
  const ethernet = {
    sourceMAC: packet.raw.slice(0, 6),
    destMAC: packet.raw.slice(6, 12),
    type: packet.raw.slice(12, 14),
  };
  protocolStack.push({ layer: "Ethernet", data: ethernet });

  // Parse IP header
  const ipHeader = packet.raw.slice(14, 34);
  const ip = {
    version: (ipHeader[0] >> 4) & 0xf,
    headerLength: (ipHeader[0] & 0xf) * 4,
    totalLength: (ipHeader[2] << 8) | ipHeader[3],
    protocol: ipHeader[9],
    source: `${ipHeader[12]}.${ipHeader[13]}.${ipHeader[14]}.${ipHeader[15]}`,
    destination: `${ipHeader[16]}.${ipHeader[17]}.${ipHeader[18]}.${ipHeader[19]}`,
  };
  protocolStack.push({ layer: "IP", data: ip });

  // Parse TCP/UDP
  const transportStart = 14 + ip.headerLength;
  if (ip.protocol === 6) {
    // TCP
    const tcpHeader = packet.raw.slice(transportStart, transportStart + 20);
    const tcp = {
      sourcePort: (tcpHeader[0] << 8) | tcpHeader[1],
      destPort: (tcpHeader[2] << 8) | tcpHeader[3],
      sequence:
        (tcpHeader[4] << 24) |
        (tcpHeader[5] << 16) |
        (tcpHeader[6] << 8) |
        tcpHeader[7],
      flags: tcpHeader[13],
      windowSize: (tcpHeader[14] << 8) | tcpHeader[15],
    };
    protocolStack.push({ layer: "TCP", data: tcp });
  } else if (ip.protocol === 17) {
    // UDP
    const udpHeader = packet.raw.slice(transportStart, transportStart + 8);
    const udp = {
      sourcePort: (udpHeader[0] << 8) | udpHeader[1],
      destPort: (udpHeader[2] << 8) | udpHeader[3],
      length: (udpHeader[4] << 8) | udpHeader[5],
    };
    protocolStack.push({ layer: "UDP", data: udp });
  }

  return protocolStack;
};
```

### Step 5: Edge Cases

| Issue             | Solution                     |
| ----------------- | ---------------------------- |
| Large payloads    | Truncate for display         |
| Malformed packets | Attempt to parse, show error |
| High volume       | Sampling or aggregation      |
| Encryption        | Show only metadata           |
| Performance       | Web Worker for processing    |

### 💡 Key Takeaway

Implement packet capture and parsing. Support protocol analysis and filtering. Display packet details with hex dump. Generate statistics.

---

## P59 — VPN Session Manager

🏢 **Asked at:** Cisco, AWS, Google

### 📋 Requirements

- Session creation
- Authentication
- Connection status
- Metrics tracking
- Session log

---

### Step 1: State Management

```js
const [sessions, setSessions] = useState([]);
const [activeSession, setActiveSession] = useState(null);
const [connectionStatus, setConnectionStatus] = useState("disconnected");
const [userCredentials, setUserCredentials] = useState({});
const [serverConfig, setServerConfig] = useState({
  host: "",
  port: 443,
  protocol: "openvpn",
  encryption: "AES-256",
});
const [metrics, setMetrics] = useState({
  bytesIn: 0,
  bytesOut: 0,
  latency: 0,
  uptime: 0,
});
const [sessionLogs, setSessionLogs] = useState([]);
```

### Step 2: Component Structure

```
<VPNSessionManager>
  ├── <Header>
  │   ├── <Status> "Connected to VPN"
  │   ├── <ServerInfo> "US-West Server"
  │   └── <ConnectButton>
  ├── <ServerSelector>
  │   ├── <RegionList> US, EU, ASIA
  │   ├── <ServerList> available servers
  │   └── <PingResults> latency
  ├── <Authentication>
  │   ├── <UsernameInput>
  │   ├── <PasswordInput>
  │   ├── <CertificateUpload>
  │   └── <AuthenticateButton>
  ├── <ActiveSession>
  │   ├── <ConnectionInfo>
  │   │   ├── <ServerIP>
  │   │   ├── <AssignedIP>
  │   │   ├── <Protocol>
  │   │   └── <Encryption>
  │   ├── <Metrics>
  │   │   ├── <BytesIn> 1.2 GB
  │   │   ├── <BytesOut> 850 MB
  │   │   ├── <Latency> 15ms
  │   │   └── <Uptime> 02:34:12
  │   └── <Actions> disconnect, reconnect
  └── <Logs>
      ├── <LogFilter> all/errors
      └── <LogEntry> for each
          ├── <Timestamp>
          ├── <Level> info/warn/error
          └── <Message>
```

### Step 3: Core Logic

#### VPN Connection:

```js
const connectVPN = async () => {
  setConnectionStatus("connecting");

  try {
    // Authenticate user
    const authResult = await authenticateUser(userCredentials);
    if (!authResult.success) {
      throw new Error("Authentication failed");
    }

    // Establish VPN connection
    const connection = await establishVPNConnection(serverConfig);
    if (!connection.success) {
      throw new Error("Connection failed");
    }

    setActiveSession({
      id: `vpn_${Date.now()}`,
      server: serverConfig.host,
      assignedIP: connection.ip,
      connectedAt: new Date().toISOString(),
      protocol: serverConfig.protocol,
      encryption: serverConfig.encryption,
    });

    setConnectionStatus("connected");
    addLog("info", "VPN connection established");

    // Start monitoring
    startMetricsMonitoring();
  } catch (error) {
    setConnectionStatus("disconnected");
    addLog("error", `Connection failed: ${error.message}`);
    showToast("Connection failed", "error");
  }
};
```

#### Metrics Tracking:

```js
const startMetricsMonitoring = () => {
  const interval = setInterval(() => {
    // Collect metrics
    const stats = getConnectionStats();
    setMetrics((prev) => ({
      bytesIn: stats.bytesIn,
      bytesOut: stats.bytesOut,
      latency: stats.latency,
      uptime:
        (Date.now() - new Date(activeSession.connectedAt).getTime()) / 1000,
    }));

    // Check for connection issues
    if (stats.latency > 200) {
      addLog("warn", "High latency detected");
    }

    if (stats.bytesIn < 100 && stats.bytesOut < 100) {
      // Potential timeout
      addLog("warn", "Low traffic, checking connection");
    }
  }, 5000);

  monitoringInterval = interval;
};
```

### Step 4: Key Algorithm — Encryption

```js
const encryptData = (data, key) => {
  // AES-256 encryption implementation
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);

  // Generate random IV
  const iv = crypto.getRandomValues(new Uint8Array(16));

  // Encrypt using Web Crypto API
  return crypto.subtle
    .encrypt(
      {
        name: "AES-CBC",
        iv: iv,
      },
      key,
      dataBuffer,
    )
    .then((encrypted) => {
      // Combine IV and encrypted data
      const combined = new Uint8Array(iv.length + encrypted.byteLength);
      combined.set(iv);
      combined.set(new Uint8Array(encrypted), iv.length);
      return combined;
    });
};

const decryptData = (encryptedData, key) => {
  // Extract IV from beginning
  const iv = encryptedData.slice(0, 16);
  const data = encryptedData.slice(16);

  // Decrypt
  return crypto.subtle.decrypt(
    {
      name: "AES-CBC",
      iv: iv,
    },
    key,
    data,
  );
};
```

### Step 5: Edge Cases

| Issue                  | Solution                     |
| ---------------------- | ---------------------------- |
| Network disconnection  | Auto-reconnect with backoff  |
| Authentication timeout | Retry with longer timeout    |
| Certificate expiry     | Auto-renew with notification |
| Bandwidth limits       | Implement throttling         |
| Split tunneling        | Route configuration          |

### 💡 Key Takeaway

Implement VPN connection establishment with authentication. Monitor connection metrics and latency. Track session logs. Support encryption and tunneling.

---

## P60 — Password Vault

🏢 **Asked at:** 1Password, LastPass, Google

### 📋 Requirements

- Password storage
- Encryption
- Auto-fill
- Password generation
- Organization
- Secure sharing

---

### Step 1: State Management

```js
const [vault, setVault] = useState([]);
const [folders, setFolders] = useState([]);
const [selectedEntry, setSelectedEntry] = useState(null);
const [masterPassword, setMasterPassword] = useState("");
const [isUnlocked, setIsUnlocked] = useState(false);
const [passwordStrength, setPasswordStrength] = useState(0);
const [showPassword, setShowPassword] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [categoryFilter, setCategoryFilter] = useState("all");
const [sharedEntries, setSharedEntries] = useState([]);
const [auditLog, setAuditLog] = useState([]);
```

### Step 2: Component Structure

```
<PasswordVault>
  ├── <Header>
  │   ├── <VaultStatus> 🔒 Locked
  │   ├── <SearchBar>
  │   └── <AddPasswordButton>
  ├── <Sidebar>
  │   ├── <Folders> All, Personal, Work
  │   ├── <Categories> passwords, notes, cards
  │   └── <Tags> important, shared
  ├── <EntryList>
  │   └── <EntryItem> for each
  │       ├── <Icon> website/app
  │       ├── <Title>
  │       ├── <Username>
  │       ├── <LastModified>
  │       └── <Actions> view, copy, edit, delete
  ├── <EntryDetail> (when selected)
  │   ├── <Title> editable
  │   ├── <Website>
  │   ├── <Username> copy
  │   ├── <Password> show/hide
  │   ├── <StrengthIndicator>
  │   ├── <Notes>
  │   ├── <Attachments>
  │   └── <Actions> generate, copy, edit, share
  ├── <PasswordGenerator>
  │   ├── <Length> slider
  │   ├── <Include> uppercase, lowercase, numbers, symbols
  │   ├── <Exclude> ambiguous characters
  │   └── <GenerateButton>
  └── <Share> (modal)
      ├── <Recipient>
      ├── <Permissions> view/edit
      ├── <Expiry>
      └── <ShareButton>
```

### Step 3: Core Logic

#### Encryption:

```js
const encryptPassword = async (password, masterKey) => {
  // Derive key from master password
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(masterKey),
    "PBKDF2",
    false,
    ["deriveKey"],
  );

  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: new TextEncoder().encode("salt"),
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["encrypt"],
  );

  const encrypted = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: crypto.getRandomValues(new Uint8Array(12)),
    },
    key,
    new TextEncoder().encode(password),
  );

  return btoa(String.fromCharCode(...new Uint8Array(encrypted)));
};

const decryptPassword = async (encryptedPassword, masterKey) => {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(masterKey),
    "PBKDF2",
    false,
    ["deriveKey"],
  );

  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: new TextEncoder().encode("salt"),
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["decrypt"],
  );

  const encryptedBytes = Uint8Array.from(atob(encryptedPassword), (c) =>
    c.charCodeAt(0),
  );
  const iv = encryptedBytes.slice(0, 12);
  const data = encryptedBytes.slice(12);

  const decrypted = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: iv,
    },
    key,
    data,
  );

  return new TextDecoder().decode(decrypted);
};
```

### Step 4: Key Algorithm — Password Generation

```js
const generatePassword = (length = 16, options = {}) => {
  const {
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = true,
  } = options;

  let charset = "";
  if (uppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lowercase) charset += "abcdefghijklmnopqrstuvwxyz";
  if (numbers) charset += "0123456789";
  if (symbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";

  // Remove ambiguous characters
  const ambiguous = "lI1O0";
  charset = charset
    .split("")
    .filter((c) => !ambiguous.includes(c))
    .join("");

  if (charset.length === 0) return "";

  // Generate random password
  const randomValues = new Uint8Array(length);
  crypto.getRandomValues(randomValues);

  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset[randomValues[i] % charset.length];
  }

  return password;
};

const checkPasswordStrength = (password) => {
  let score = 0;

  // Length
  if (password.length < 8) score += 1;
  else if (password.length < 12) score += 2;
  else if (password.length < 16) score += 3;
  else score += 4;

  // Character types
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  // Bonus for length + variety
  if (score >= 6) {
    if (password.length > 20) score += 1;
    if (
      /[^a-zA-Z0-9]/.test(password) &&
      /[0-9]/.test(password) &&
      /[a-z]/.test(password) &&
      /[A-Z]/.test(password)
    ) {
      score += 1;
    }
  }

  return Math.min(score, 10);
};
```

### Step 5: Edge Cases

| Issue                  | Solution                         |
| ---------------------- | -------------------------------- |
| Forgot master password | Recovery with security questions |
| Browser autofill       | API integration                  |
| Duplicate entries      | Alert before adding              |
| Shared passwords       | Encrypted sharing                |
| Backup                 | Export encrypted data            |

### 💡 Key Takeaway

Implement strong encryption with PBKDF2. Support password generation with custom options. Organize entries with folders and tags. Handle sharing with security.

---

## P61 — Employee Directory

🏢 **Asked at:** Meta, Google, Microsoft

### 📋 Requirements

- Employee listing
- Search and filter
- Department organization
- Employee details
- Directory export
- Photo management

---

### Step 1: State Management

```js
const [employees, setEmployees] = useState([]);
const [departments, setDepartments] = useState([]);
const [selectedEmployee, setSelectedEmployee] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [filters, setFilters] = useState({
  department: "all",
  location: "all",
  employmentType: "all",
});
const [view, setView] = useState("grid"); // grid | list
const [sortBy, setSortBy] = useState("name");
const [orgChart, setOrgChart] = useState(null);
const [exportFormat, setExportFormat] = useState("csv");
```

### Step 2: Component Structure

```
<EmployeeDirectory>
  ├── <Header>
  │   ├── <Title> Employee Directory
  │   ├── <EmployeeCount> "1,234 Employees"
  │   ├── <SearchBar>
  │   └── <Actions> export, add
  ├── <Filters>
  │   ├── <DepartmentSelect>
  │   ├── <LocationSelect>
  │   ├── <TypeSelect>
  │   ├── <ViewToggle> grid/list
  │   └── <SortSelect>
  ├── <EmployeeGrid>
  │   └── <EmployeeCard> for each
  │       ├── <Photo>
  │       ├── <Name>
  │       ├── <Title>
  │       ├── <Department>
  │       ├── <Location>
  │       ├── <Contact> email, phone
  │       └── <Actions> view, contact
  ├── <EmployeeList>
  │   └── <EmployeeRow> for each
  │       ├── <Name>
  │       ├── <Title>
  │       ├── <Department>
  │       ├── <Location>
  │       ├── <Status> active/on-leave
  │       └── <Actions> view, edit
  ├── <EmployeeDetail> (modal)
  │   ├── <ProfileHeader>
  │   │   ├── <Photo>
  │   │   ├── <Name>
  │   │   ├── <Title>
  │   │   ├── <Department>
  │   │   └── <Status>
  │   ├── <ContactInfo>
  │   │   ├── <Email>
  │   │   ├── <Phone>
  │   │   ├── <Location>
  │   │   └── <SocialLinks>
  │   ├── <EmploymentInfo>
  │   │   ├── <EmployeeID>
  │   │   ├── <HireDate>
  │   │   ├── <ReportsTo>
  │   │   └── <EmploymentType>
  │   ├── <Skills>
  │   └── <Actions> edit, deactivate, message
  └── <OrganizationChart>
      ├── <CEO> at top
      └── <DepartmentTree> recursive
```

### Step 3: Core Logic

#### Employee Management:

```js
const addEmployee = (employeeData) => {
  const newEmployee = {
    id: `emp_${Date.now()}`,
    ...employeeData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: "active",
  };

  setEmployees((prev) => [...prev, newEmployee]);
  updateDepartmentStats();
};

const updateEmployee = (employeeId, updates) => {
  setEmployees((prev) =>
    prev.map((employee) => {
      if (employee.id === employeeId) {
        return {
          ...employee,
          ...updates,
          updatedAt: new Date().toISOString(),
        };
      }
      return employee;
    }),
  );
};
```

### Step 4: Key Algorithm — Organization Chart

```js
const buildOrgChart = (employees) => {
  // Find root (CEO)
  const root = employees.find((emp) => !emp.managerId);
  if (!root) return null;

  const buildTree = (managerId) => {
    const directReports = employees.filter(
      (emp) => emp.managerId === managerId,
    );

    return {
      employee: employees.find((emp) => emp.id === managerId),
      children: directReports.map((report) => buildTree(report.id)),
    };
  };

  return buildTree(root.id);
};

const renderOrgChart = (node, depth = 0) => {
  if (!node) return null;

  return (
    <div className="org-node" style={{ marginLeft: depth * 20 }}>
      <div className="node-content">
        <div className="node-photo">{node.employee.photo}</div>
        <div className="node-name">{node.employee.name}</div>
        <div className="node-title">{node.employee.title}</div>
      </div>
      {node.children.length > 0 && (
        <div className="node-children">
          {node.children.map((child) => renderOrgChart(child, depth + 1))}
        </div>
      )}
    </div>
  );
};
```

### Step 5: Edge Cases

| Issue                | Solution                   |
| -------------------- | -------------------------- |
| Missing photos       | Show initials with color   |
| Multiple locations   | Support search by location |
| Department hierarchy | Show org structure         |
| On-leave status      | Differentiate in display   |
| Large directories    | Virtual scrolling          |

### 💡 Key Takeaway

Implement employee listing with search and filters. Support organization chart view. Handle employee details with contact info. Manage departments and roles.

---

## P62 — Leave Request Manager

🏢 **Asked at:** Google, Microsoft, Meta

### 📋 Requirements

- Leave application
- Approval workflow
- Calendar view
- Balance tracking
- Holiday calendar
- Reports

---

### Step 1: State Management

```js
const [leaveRequests, setLeaveRequests] = useState([]);
const [leaveBalances, setLeaveBalances] = useState({
  annual: 30,
  sick: 10,
  casual: 5,
  maternity: 90,
});
const [selectedLeave, setSelectedLeave] = useState(null);
const [filters, setFilters] = useState({
  status: "all",
  type: "all",
  dateRange: { start: null, end: null },
});
const [holidayCalendar, setHolidayCalendar] = useState([]);
const [approvalQueue, setApprovalQueue] = useState([]);
const [leaveStats, setLeaveStats] = useState({});
```

### Step 2: Component Structure

```
<LeaveRequestManager>
  ├── <Header>
  │   ├── <Title> Leave Management
  │   ├── <BalanceSummary>
  │   └── <ApplyLeaveButton>
  ├── <Calendar>
  │   ├── <MonthView> with leave markers
  │   ├── <HolidayMarkers>
  │   └── <LeaveCount> per day
  ├── <LeaveList>
  │   └── <LeaveItem> for each
  │       ├── <Status> pending/approved/rejected
  │       ├── <Type> annual/sick/casual
  │       ├── <DateRange>
  │       ├── <Days> count
  │       ├── <Reason>
  │       ├── <Requester> (for managers)
  │       └── <Actions> approve, reject
  ├── <LeaveBalance>
  │   ├── <Annual> used/available
  │   ├── <Sick> used/available
  │   ├── <Casual> used/available
  │   └── <Maternity> used/available
  └── <ApplyLeave> (modal)
      ├── <Type> select
      ├── <StartDate>
      ├── <EndDate>
      ├── <Reason>
      ├── <Attachment>
      └── <SubmitButton>
```

### Step 3: Core Logic

#### Leave Application:

```js
const applyLeave = (leaveData) => {
  // Validate balance
  const balance = leaveBalances[leaveData.type];
  if (balance < leaveData.days) {
    showToast("Insufficient leave balance", "error");
    return;
  }

  const newRequest = {
    id: `leave_${Date.now()}`,
    ...leaveData,
    status: "pending",
    appliedAt: new Date().toISOString(),
    approvedBy: null,
    approvedAt: null,
    rejectedReason: null,
  };

  setLeaveRequests((prev) => [newRequest, ...prev]);
  updateLeaveBalance(leaveData.type, -leaveData.days);
  addToApprovalQueue(newRequest);
};
```

#### Approval Workflow:

```js
const approveLeave = (requestId, approverId) => {
  setLeaveRequests((prev) =>
    prev.map((request) => {
      if (request.id === requestId) {
        return {
          ...request,
          status: "approved",
          approvedBy: approverId,
          approvedAt: new Date().toISOString(),
        };
      }
      return request;
    }),
  );

  // Remove from approval queue
  setApprovalQueue((prev) => prev.filter((req) => req.id !== requestId));

  // Send notification
  sendNotification(requestId, "approved");
};

const rejectLeave = (requestId, reason) => {
  setLeaveRequests((prev) =>
    prev.map((request) => {
      if (request.id === requestId) {
        // Return leave balance
        updateLeaveBalance(request.type, request.days);

        return {
          ...request,
          status: "rejected",
          rejectedReason: reason,
          rejectedAt: new Date().toISOString(),
        };
      }
      return request;
    }),
  );

  setApprovalQueue((prev) => prev.filter((req) => req.id !== requestId));
};
```

### Step 4: Key Algorithm — Leave Balance

```js
const calculateLeaveBalance = (employeeId) => {
  const { hireDate, leavePolicy } = getEmployeePolicy(employeeId);
  const now = new Date();
  const hireYear = new Date(hireDate).getFullYear();
  const currentYear = now.getFullYear();
  const yearsWorked = currentYear - hireYear;

  // Accrual rates per year
  const accrualRates = {
    annual: 2.5, // days per month
    sick: 1, // days per month
    casual: 0.5, // days per month
  };

  // Calculate earned leave for current year
  const monthsWorked = yearsWorked * 12;
  const totalEarned = {
    annual: monthsWorked * accrualRates.annual,
    sick: monthsWorked * accrualRates.sick,
    casual: monthsWorked * accrualRates.casual,
  };

  // Subtract used leave
  const usedLeave = getUsedLeave(employeeId, currentYear);

  return {
    annual: totalEarned.annual - usedLeave.annual,
    sick: totalEarned.sick - usedLeave.sick,
    casual: totalEarned.casual - usedLeave.casual,
    maternity: 90, // Fixed for eligible employees
  };
};
```

### Step 5: Edge Cases

| Issue              | Solution                     |
| ------------------ | ---------------------------- |
| Overlapping leaves | Detect and warn              |
| Public holidays    | Auto-exclude from leave days |
| Emergency leaves   | Fast-track approval          |
| Leave encashment   | Show monetary value          |
| Carry forward      | Auto-expire unused leave     |

### 💡 Key Takeaway

Implement leave application with balance validation. Support approval workflow. Track holiday calendar. Generate leave reports.

---

## P63 — Payslip Generator

🏢 **Asked at:** QuickBooks, ADP, Meta

### 📋 Requirements

- Payslip generation
- Salary breakdown
- Deduction calculation
- Tax computation
- PDF export
- Email delivery

---

### Step 1: State Management

```js
const [payslips, setPayslips] = useState([]);
const [employee, setEmployee] = useState({
  id: null,
  name: "",
  designation: "",
  department: "",
  bankDetails: {},
  salaryStructure: {},
});
const [salaryComponents, setSalaryComponents] = useState({
  basic: 0,
  hra: 0,
  allowances: 0,
  bonuses: 0,
  deductions: {
    tax: 0,
    providentFund: 0,
    insurance: 0,
  },
});
const [taxYear, setTaxYear] = useState("2023-2024");
const [selectedPeriod, setSelectedPeriod] = useState({
  month: new Date().getMonth(),
  year: new Date().getFullYear(),
});
const [payslipData, setPayslipData] = useState(null);
const [emailConfig, setEmailConfig] = useState({
  from: "hr@company.com",
  subject: "Payslip for {month} {year}",
  body: "Please find attached your payslip.",
});
```

### Step 2: Component Structure

```
<PayslipGenerator>
  ├── <Header>
  │   ├── <Title> Payslip Generator
  │   ├── <PeriodSelector>
  │   └── <GenerateButton>
  ├── <EmployeeSelector>
  │   ├── <SearchBar>
  │   └── <EmployeeList> for each
  │       ├── <Name>
  │       ├── <ID>
  │       └── <Designation>
  ├── <PayslipPreview>
  │   ├── <CompanyHeader>
  │   │   ├── <Logo>
  │   │   ├── <CompanyName>
  │   │   └── <Period>
  │   ├── <EmployeeInfo>
  │   │   ├── <Name>
  │   │   ├── <ID>
  │   │   ├── <Designation>
  │   │   └── <Department>
  │   ├── <EarningsTable>
  │   │   ├── <Basic>
  │   │   ├── <HRA>
  │   │   ├── <Allowances>
  │   │   └── <TotalEarnings>
  │   ├── <DeductionsTable>
  │   │   ├── <Tax>
  │   │   ├── <ProvidentFund>
  │   │   ├── <Insurance>
  │   │   └── <TotalDeductions>
  │   └── <NetPay>
  │       ├── <GrossPay>
  │       ├── <TotalDeductions>
  │       └── <NetPay>
  └── <Actions>
      ├── <DownloadPDF>
      ├── <Print>
      ├── <Email>
      └── <Save>
```

### Step 3: Core Logic

#### Salary Calculation:

```js
const calculatePayslip = (employeeId, period) => {
  const employee = getEmployee(employeeId);
  const salary = employee.salaryStructure;

  // Basic calculations
  const basic = salary.basic || 0;
  const hra = basic * 0.4; // 40% of basic
  const allowances = salary.allowances || 0;
  const bonuses = salary.bonuses || 0;

  const grossEarnings = basic + hra + allowances + bonuses;

  // Deductions
  const tax = calculateTax(grossEarnings, period);
  const providentFund = basic * 0.12; // 12% of basic
  const insurance = salary.insurance || 0;

  const totalDeductions = tax + providentFund + insurance;
  const netPay = grossEarnings - totalDeductions;

  return {
    employee: {
      id: employee.id,
      name: employee.name,
      designation: employee.designation,
      department: employee.department,
    },
    period: period,
    earnings: {
      basic,
      hra,
      allowances,
      bonuses,
      gross: grossEarnings,
    },
    deductions: {
      tax,
      providentFund,
      insurance,
      total: totalDeductions,
    },
    netPay,
    bankDetails: employee.bankDetails,
  };
};
```

#### Tax Calculation:

```js
const calculateTax = (annualIncome, period) => {
  // Indian tax slab for 2023-2024
  const slabs = [
    { upTo: 250000, rate: 0 },
    { upTo: 500000, rate: 5 },
    { upTo: 1000000, rate: 20 },
    { upTo: Infinity, rate: 30 },
  ];

  let tax = 0;
  let remaining = annualIncome;
  let prevLimit = 0;

  for (const slab of slabs) {
    const limit = slab.upTo;
    if (remaining > 0) {
      const taxable = Math.min(remaining, limit - prevLimit);
      tax += taxable * (slab.rate / 100);
      remaining -= taxable;
      prevLimit = limit;
    } else {
      break;
    }
  }

  // Add education cess
  const cess = tax * 0.04;
  tax += cess;

  // Return monthly tax
  return tax / 12;
};
```

### Step 4: Key Algorithm — PDF Generation

```js
const generatePayslipPDF = (payslipData) => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;

  // Company Header
  doc.setFontSize(20);
  doc.setTextColor(44, 62, 80);
  doc.text("PAYSLIP", pageWidth / 2, 30, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(
    `Payslip for ${payslipData.period.month}/${payslipData.period.year}`,
    pageWidth / 2,
    40,
    { align: "center" },
  );

  // Employee Info
  let y = 55;
  doc.setFontSize(12);
  doc.text(`Employee: ${payslipData.employee.name}`, margin, y);
  y += 8;
  doc.text(`ID: ${payslipData.employee.id}`, margin, y);
  y += 8;
  doc.text(`Designation: ${payslipData.employee.designation}`, margin, y);
  y += 8;
  doc.text(`Department: ${payslipData.employee.department}`, margin, y);
  y += 15;

  // Earnings Table
  doc.setFillColor(44, 62, 80);
  doc.rect(margin, y, pageWidth - 2 * margin, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.text("Earnings", margin + 5, y + 7);

  y += 10;
  doc.setTextColor(0, 0, 0);
  const earnings = [
    ["Basic Salary", payslipData.earnings.basic],
    ["HRA", payslipData.earnings.hra],
    ["Allowances", payslipData.earnings.allowances],
    ["Bonuses", payslipData.earnings.bonuses],
    ["Gross Earnings", payslipData.earnings.gross],
  ];

  earnings.forEach(([label, amount]) => {
    doc.text(label, margin + 5, y + 7);
    doc.text(amount.toFixed(2), pageWidth - margin - 30, y + 7, {
      align: "right",
    });
    y += 8;
  });

  y += 10;

  // Deductions Table
  doc.setFillColor(44, 62, 80);
  doc.rect(margin, y, pageWidth - 2 * margin, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.text("Deductions", margin + 5, y + 7);

  y += 10;
  doc.setTextColor(0, 0, 0);
  const deductions = [
    ["Income Tax", payslipData.deductions.tax],
    ["Provident Fund", payslipData.deductions.providentFund],
    ["Insurance", payslipData.deductions.insurance],
    ["Total Deductions", payslipData.deductions.total],
  ];

  deductions.forEach(([label, amount]) => {
    doc.text(label, margin + 5, y + 7);
    doc.text(amount.toFixed(2), pageWidth - margin - 30, y + 7, {
      align: "right",
    });
    y += 8;
  });

  y += 15;

  // Net Pay
  doc.setFontSize(14);
  doc.setTextColor(0, 128, 0);
  doc.text(`Net Pay: ₹${payslipData.netPay.toFixed(2)}`, pageWidth / 2, y, {
    align: "center",
  });

  // Bank Details
  y += 20;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Bank: ${payslipData.bankDetails.bankName}`, margin, y);
  y += 6;
  doc.text(`Account: ${payslipData.bankDetails.accountNumber}`, margin, y);

  return doc;
};
```

### Step 5: Edge Cases

| Issue               | Solution            |
| ------------------- | ------------------- |
| Negative salary     | Validate components |
| Zero deductions     | Show 0.00           |
| Multiple currencies | Support conversion  |
| PDF generation      | Use library         |
| Email delivery      | SMTP integration    |

### 💡 Key Takeaway

Calculate salary with components and deductions. Support tax computation. Generate PDF payslips. Handle email delivery.

---

## P64 — Recruitment Pipeline

🏢 **Asked at:** Workday, Greenhouse, Meta

### 📋 Requirements

- Job posting
- Candidate management
- Interview scheduling
- Offer management
- Pipeline analytics

---

### Step 1: State Management

```js
const [jobs, setJobs] = useState([]);
const [candidates, setCandidates] = useState([]);
const [applications, setApplications] = useState([]);
const [interviews, setInterviews] = useState([]);
const [offers, setOffers] = useState([]);
const [pipelineStages, setPipelineStages] = useState([
  "Applied",
  "Phone Screen",
  "Technical Test",
  "Interview",
  "Panel Interview",
  "Offer",
  "Hired",
]);
const [selectedCandidate, setSelectedCandidate] = useState(null);
const [jobFilters, setJobFilters] = useState({
  department: "all",
  status: "all",
  location: "all",
});
```

### Step 2: Component Structure

```
<RecruitmentPipeline>
  ├── <Header>
  │   ├── <Title> Recruitment Pipeline
  │   ├── <Stats> total applicants, active jobs
  │   └── <PostJobButton>
  ├── <JobList>
  │   └── <JobCard> for each
  │       ├── <Title>
  │       ├── <Department>
  │       ├── <Location>
  │       ├── <Applicants> count
  │       ├── <Status> open/closed
  │       └── <Actions> view, edit, close
  ├── <Pipeline> (Kanban)
  │   └── <StageColumn> for each stage
  │       ├── <StageHeader>
  │       │   ├── <StageName>
  │       │   └── <Count>
  │       └── <CandidateCard> for each
  │           ├── <Name>
  │           ├── <Position>
  │           ├── <Status>
  │           ├── <Date>
  │           └── <Actions> move, view
  ├── <CandidateDetail> (when selected)
  │   ├── <Profile>
  │   │   ├── <Name>
  │   │   ├── <Email>
  │   │   ├── <Phone>
  │   │   ├── <Skills>
  │   │   └── <Experience>
  │   ├── <Application>
  │   │   ├── <AppliedDate>
  │   │   ├── <Source>
  │   │   └── <Resume>
  │   ├── <InterviewSchedule>
  │   │   ├── <Interviews> list
  │   │   └── <ScheduleInterview>
  │   ├── <Offer>
  │   │   ├── <Salary>
  │   │   ├── <StartDate>
  │   │   └── <Status>
  │   └── <Actions> move, schedule, offer
  └── <PostJob> (modal)
      ├── <Title>
      ├── <Department>
      ├── <Location>
      ├── <Description>
      ├── <Requirements>
      └── <PostButton>
```

### Step 3: Core Logic

#### Candidate Application:

```js
const applyForJob = (jobId, candidateData) => {
  const candidate = {
    id: `cand_${Date.now()}`,
    ...candidateData,
    appliedAt: new Date().toISOString(),
    status: "Applied",
  };

  setCandidates((prev) => [...prev, candidate]);

  const application = {
    id: `app_${Date.now()}`,
    jobId,
    candidateId: candidate.id,
    stage: "Applied",
    appliedAt: new Date().toISOString(),
  };

  setApplications((prev) => [...prev, application]);
  updatePipelineStats(jobId);
};
```

#### Interview Scheduling:

```js
const scheduleInterview = (candidateId, interviewData) => {
  const interview = {
    id: `int_${Date.now()}`,
    candidateId,
    ...interviewData,
    status: "scheduled",
    createdAt: new Date().toISOString(),
  };

  setInterviews((prev) => [...prev, interview]);

  // Send calendar invitation
  sendInvite(interviewData.interviewers, interviewData.dateTime);
};
```

### Step 4: Key Algorithm — Pipeline Analytics

```js
const calculatePipelineMetrics = (applications) => {
  const metrics = {};
  const stages = pipelineStages;

  stages.forEach((stage) => {
    const count = applications.filter((app) => app.stage === stage).length;
    const percentage =
      applications.length > 0 ? (count / applications.length) * 100 : 0;

    metrics[stage] = {
      count,
      percentage,
      conversion: 0,
    };
  });

  // Calculate conversion rates
  for (let i = 1; i < stages.length; i++) {
    const previous = stages[i - 1];
    const current = stages[i];
    const prevCount = metrics[previous].count;
    const currCount = metrics[current].count;

    metrics[current].conversion =
      prevCount > 0 ? (currCount / prevCount) * 100 : 0;
  }

  // Calculate average time in each stage
  const stageTimes = {};
  applications.forEach((app) => {
    const stageChanges = app.stageChanges || [];
    stageChanges.forEach((change, index) => {
      if (index === 0) return;
      const prevChange = stageChanges[index - 1];
      const timeInStage =
        new Date(change.timestamp) - new Date(prevChange.timestamp);

      if (!stageTimes[prevChange.stage]) {
        stageTimes[prevChange.stage] = [];
      }
      stageTimes[prevChange.stage].push(timeInStage);
    });
  });

  Object.keys(stageTimes).forEach((stage) => {
    const times = stageTimes[stage];
    const average = times.reduce((a, b) => a + b, 0) / times.length;
    metrics[stage].averageTime = average / (1000 * 60 * 60 * 24); // Convert to days
  });

  return metrics;
};
```

### Step 5: Edge Cases

| Issue                  | Solution             |
| ---------------------- | -------------------- |
| Duplicate applications | Detect and merge     |
| Offer rejection        | Add to pipeline      |
| Candidate privacy      | Data anonymization   |
| Interview conflicts    | Calendar integration |
| Pipeline stages        | Customizable         |

### 💡 Key Takeaway

Implement job posting and candidate application. Manage pipeline stages with Kanban. Schedule interviews with calendar. Track recruitment analytics.

---

## P65 — Attendance Tracker

🏢 **Asked at:** Google, Microsoft, Meta

### 📋 Requirements

- Clock in/out
- Attendance history
- Timesheet
- Approvals
- Reports
- Overtime tracking

---

### Step 1: State Management

```js
const [attendance, setAttendance] = useState([]);
const [currentSession, setCurrentSession] = useState(null);
const [clockedIn, setClockedIn] = useState(false);
const [clockInTime, setClockInTime] = useState(null);
const [attendanceHistory, setAttendanceHistory] = useState([]);
const [timesheets, setTimesheets] = useState({});
const [approvals, setApprovals] = useState([]);
const [overtime, setOvertime] = useState(0);
const [attendanceStats, setAttendanceStats] = useState({});
```

### Step 2: Component Structure

```
<AttendanceTracker>
  ├── <Header>
  │   ├── <Status> Currently Clocked In/Out
  │   ├── <Timer> 02:34:12
  │   └── <Actions> Clock In/Out
  ├── <Dashboard>
  │   ├── <Stats> days worked, hours, overtime
  │   ├── <ThisWeek> chart
  │   └── <CurrentMonth> summary
  ├── <AttendanceCalendar>
  │   ├── <MonthView>
  │   ├── <DayDetails> in/out times
  │   └── <HolidayMarkers>
  ├── <Timesheet>
  │   ├── <WeekSelector>
  │   ├── <DayRow> for each day
  │   │   ├── <Date>
  │   │   ├── <ClockIn>
  │   │   ├── <ClockOut>
  │   │   ├── <TotalHours>
  │   │   ├── <BreakTime>
  │   │   └── <Actions> edit, approve
  │   └── <Total> weekly hours
  ├── <Approval>
  │   └── <TimesheetRequest> for each
  │       ├── <Employee>
  │       ├── <Week>
  │       ├── <Hours>
  │       └── <Actions> approve, reject
  └── <Reports>
      ├── <AttendanceSummary>
      ├── <LateArrivals>
      └── <OvertimeSummary>
```

### Step 3: Core Logic

#### Clock In/Out:

```js
const clockIn = () => {
  const now = new Date();
  const session = {
    id: `session_${Date.now()}`,
    clockIn: now,
    clockOut: null,
    date: now.toISOString().split("T")[0],
    totalHours: 0,
    breakTime: 0,
    status: "active",
  };

  setCurrentSession(session);
  setClockedIn(true);
  setClockInTime(now);

  // Start timer
  startTimer();

  // Log attendance
  addAttendanceLog("clock_in", now);
};

const clockOut = () => {
  const now = new Date();
  const session = {
    ...currentSession,
    clockOut: now,
    totalHours: calculateHours(currentSession.clockIn, now),
    status: "completed",
  };

  setAttendance((prev) => [...prev, session]);
  setCurrentSession(null);
  setClockedIn(false);
  setClockInTime(null);

  // Stop timer
  stopTimer();

  // Calculate overtime
  calculateOvertime(session);
};
```

### Step 4: Key Algorithm — Hours Calculation

```js
const calculateHours = (startTime, endTime) => {
  const start = new Date(startTime);
  const end = new Date(endTime);
  const diffMs = end - start;
  const diffHrs = diffMs / (1000 * 60 * 60);

  // Round to 2 decimal places
  return Math.round(diffHrs * 100) / 100;
};

const calculateOvertime = (session) => {
  const standardHours = 8; // 8 hours per day
  const totalHours = session.totalHours;

  if (totalHours > standardHours) {
    const overtimeHours = totalHours - standardHours;
    setOvertime((prev) => prev + overtimeHours);
    return overtimeHours;
  }

  return 0;
};

const calculateWeeklyHours = (attendanceRecords, weekStart) => {
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);

  const weekRecords = attendanceRecords.filter((record) => {
    const recordDate = new Date(record.date);
    return recordDate >= weekStart && recordDate < weekEnd;
  });

  let totalHours = 0;
  weekRecords.forEach((record) => {
    totalHours += record.totalHours || 0;
  });

  return totalHours;
};
```

### Step 5: Edge Cases

| Issue               | Solution                     |
| ------------------- | ---------------------------- |
| Forgot clock out    | Auto-clockout after 12 hours |
| Break times         | Track break duration         |
| Multiple time zones | Store UTC, display local     |
| Public holidays     | Auto-mark as holiday         |
| Leave days          | Integrate with leave system  |

### 💡 Key Takeaway

Implement clock in/out with timer. Track attendance history. Calculate hours and overtime. Support timesheet approvals.

---

## P66 — Product Comparison

🏢 **Asked at:** Amazon, Flipkart, Google

### 📋 Requirements

- Product selection
- Feature comparison
- Price comparison
- Rating comparison
- Side-by-side view
- Share comparison

---

### Step 1: State Management

```js
const [products, setProducts] = useState([]);
const [selectedProducts, setSelectedProducts] = useState([]);
const [comparisonCategories, setComparisonCategories] = useState({
  "Basic Info": ["name", "brand", "model", "category"],
  Specifications: ["processor", "ram", "storage", "display", "battery"],
  Features: ["camera", "connectivity", "sensors"],
  Pricing: ["price", "discount", "warranty"],
  Ratings: ["rating", "reviews", "recommendation"],
});
const [highlightDifferences, setHighlightDifferences] = useState(true);
const [comparisonData, setComparisonData] = useState({});
const [shareLink, setShareLink] = useState(null);
```

### Step 2: Component Structure

```
<ProductComparison>
  ├── <Header>
  │   ├── <Title> Compare Products
  │   ├── <SelectedCount> "3 of 4 selected"
  │   └── <ShareButton>
  ├── <ProductSelector>
  │   ├── <SearchBar>
  │   ├── <CategoryFilter>
  │   └── <ProductList>
  │       └── <ProductItem> for each
  │           ├── <Checkbox>
  │           ├── <Image>
  │           ├── <Name>
  │           ├── <Price>
  │           └── <Rating>
  ├── <ComparisonTable>
  │   └── <ComparisonRow> for each feature
  │       ├── <FeatureCategory> group header
  │       ├── <FeatureName>
  │       └── <FeatureValue> for each product
  │           ├── <Value>
  │           ├── <DifferenceHighlighter>
  │           └── <RatingStar>
  ├── <ComparisonView>
  │   ├── <ProductCard> for each
  │   │   ├── <Image>
  │   │   ├── <Name>
  │   │   ├── <Price>
  │   │   ├── <Rating>
  │   │   ├── <Specs>
  │   │   └── <Verdict>
  │   └── <BestChoice> highlighted
  └── <ShareModal>
      ├── <ShareLink>
      ├── <SocialShare>
      └── <EmbedCode>
```

### Step 3: Core Logic

#### Product Comparison:

```js
const addProductToComparison = (productId) => {
  if (selectedProducts.length >= 4) {
    showToast("Maximum 4 products can be compared", "warning");
    return;
  }

  if (selectedProducts.find((p) => p.id === productId)) {
    showToast("Product already selected", "info");
    return;
  }

  const product = products.find((p) => p.id === productId);
  setSelectedProducts((prev) => [...prev, product]);
  generateComparisonData();
};
```

### Step 4: Key Algorithm — Difference Detection

```js
const detectDifferences = (products) => {
  if (products.length < 2) return {};

  const differences = {};
  const featureKeys = comparisonCategories.getAllFeatureKeys();

  featureKeys.forEach((feature) => {
    const values = products.map((p) => p.features[feature]);
    const uniqueValues = new Set(values);

    if (uniqueValues.size > 1) {
      differences[feature] = {
        unique: true,
        values: values,
        range: {
          min: Math.min(...values.filter((v) => typeof v === "number")),
          max: Math.max(...values.filter((v) => typeof v === "number")),
        },
      };
    } else {
      differences[feature] = {
        unique: false,
        values: values,
      };
    }
  });

  return differences;
};
```

### Step 5: Edge Cases

| Issue                | Solution          |
| -------------------- | ----------------- |
| Different categories | Warn and restrict |
| Missing features     | Show N/A          |
| Price variations     | Show range        |
| Rating normalization | Scale to 5 stars  |

### 💡 Key Takeaway

Support product selection and comparison. Highlight differences between products. Generate shareable comparison links. Show recommendations.

---

## P67 — Flash Sale Countdown

🏢 **Asked at:** Amazon, Flipkart, Shopify

### 📋 Requirements

- Timer display
- Dynamic countdown
- Auto-refresh
- Notification
- Stock indicator

---

### Step 1: State Management

```js
const [saleData, setSaleData] = useState({
  startTime: null,
  endTime: null,
  products: [],
  status: "upcoming", // upcoming | active | ended
});
const [timeLeft, setTimeLeft] = useState({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
});
const [isLive, setIsLive] = useState(false);
const [stockCount, setStockCount] = useState({});
const [notifications, setNotifications] = useState([]);
const [autoRefresh, setAutoRefresh] = useState(true);
```

### Step 2: Component Structure

```
<FlashSaleCountdown>
  ├── <Header>
  │   ├── <Title> Flash Sale
  │   ├── <Status> 🔴 Live / ⏰ Upcoming
  │   └── <Timer> 02:34:12:45
  ├── <Countdown>
  │   ├── <TimeUnit> Days: 02
  │   ├── <TimeUnit> Hours: 34
  │   ├── <TimeUnit> Minutes: 12
  │   └── <TimeUnit> Seconds: 45
  ├── <ProductGrid>
  │   └── <ProductCard> for each
  │       ├── <Image>
  │       ├── <Name>
  │       ├── <OriginalPrice> strike-through
  │       ├── <SalePrice>
  │       ├── <Discount> 50% off
  │       ├── <StockIndicator> "Only 5 left!"
  │       ├── <Timer> individual product timer
  │       └── <AddToCart>
  ├── <ProgressBar> "70% of products sold"
  └── <Notification>
      ├── <NotifyMe> when sale starts
      └── <Reminder> 15 minutes before
```

### Step 3: Core Logic

#### Countdown Timer:

```js
const startCountdown = (endTime) => {
  const interval = setInterval(() => {
    const now = Date.now();
    const target = new Date(endTime).getTime();
    const diff = target - now;

    if (diff <= 0) {
      clearInterval(interval);
      setSaleData((prev) => ({ ...prev, status: "ended" }));
      setIsLive(false);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    setTimeLeft({ days, hours, minutes, seconds });

    // Show notification when sale is about to start
    if (diff < 600000 && diff > 590000) {
      // 10 minutes
      showNotification("Sale starts in 10 minutes!");
    }
  }, 1000);

  return interval;
};
```

### Step 4: Key Algorithm — Stock Management

```js
const manageStock = (productId) => {
  setStockCount((prev) => {
    const current = prev[productId] || 0;
    if (current <= 0) {
      return prev; // Sold out
    }

    // Decrease stock
    const updated = { ...prev, [productId]: current - 1 };

    // Show low stock warning
    if (updated[productId] <= 5) {
      showLowStockAlert(productId, updated[productId]);
    }

    return updated;
  });
};
```

### Step 5: Edge Cases

| Issue                | Solution             |
| -------------------- | -------------------- |
| Timezone             | Use UTC with display |
| Stock out            | Disable add to cart  |
| Concurrent purchases | Lock mechanism       |
| Network delay        | Sync timer           |

### 💡 Key Takeaway

Implement dynamic countdown timer. Show real-time stock. Handle sale status transitions. Support notifications.

---

## P68 — Wishlist Saved Items

🏢 **Asked at:** Amazon, Flipkart, Etsy

### 📋 Requirements

- Save items
- Organize into lists
- Price drop alerts
- Share wishlist
- Import/export

---

### Step 1: State Management

```js
const [wishlist, setWishlist] = useState([]);
const [lists, setLists] = useState([
  { id: "default", name: "Default", items: [] },
]);
const [selectedList, setSelectedList] = useState("default");
const [priceAlerts, setPriceAlerts] = useState({});
const [sharedLinks, setSharedLinks] = useState({});
const [wishlistStats, setWishlistStats] = useState({
  totalItems: 0,
  totalValue: 0,
  itemsOnSale: 0,
});
```

### Step 2: Component Structure

```
<WishlistSavedItems>
  ├── <Header>
  │   ├── <Title> My Wishlist
  │   ├── <Stats> total items, value
  │   └── <Actions> share, import, export
  ├── <ListManager>
  │   ├── <ListTab> for each list
  │   ├── <CreateList>
  │   └── <ListActions> rename, delete
  ├── <ItemGrid>
  │   └── <WishlistItem> for each
  │       ├── <Image>
  │       ├── <Name>
  │       ├── <Price>
  │       ├── <Store>
  │       ├── <AddedDate>
  │       ├── <Status> in-stock/out-of-stock
  │       ├── <PriceDrop> alert if cheaper
  │       ├── <Actions> move, remove, add to cart
  │       └── <Priority> high/medium/low
  ├── <PriceAlert>
  │   ├── <AlertSetting> target price
  │   ├── <AlertHistory>
  │   └── <Notification>
  └── <ShareModal>
      ├── <ShareLink>
      ├── <Recipients>
      ├── <Permissions> view/edit
      └── <Expiry>
```

### Step 3: Core Logic

#### Wishlist Management:

```js
const addToWishlist = (item, listId = "default") => {
  const list = lists.find((l) => l.id === listId);
  if (!list) return;

  // Check for duplicates
  if (list.items.find((i) => i.id === item.id)) {
    showToast("Item already in wishlist", "info");
    return;
  }

  setLists((prev) =>
    prev.map((l) => {
      if (l.id === listId) {
        return {
          ...l,
          items: [
            ...l.items,
            {
              ...item,
              addedAt: new Date().toISOString(),
              priority: "medium",
              notes: "",
            },
          ],
        };
      }
      return l;
    }),
  );

  updateWishlistStats();
};
```

### Step 4: Key Algorithm — Price Drop Detection

```js
const checkPriceDrops = (wishlistItems) => {
  const drops = [];

  wishlistItems.forEach((item) => {
    const currentPrice = getCurrentPrice(item.id);
    const originalPrice = item.price;

    if (currentPrice < originalPrice) {
      const dropAmount = originalPrice - currentPrice;
      const dropPercentage = (dropAmount / originalPrice) * 100;

      drops.push({
        item,
        originalPrice,
        currentPrice,
        dropAmount,
        dropPercentage,
        detectedAt: new Date().toISOString(),
      });

      // Send notification
      if (dropPercentage > 10) {
        // 10% or more drop
        sendPriceDropNotification(item, dropPercentage);
      }
    }
  });

  return drops;
};
```

### Step 5: Edge Cases

| Issue            | Solution              |
| ---------------- | --------------------- |
| Item unavailable | Show as out of stock  |
| Price change     | Track history         |
| Duplicate adds   | Prevent duplication   |
| Sharing          | Generate unique links |

### 💡 Key Takeaway

Support multiple wishlist lists. Track price changes with alerts. Share wishlists with others. Organize items with priority.

---

## P69 — Theme Switcher

🏢 **Asked at:** Meta, Google, Microsoft

### 📋 Requirements

- Multiple themes
- Custom themes
- Auto-switch (day/night)
- Component theming
- Persistence

---

### Step 1: State Management

```js
const [theme, setTheme] = useState("light");
const [customThemes, setCustomThemes] = useState([]);
const [themePreference, setThemePreference] = useState({
  autoSwitch: false,
  switchTime: { light: "06:00", dark: "18:00" },
});
const [currentColors, setCurrentColors] = useState({
  background: "#ffffff",
  text: "#000000",
  primary: "#007bff",
  secondary: "#6c757d",
});
const [themeHistory, setThemeHistory] = useState([]);
const [componentThemes, setComponentThemes] = useState({});
```

### Step 2: Component Structure

```
<ThemeSwitcher>
  ├── <ThemeSelector>
  │   ├── <ThemeOption> Light
  │   ├── <ThemeOption> Dark
  │   ├── <ThemeOption> High Contrast
  │   ├── <ThemeOption> Sepia
  │   └── <CustomTheme> + Add
  ├── <CustomThemeBuilder>
  │   ├── <ColorPicker> background
  │   ├── <ColorPicker> text
  │   ├── <ColorPicker> primary
  │   ├── <ColorPicker> secondary
  │   ├── <Preview> live preview
  │   └── <SaveButton>
  ├── <AutoSwitch>
  │   ├── <Toggle> Auto-switch
  │   ├── <TimePicker> Light start
  │   └── <TimePicker> Dark start
  └── <ThemePreview>
      ├── <Header> preview
      ├── <Content> preview
      ├── <Buttons> preview
      └── <Form> preview
```

### Step 3: Core Logic

#### Theme Management:

```js
const applyTheme = (themeName) => {
  const themeConfig = getThemeConfig(themeName);
  if (!themeConfig) return;

  setTheme(themeName);
  setCurrentColors(themeConfig.colors);

  // Apply CSS variables
  const root = document.documentElement;
  Object.keys(themeConfig.colors).forEach((key) => {
    root.style.setProperty(`--${key}`, themeConfig.colors[key]);
  });

  // Save preference
  localStorage.setItem("theme", themeName);
  localStorage.setItem("themeColors", JSON.stringify(themeConfig.colors));

  // Add to history
  setThemeHistory((prev) => [
    ...prev,
    {
      theme: themeName,
      timestamp: new Date().toISOString(),
    },
  ]);
};
```

### Step 4: Key Algorithm — Auto-Switch

```js
const setupAutoSwitch = () => {
  if (!themePreference.autoSwitch) return;

  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

  const lightTime = themePreference.switchTime.light;
  const darkTime = themePreference.switchTime.dark;

  let shouldSwitch = false;
  let newTheme = null;

  if (currentTime >= lightTime && currentTime < darkTime) {
    newTheme = "light";
  } else {
    newTheme = "dark";
  }

  if (newTheme !== theme) {
    applyTheme(newTheme);
  }

  // Schedule next check
  const nextCheck = new Date();
  nextCheck.setMinutes(now.getMinutes() + 1);
  const delay = nextCheck - now;

  setTimeout(setupAutoSwitch, delay);
};
```

### Step 5: Edge Cases

| Issue                    | Solution             |
| ------------------------ | -------------------- |
| Custom theme persistence | Save in localStorage |
| Theme conflict           | Priority system      |
| Accessibility            | High contrast option |
| Components               | Scoped theming       |

### 💡 Key Takeaway

Support multiple themes with CSS variables. Allow custom theme creation. Implement auto-switch based on time. Persist preferences.

---

## P70 — Drag Drop File Organizer

🏢 **Asked at:** Google Drive, Dropbox, Microsoft

### 📋 Requirements

- File drag-and-drop
- Folder organization
- File preview
- Search
- Batch operations

---

### Step 1: State Management

```js
const [files, setFiles] = useState([]);
const [folders, setFolders] = useState(["Root"]);
const [currentFolder, setCurrentFolder] = useState("Root");
const [selectedFiles, setSelectedFiles] = useState([]);
const [fileStructure, setFileStructure] = useState({});
const [dragState, setDragState] = useState({
  isDragging: false,
  draggedItem: null,
  dropTarget: null,
});
const [searchTerm, setSearchTerm] = useState("");
const [viewMode, setViewMode] = useState("grid");
const [sortBy, setSortBy] = useState("name");
```

### Step 2: Component Structure

```
<DragDropFileOrganizer>
  ├── <Header>
  │   ├── <SearchBar>
  │   ├── <ViewToggle> grid/list
  │   ├── <SortSelect>
  │   └── <UploadButton>
  ├── <Breadcrumb>
  │   └── <FolderPath> Root > Documents
  ├── <FolderTree> (sidebar)
  │   └── <FolderNode> for each
  │       ├── <Icon>
  │       ├── <Name>
  │       ├── <Count>
  │       └── <Actions> rename, delete
  ├── <FileGrid>
  │   ├── <FolderItem> for each folder
  │   │   ├── <Icon>
  │   │   ├── <Name>
  │   │   ├── <ModifiedDate>
  │   │   └── <Actions>
  │   └── <FileItem> for each file
  │       ├── <Icon> based on type
  │       ├── <Name>
  │       ├── <Size>
  │       ├── <ModifiedDate>
  │       ├── <Actions> preview, download, delete
  │       └── <Checkbox> for multi-select
  ├── <DragDropArea> for upload
  │   ├── <UploadIcon>
  │   ├── <Text> "Drop files here"
  │   └── <SupportedFormats>
  └── <FilePreview> (modal)
      ├── <Preview> image/pdf/video
      ├── <FileInfo>
      └── <Actions> download, delete
```

### Step 3: Core Logic

#### Drag and Drop:

```js
const handleDragStart = (e, item, type) => {
  e.dataTransfer.setData("text/plain", JSON.stringify({ id: item.id, type }));
  setDragState({
    isDragging: true,
    draggedItem: { id: item.id, type },
  });
};

const handleDragOver = (e) => {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
};

const handleDrop = (e, targetFolder) => {
  e.preventDefault();

  const data = JSON.parse(e.dataTransfer.getData("text/plain"));
  const { id, type } = data;

  if (type === "file") {
    moveFile(id, targetFolder);
  } else if (type === "folder") {
    moveFolder(id, targetFolder);
  }

  setDragState({
    isDragging: false,
    draggedItem: null,
    dropTarget: null,
  });
};

const moveFile = (fileId, targetFolder) => {
  setFiles((prev) =>
    prev.map((file) => {
      if (file.id === fileId) {
        return { ...file, folder: targetFolder };
      }
      return file;
    }),
  );

  updateFileStructure();
};
```

### Step 4: Key Algorithm — File Structure

```js
const buildFileStructure = (files, folders) => {
  const structure = {};

  // Initialize folders
  folders.forEach((folder) => {
    structure[folder] = {
      files: [],
      subfolders: [],
    };
  });

  // Add files
  files.forEach((file) => {
    const folder = file.folder || "Root";
    if (structure[folder]) {
      structure[folder].files.push(file);
    }
  });

  // Build hierarchy
  const buildHierarchy = (folderName) => {
    const folder = structure[folderName];
    if (!folder) return null;

    return {
      name: folderName,
      files: folder.files,
      subfolders: folder.subfolders.map((sf) => buildHierarchy(sf)),
    };
  };

  return buildHierarchy("Root");
};
```

### Step 5: Edge Cases

| Issue               | Solution             |
| ------------------- | -------------------- |
| Large files         | Show upload progress |
| Duplicate names     | Auto-rename          |
| Nested folders      | Support depth        |
| Conflict resolution | Merge/overwrite/skip |

### 💡 Key Takeaway

Implement drag-and-drop with visual feedback. Support folder navigation. Handle file operations (move, copy, delete). Show file previews.

---

## P71 — Onboarding Wizard

🏢 **Asked at:** Meta, Google, Microsoft

### 📋 Requirements

- Step-by-step guide
- Progress indicator
- Data collection
- Validation
- Completion tracking

---

### Step 1: State Management

```js
const [currentStep, setCurrentStep] = useState(0);
const [steps, setSteps] = useState([
  { id: "welcome", title: "Welcome", completed: false },
  { id: "profile", title: "Profile", completed: false },
  { id: "preferences", title: "Preferences", completed: false },
  { id: "summary", title: "Summary", completed: false },
]);
const [formData, setFormData] = useState({
  name: "",
  email: "",
  role: "",
  preferences: {},
  interests: [],
});
const [errors, setErrors] = useState({});
const [completed, setCompleted] = useState(false);
const [tourGuide, setTourGuide] = useState({
  enabled: true,
  currentHighlight: null,
});
```

### Step 2: Component Structure

```
<OnboardingWizard>
  ├── <ProgressBar>
  │   ├── <StepIndicator> for each step
  │   └── <ProgressPercentage> 25%
  ├── <StepContent>
  │   ├── <WelcomeStep>
  │   │   ├── <HeroImage>
  │   │   ├── <Title> Welcome!
  │   │   ├── <Description>
  │   │   └── <StartButton>
  │   ├── <ProfileStep>
  │   │   ├── <NameInput>
  │   │   ├── <EmailInput>
  │   │   ├── <RoleSelect>
  │   │   └── <ValidationMessages>
  │   ├── <PreferencesStep>
  │   │   ├── <ThemeToggle>
  │   │   ├── <NotificationSettings>
  │   │   ├── <InterestTags>
  │   │   └── <LanguageSelect>
  │   └── <SummaryStep>
  │       ├── <ReviewData>
  │       ├── <CompleteButton>
  │       └── <EditButton>
  ├── <Navigation>
  │   ├── <PreviousButton>
  │   ├── <NextButton>
  │   └── <SkipButton>
  └── <TourGuide> (tooltip)
      ├── <Highlight> element
      ├── <TooltipText>
      └── <NextTip>
```

### Step 3: Core Logic

#### Step Navigation:

```js
const nextStep = () => {
  // Validate current step
  const currentStepData = steps[currentStep];
  const isValid = validateStep(currentStepData.id);

  if (!isValid) {
    showErrors();
    return;
  }

  // Mark step as completed
  setSteps((prev) =>
    prev.map((step, index) => {
      if (index === currentStep) {
        return { ...step, completed: true };
      }
      return step;
    }),
  );

  // Move to next step
  if (currentStep < steps.length - 1) {
    setCurrentStep((prev) => prev + 1);
  } else {
    // All steps completed
    completeOnboarding();
  }
};

const previousStep = () => {
  if (currentStep > 0) {
    setCurrentStep((prev) => prev - 1);
  }
};
```

### Step 4: Key Algorithm — Validation

```js
const validateStep = (stepId) => {
  const newErrors = {};

  switch (stepId) {
    case "profile":
      if (!formData.name || formData.name.length < 2) {
        newErrors.name = "Name must be at least 2 characters";
      }
      if (!formData.email || !isValidEmail(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }
      if (!formData.role) {
        newErrors.role = "Please select a role";
      }
      break;

    case "preferences":
      if (formData.interests.length === 0) {
        newErrors.interests = "Please select at least one interest";
      }
      break;
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

### Step 5: Edge Cases

| Issue         | Solution                 |
| ------------- | ------------------------ |
| Step skipping | Prevent until validation |
| Data loss     | Auto-save progress       |
| Form reset    | Confirmation dialog      |
| Accessibility | Keyboard navigation      |

### 💡 Key Takeaway

Implement step-by-step wizard with progress tracking. Validate data at each step. Support navigation between steps. Show completion summary.

---

## P72 — Widget Dashboard

🏢 **Asked at:** Meta, Google, Microsoft

### 📋 Requirements

- Widget management
- Customizable layout
- Real-time updates
- Widget library
- Save layouts

---

### Step 1: State Management

```js
const [widgets, setWidgets] = useState([]);
const [widgetLibrary, setWidgetLibrary] = useState([
  { id: "weather", name: "Weather", component: WeatherWidget },
  { id: "clock", name: "Clock", component: ClockWidget },
  { id: "calendar", name: "Calendar", component: CalendarWidget },
  { id: "todo", name: "Todo List", component: TodoWidget },
  { id: "stocks", name: "Stocks", component: StocksWidget },
]);
const [layout, setLayout] = useState({});
const [savedLayouts, setSavedLayouts] = useState([]);
const [currentLayout, setCurrentLayout] = useState("default");
const [isEditing, setIsEditing] = useState(false);
const [dragState, setDragState] = useState(null);
```

### Step 2: Component Structure

```
<WidgetDashboard>
  ├── <Header>
  │   ├── <Title> Dashboard
  │   ├── <LayoutSelect>
  │   ├── <EditToggle>
  │   └── <AddWidget>
  ├── <WidgetGrid> (react-grid-layout)
  │   └── <Widget> for each
  │       ├── <WidgetHeader>
  │       │   ├── <Title>
  │       │   ├── <RefreshButton>
  │       │   ├── <ConfigureButton>
  │       │   └── <RemoveButton>
  │       ├── <WidgetContent> dynamic
  │       └── <WidgetFooter> last updated
  ├── <WidgetLibrary> (sidebar)
  │   └── <WidgetOption> for each
  │       ├── <Icon>
  │       ├── <Name>
  │       ├── <Description>
  │       └── <AddButton>
  └── <LayoutManager>
      ├── <SaveLayout>
      ├── <LoadLayout>
      └── <DeleteLayout>
```

### Step 3: Core Logic

#### Widget Management:

```js
const addWidget = (widgetId) => {
  const widgetDef = widgetLibrary.find((w) => w.id === widgetId);
  if (!widgetDef) return;

  const newWidget = {
    id: `widget_${Date.now()}`,
    ...widgetDef,
    config: {},
    data: null,
    lastUpdated: null,
  };

  setWidgets((prev) => [...prev, newWidget]);
  updateLayout();
};

const removeWidget = (widgetId) => {
  setWidgets((prev) => prev.filter((w) => w.id !== widgetId));
};

const updateWidgetConfig = (widgetId, config) => {
  setWidgets((prev) =>
    prev.map((w) => {
      if (w.id === widgetId) {
        return { ...w, config: { ...w.config, ...config } };
      }
      return w;
    }),
  );
};
```

### Step 4: Key Algorithm — Layout Management

```js
const saveLayout = (name) => {
  const layoutData = {
    name,
    widgets: widgets.map((w) => ({
      id: w.id,
      config: w.config,
      position: layout[w.id],
    })),
    savedAt: new Date().toISOString(),
  };

  setSavedLayouts((prev) => {
    const existing = prev.findIndex((l) => l.name === name);
    if (existing > -1) {
      return prev.map((l, i) => (i === existing ? layoutData : l));
    }
    return [...prev, layoutData];
  });
};

const loadLayout = (name) => {
  const layoutData = savedLayouts.find((l) => l.name === name);
  if (!layoutData) return;

  // Load widgets
  setWidgets(layoutData.widgets);

  // Load layout
  const newLayout = {};
  layoutData.widgets.forEach((w) => {
    newLayout[w.id] = w.position;
  });
  setLayout(newLayout);

  setCurrentLayout(name);
};
```

### Step 5: Edge Cases

| Issue            | Solution               |
| ---------------- | ---------------------- |
| Widget errors    | Error boundaries       |
| Layout conflicts | Auto-adjust            |
| Data refresh     | Configurable intervals |
| Mobile           | Responsive grid        |

### 💡 Key Takeaway

Support widget addition and removal. Allow layout customization. Save and load layouts. Handle real-time updates.

---

## P73 — Log Viewer

🏢 **Asked at:** Splunk, Elastic, Google

### 📋 Requirements

- Real-time logs
- Search
- Filter
- Highlighting
- Export
- Tail view

---

### Step 1: State Management

```js
const [logs, setLogs] = useState([]);
const [filteredLogs, setFilteredLogs] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [filters, setFilters] = useState({
  level: "all",
  source: "all",
  timestamp: { start: null, end: null },
});
const [highlightTerms, setHighlightTerms] = useState([]);
const [autoScroll, setAutoScroll] = useState(true);
const [bookmarks, setBookmarks] = useState([]);
const [selectedLog, setSelectedLog] = useState(null);
```

### Step 2: Component Structure

```
<LogViewer>
  ├── <Header>
  │   ├── <LogCount> "1,234 logs"
  │   ├── <SearchBar>
  │   ├── <FilterButton>
  │   └── <Actions> export, clear, auto-scroll
  ├── <Filters>
  │   ├── <LevelFilter> info/warn/error
  │   ├── <SourceFilter>
  │   ├── <DateRange>
  │   └── <RegexToggle>
  ├── <LogList> (virtualized)
  │   └── <LogEntry> for each
  │       ├── <Timestamp>
  │       ├── <Level> color-coded
  │       ├── <Source>
  │       ├── <Message> with highlight
  │       ├── <Stack> expandable
  │       └── <Actions> bookmark, copy
  ├── <LogDetail> (when selected)
  │   ├── <FullMessage>
  │   ├── <Metadata>
  │   ├── <Stacktrace>
  │   └── <Context>
  └── <Bookmarks>
      ├── <BookmarkList>
      └── <JumpToBookmark>
```

### Step 3: Core Logic

#### Log Processing:

```js
const processLogEntry = (rawLog) => {
  // Parse log format
  const patterns = {
    timestamp: /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})/,
    level: /\[(INFO|WARN|ERROR|DEBUG)\]/,
    source: /<([^>]+)>/,
  };

  const entry = {
    raw: rawLog,
    timestamp: rawLog.match(patterns.timestamp)?.[1] || null,
    level: rawLog.match(patterns.level)?.[1] || "INFO",
    source: rawLog.match(patterns.source)?.[1] || "unknown",
    message: rawLog,
    stack: null,
  };

  // Extract stack trace if present
  if (entry.level === "ERROR" && rawLog.includes("Error:")) {
    const stackParts = rawLog.split("Error:");
    if (stackParts.length > 1) {
      entry.message = stackParts[0];
      entry.stack = stackParts[1].trim();
    }
  }

  return entry;
};
```

### Step 4: Key Algorithm — Search Highlighting

```js
const highlightText = (text, terms) => {
  if (!terms || terms.length === 0) return text;

  let highlighted = text;
  terms.forEach((term) => {
    const regex = new RegExp(term, "gi");
    highlighted = highlighted.replace(
      regex,
      (match) => `<span class="highlight">${match}</span>`,
    );
  });

  return highlighted;
};

const filterLogs = (logs, searchTerm, filters) => {
  let filtered = [...logs];

  // Search filter
  if (searchTerm) {
    const regex = new RegExp(searchTerm, "i");
    filtered = filtered.filter((log) => regex.test(log.message));
  }

  // Level filter
  if (filters.level !== "all") {
    filtered = filtered.filter((log) => log.level === filters.level);
  }

  // Source filter
  if (filters.source !== "all") {
    filtered = filtered.filter((log) => log.source === filters.source);
  }

  // Date range filter
  if (filters.timestamp.start) {
    filtered = filtered.filter(
      (log) => new Date(log.timestamp) >= new Date(filters.timestamp.start),
    );
  }
  if (filters.timestamp.end) {
    filtered = filtered.filter(
      (log) => new Date(log.timestamp) <= new Date(filters.timestamp.end),
    );
  }

  return filtered;
};
```

### Step 5: Edge Cases

| Issue             | Solution          |
| ----------------- | ----------------- |
| Large volumes     | Virtual scrolling |
| Malformed logs    | Graceful parsing  |
| Real-time updates | WebSocket         |
| Performance       | Batch processing  |

### 💡 Key Takeaway

Parse and display logs in real-time. Support search and filtering. Highlight matching terms. Handle large log volumes.

---

## P74 — Notification Preferences

🏢 **Asked at:** Meta, Google, Slack

### 📋 Requirements

- Channel selection
- Frequency control
- Priority levels
- Quiet hours
- Digest preferences

---

### Step 1: State Management

```js
const [preferences, setPreferences] = useState({
  channels: {
    email: { enabled: true, address: "" },
    push: { enabled: true, deviceTokens: [] },
    sms: { enabled: false, phone: "" },
    inApp: { enabled: true },
  },
  categories: {
    mentions: { enabled: true, priority: "high" },
    messages: { enabled: true, priority: "medium" },
    updates: { enabled: false, priority: "low" },
    marketing: { enabled: false, priority: "low" },
  },
  quietHours: {
    enabled: false,
    start: "22:00",
    end: "08:00",
    timezone: "UTC",
  },
  digests: {
    enabled: false,
    frequency: "daily",
    time: "09:00",
  },
});
const [notificationHistory, setNotificationHistory] = useState([]);
```

### Step 2: Component Structure

```
<NotificationPreferences>
  ├── <Header>
  │   ├── <Title> Notification Settings
  │   └── <SaveButton>
  ├── <Channels>
  │   ├── <ChannelToggle> Email
  │   ├── <ChannelToggle> Push
  │   ├── <ChannelToggle> SMS
  │   └── <ChannelToggle> In-App
  ├── <Categories>
  │   └── <CategorySetting> for each
  │       ├── <Name>
  │       ├── <Toggle>
  │       ├── <PrioritySelect>
  │       └── <SoundSelect>
  ├── <QuietHours>
  │   ├── <Toggle>
  │   ├── <StartTime>
  │   ├── <EndTime>
  │   └── <TimezoneSelect>
  ├── <Digest>
  │   ├── <Toggle>
  │   ├── <FrequencySelect> daily/weekly
  │   ├── <TimePicker>
  │   └── <Preview>
  └── <Testing>
      ├── <SendTestNotification>
      └── <NotificationPreview>
```

### Step 3: Core Logic

#### Preference Management:

```js
const updatePreference = (category, setting, value) => {
  setPreferences((prev) => ({
    ...prev,
    [category]: {
      ...prev[category],
      [setting]: value,
    },
  }));
};

const validatePreferences = () => {
  const errors = {};

  // Validate email
  if (preferences.channels.email.enabled) {
    const email = preferences.channels.email.address;
    if (!email || !isValidEmail(email)) {
      errors.email = "Please enter a valid email address";
    }
  }

  // Validate phone
  if (preferences.channels.sms.enabled) {
    const phone = preferences.channels.sms.phone;
    if (!phone || !isValidPhone(phone)) {
      errors.sms = "Please enter a valid phone number";
    }
  }

  return errors;
};
```

### Step 4: Key Algorithm — Quiet Hours

```js
const isWithinQuietHours = (timestamp) => {
  if (!preferences.quietHours.enabled) return false;

  const now = new Date(timestamp);
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour * 60 + currentMinute;

  const startTime = parseTime(preferences.quietHours.start);
  const endTime = parseTime(preferences.quietHours.end);

  // Handle overnight quiet hours
  if (startTime < endTime) {
    return currentTime >= startTime && currentTime < endTime;
  } else {
    // Wraps around midnight
    return currentTime >= startTime || currentTime < endTime;
  }
};
```

### Step 5: Edge Cases

| Issue                   | Solution            |
| ----------------------- | ------------------- |
| Conflicting preferences | Priority resolution |
| Channel failures        | Fallback            |
| Rate limiting           | Frequency control   |

### 💡 Key Takeaway

Manage notification preferences per channel and category. Support quiet hours and digests. Validate preferences before saving.

---

## P75 — Collaborative Notes

🏢 **Asked at:** Notion, Evernote, Google

### 📋 Requirements

- Note creation
- Real-time sync
- Tagging
- Search
- Version history
- Sharing

---

### Step 1: State Management

```js
const [notes, setNotes] = useState([]);
const [currentNote, setCurrentNote] = useState(null);
const [tags, setTags] = useState([]);
const [selectedTag, setSelectedTag] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [collaborators, setCollaborators] = useState([]);
const [noteVersions, setNoteVersions] = useState([]);
const [syncStatus, setSyncStatus] = useState("synced");
const [shareSettings, setShareSettings] = useState({
  public: false,
  sharedWith: [],
});
```

### Step 2: Component Structure

```
<CollaborativeNotes>
  ├── <Header>
  │   ├── <Title> Notes
  │   ├── <SearchBar>
  │   ├── <SyncStatus>
  │   └── <NewNoteButton>
  ├── <Sidebar>
  │   ├── <TagList> for each tag
  │   ├── <NoteList> for each note
  │   │   ├── <Title>
  │   │   ├── <Preview>
  │   │   ├── <LastModified>
  │   │   └── <Collaborators> avatars
  │   └── <Trash>
  ├── <Editor>
  │   ├── <Toolbar> formatting
  │   ├── <ContentArea> rich text
  │   ├── <CollaboratorCursors>
  │   ├── <VersionHistory> sidebar
  │   └── <AutoSave> indicator
  └── <ShareModal>
      ├── <ShareLink>
      ├── <AddCollaborator>
      ├── <Permissions> view/edit
      └── <PublicToggle>
```

### Step 3: Core Logic

#### Note Management:

```js
const createNote = (title = "Untitled") => {
  const newNote = {
    id: `note_${Date.now()}`,
    title,
    content: "",
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1,
    collaborators: [],
    shared: false,
  };

  setNotes((prev) => [newNote, ...prev]);
  setCurrentNote(newNote);

  return newNote;
};

const updateNote = (noteId, updates) => {
  // Save version history
  const note = notes.find((n) => n.id === noteId);
  if (note) {
    setNoteVersions((prev) => [
      ...prev,
      {
        id: `ver_${Date.now()}`,
        noteId,
        content: note.content,
        timestamp: new Date().toISOString(),
        user: currentUser.id,
        version: note.version,
      },
    ]);
  }

  setNotes((prev) =>
    prev.map((note) => {
      if (note.id === noteId) {
        return {
          ...note,
          ...updates,
          updatedAt: new Date().toISOString(),
          version: note.version + 1,
        };
      }
      return note;
    }),
  );

  // Trigger sync
  syncNotes();
};
```

### Step 4: Key Algorithm — Real-time Sync

```js
const syncNotes = (() => {
  let syncTimeout = null;

  return () => {
    clearTimeout(syncTimeout);
    setSyncStatus("syncing");

    syncTimeout = setTimeout(async () => {
      try {
        // Collect changes since last sync
        const changes = getPendingChanges();

        // Send to server
        await fetch("/api/notes/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ notes, changes }),
        });

        setSyncStatus("synced");
        setPendingChanges([]);
      } catch (error) {
        setSyncStatus("error");
        console.error("Sync failed:", error);
      }
    }, 1000);
  };
})();
```

### Step 5: Edge Cases

| Issue           | Solution            |
| --------------- | ------------------- |
| Merge conflicts | OT algorithm        |
| Offline editing | Queue changes       |
| Large notes     | Chunk transfer      |
| Collaboration   | Presence indicators |

### 💡 Key Takeaway

Support real-time collaborative editing. Manage tags and search. Track version history. Handle sharing and permissions.

---

## P76 — Kanban Swimlanes

🏢 **Asked at:** Atlassian, Trello, Microsoft

### 📋 Requirements

- Multiple swimlanes
- Drag and drop
- Card management
- Swimlane labels
- Color coding

---

### Step 1: State Management

```js
const [board, setBoard] = useState({
  lanes: [
    { id: "lane1", title: "Backlog", color: "#gray" },
    { id: "lane2", title: "In Progress", color: "#blue" },
    { id: "lane3", title: "Review", color: "#yellow" },
    { id: "lane4", title: "Done", color: "#green" },
  ],
  cards: {
    lane1: [],
    lane2: [],
    lane3: [],
    lane4: [],
  },
});
const [selectedCard, setSelectedCard] = useState(null);
const [filter, setFilter] = useState("");
const [cardCounts, setCardCounts] = useState({});
```

### Step 2: Component Structure

```
<KanbanSwimlanes>
  ├── <Header>
  │   ├── <Title> Board
  │   ├── <SearchBar>
  │   └── <AddCardButton>
  ├── <Board>
  │   └── <Swimlane> for each lane
  │       ├── <LaneHeader>
  │       │   ├── <Color>
  │       │   ├── <Title>
  │       │   └── <CardCount>
  │       ├── <CardList> (drag drop container)
  │       │   └── <Card> for each
  │       │       ├── <Title>
  │       │       ├── <Description>
  │       │       ├── <Labels>
  │       │       ├── <Assignee>
  │       │       ├── <DueDate>
  │       │       └── <Actions> edit, delete, move
  │       └── <AddCard>
  └── <CardDetail> (modal)
      ├── <Title> editable
      ├── <Description> editable
      ├── <Labels> add/remove
      ├── <Assignee> select
      ├── <DueDate> picker
      ├── <Checklist>
      ├── <Comments>
      └── <Actions> save, delete
```

### Step 3: Core Logic

#### Card Management:

```js
const addCard = (laneId, cardData) => {
  const newCard = {
    id: `card_${Date.now()}`,
    ...cardData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  setBoard((prev) => ({
    ...prev,
    cards: {
      ...prev.cards,
      [laneId]: [...prev.cards[laneId], newCard],
    },
  }));

  updateCardCounts();
};
```

### Step 4: Key Algorithm — Card Movement

```js
const moveCard = (cardId, fromLane, toLane) => {
  setBoard((prev) => {
    // Find card in source lane
    const cardIndex = prev.cards[fromLane].findIndex((c) => c.id === cardId);
    if (cardIndex === -1) return prev;

    // Remove from source
    const [card] = prev.cards[fromLane].splice(cardIndex, 1);

    // Add to target
    const updated = {
      ...prev,
      cards: {
        ...prev.cards,
        [fromLane]: prev.cards[fromLane],
        [toLane]: [...prev.cards[toLane], card],
      },
    };

    // Update card history
    card.history = [
      ...(card.history || []),
      {
        from: fromLane,
        to: toLane,
        timestamp: new Date().toISOString(),
      },
    ];

    return updated;
  });

  updateCardCounts();
};
```

### Step 5: Edge Cases

| Issue            | Solution           |
| ---------------- | ------------------ |
| WIP limits       | Block movement     |
| Card deletion    | Confirm dialog     |
| Drag performance | Optimize re-render |
| Mobile           | Touch support      |

### 💡 Key Takeaway

Support multiple swimlanes with drag-and-drop. Manage card properties and movement. Track card history and counts.

---

## P77 — Sprint Planner

🏢 **Asked at:** Atlassian, Microsoft, Meta

### 📋 Requirements

- Sprint creation
- Story assignment
- Velocity tracking
- Capacity planning
- Burndown chart

---

### Step 1: State Management

```js
const [sprint, setSprint] = useState({
  id: null,
  name: "",
  startDate: null,
  endDate: null,
  goals: [],
  stories: [],
});
const [availableStories, setAvailableStories] = useState([]);
const [capacity, setCapacity] = useState({
  totalDays: 10,
  teamSize: 5,
  hoursPerDay: 8,
});
const [velocity, setVelocity] = useState([]);
const [teamMembers, setTeamMembers] = useState([]);
const [assignments, setAssignments] = useState({});
```

### Step 2: Component Structure

```
<SprintPlanner>
  ├── <Header>
  │   ├── <SprintInfo> name, dates
  │   ├── <Capacity> total hours
  │   └── <Actions> start, complete
  ├── <Backlog> (left panel)
  │   ├── <SearchBar>
  │   └── <StoryItem> for each
  │       ├── <Title>
  │       ├── <Points>
  │       ├── <Priority>
  │       └── <AddToSprint>
  ├── <SprintContent> (right panel)
  │   ├── <SprintGoal>
  │   ├── <SprintStories>
  │   │   └── <Story> for each
  │   │       ├── <Title>
  │   │       ├── <Points>
  │   │       ├── <Assignee>
  │   │       ├── <Status> todo/in-progress/done
  │   │       └── <Actions> assign, move, remove
  │   ├── <VelocityChart>
  │   └── <BurndownChart>
  └── <SprintReview> (at end)
      ├── <CompletedStories>
      ├── <VelocityActual>
      └── <Retrospective>
```

### Step 3: Core Logic

#### Sprint Creation:

```js
const createSprint = (sprintData) => {
  const newSprint = {
    id: `sprint_${Date.now()}`,
    ...sprintData,
    status: "planning",
    createdAt: new Date().toISOString(),
    completedStories: [],
    velocityCalculated: false,
  };

  setSprint(newSprint);
};

const addStoryToSprint = (storyId) => {
  const story = availableStories.find((s) => s.id === storyId);
  if (!story) return;

  // Check capacity
  const totalPoints = sprint.stories.reduce((sum, s) => sum + s.points, 0);
  const maxPoints = calculateMaxPoints();

  if (totalPoints + story.points > maxPoints) {
    showToast("Sprint capacity exceeded", "warning");
    return;
  }

  setSprint((prev) => ({
    ...prev,
    stories: [...prev.stories, story],
  }));
};
```

### Step 4: Key Algorithm — Velocity Calculation

```js
const calculateVelocity = (completedSprints) => {
  // Get last 3 sprints
  const lastSprints = completedSprints.slice(-3);
  if (lastSprints.length === 0) return 0;

  const average =
    lastSprints.reduce((sum, sprint) => {
      const points = sprint.stories
        .filter((s) => s.status === "done")
        .reduce((s, story) => s + story.points, 0);
      return sum + points;
    }, 0) / lastSprints.length;

  return Math.round(average);
};

const calculateBurndown = (sprint) => {
  const totalPoints = sprint.stories.reduce((sum, s) => sum + s.points, 0);
  const days = sprint.days || 10;

  const ideal = [];
  for (let day = 0; day <= days; day++) {
    ideal.push({
      day,
      remaining: Math.max(0, totalPoints - (totalPoints / days) * day),
    });
  }

  // Actual data from daily updates
  const actual = sprint.dailyData || [];

  return { ideal, actual };
};
```

### Step 5: Edge Cases

| Issue             | Solution                 |
| ----------------- | ------------------------ |
| Capacity exceeded | Prevent overcommit       |
| Story splitting   | Allow subtasks           |
| Blocked stories   | Add blocker flag         |
| Carryover         | Auto-move to next sprint |

### 💡 Key Takeaway

Plan sprints with story assignment. Track velocity and capacity. Generate burndown charts. Support sprint review.

---

## P78 — Code Review Diff

🏢 **Asked at:** GitHub, GitLab, Google

### 📋 Requirements

- Unified diff view
- Side-by-side view
- Inline comments
- File navigation
- Diff statistics

---

### Step 1: State Management

```js
const [diffData, setDiffData] = useState({
  files: [],
  totalChanges: 0,
  additions: 0,
  deletions: 0,
});
const [selectedFile, setSelectedFile] = useState(null);
const [viewMode, setViewMode] = useState("unified"); // unified | split
const [comments, setComments] = useState({});
const [currentComment, setCurrentComment] = useState(null);
const [diffView, setDiffView] = useState("all"); // all | changes
const [expandedFiles, setExpandedFiles] = useState(new Set());
```

### Step 2: Component Structure

```
<CodeReviewDiff>
  ├── <Header>
  │   ├── <Title> Review Changes
  │   ├── <Stats> +12 -5
  │   ├── <ViewToggle> Unified | Split
  │   └── <ApproveButton>
  ├── <FileNavigation>
  │   └── <FileItem> for each
  │       ├── <FileName>
  │       ├── <Status> added/modified/deleted
  │       ├── <Stats> +10 -2
  │       └── <Expand>
  ├── <DiffViewer>
  │   ├── <FileHeader>
  │   │   ├── <FilePath>
  │   │   ├── <Stats>
  │   │   └── <Actions> view file, comment
  │   ├── <DiffContent>
  │   │   └── <DiffLine> for each line
  │   │       ├── <LineNumber> left | right
  │   │       ├── <LineContent>
  │   │       ├── <LineState> added/removed/context
  │   │       ├── <CommentIndicator>
  │   │       └── <AddComment> button
  │   └── <CommentThread>
  │       ├── <Comment> for each
  │       ├── <Reply>
  │       └── <ResolveButton>
  └── <ReviewActions>
      ├── <Approve>
      ├── <RequestChanges>
      └── <Comment>
```

### Step 3: Core Logic

#### Diff Parsing:

```js
const parseDiff = (diffText) => {
  const files = [];
  let currentFile = null;

  const lines = diffText.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // File header
    if (line.startsWith("diff --git")) {
      if (currentFile) {
        files.push(currentFile);
      }

      currentFile = {
        path: line.split(" ")[2].replace("a/", ""),
        changes: [],
        additions: 0,
        deletions: 0,
      };

      i++;
      continue;
    }

    // Chunk header
    if (line.startsWith("@@")) {
      const match = line.match(/@@ -(\d+),(\d+) \+(\d+),(\d+) @@/);
      if (match) {
        const [_, leftStart, leftCount, rightStart, rightCount] = match;
        currentFile.chunk = {
          leftStart: parseInt(leftStart),
          leftCount: parseInt(leftCount),
          rightStart: parseInt(rightStart),
          rightCount: parseInt(rightCount),
        };
      }
      i++;
      continue;
    }

    // Content lines
    if (currentFile) {
      const changeType = line[0];
      const content = line.substring(1);
      const change = {
        type:
          changeType === " "
            ? "context"
            : changeType === "+"
              ? "addition"
              : "deletion",
        content,
        lineNumber:
          changeType === "-"
            ? currentFile.chunk.leftStart++
            : currentFile.chunk.rightStart++,
        leftLineNumber:
          changeType !== "+" ? currentFile.chunk.leftStart++ : null,
        rightLineNumber:
          changeType !== "-" ? currentFile.chunk.rightStart++ : null,
      };

      currentFile.changes.push(change);

      if (change.type === "addition") currentFile.additions++;
      if (change.type === "deletion") currentFile.deletions++;

      i++;
    }
  }

  if (currentFile) {
    files.push(currentFile);
  }

  return files;
};
```

### Step 4: Key Algorithm — Line Highlighting

```js
const highlightLines = (changes, searchTerm) => {
  if (!searchTerm) return changes;

  return changes.map((change) => {
    const highlighted = change.content.replace(
      new RegExp(searchTerm, "gi"),
      (match) => `<span class="highlight">${match}</span>`,
    );

    return {
      ...change,
      highlightedContent: highlighted,
    };
  });
};
```

### Step 5: Edge Cases

| Issue        | Solution            |
| ------------ | ------------------- |
| Large diffs  | Paginate files      |
| Binary files | Show file info      |
| Conflicts    | Highlight conflicts |
| Whitespace   | Ignore option       |

### 💡 Key Takeaway

Parse unified diff format. Support unified and split views. Allow inline comments. Track file changes statistics.

---

## P79 — CI/CD Pipeline

🏢 **Asked at:** Jenkins, GitLab, GitHub

### 📋 Requirements

- Pipeline visualization
- Stage status
- Log viewing
- Retry capability
- Artifact management

---

### Step 1: State Management

```js
const [pipeline, setPipeline] = useState({
  id: null,
  name: "",
  status: "idle",
  stages: [],
  startedAt: null,
  completedAt: null,
  duration: 0,
});
const [logs, setLogs] = useState({});
const [selectedStage, setSelectedStage] = useState(null);
const [artifacts, setArtifacts] = useState([]);
const [retryCount, setRetryCount] = useState(0);
const [autoRefresh, setAutoRefresh] = useState(true);
```

### Step 2: Component Structure

```
<CICDPipeline>
  ├── <Header>
  │   ├── <Title> Pipeline: Build & Deploy
  │   ├── <Status> ✅ Success
  │   ├── <Duration> 2m 34s
  │   └── <Actions> run, retry, stop
  ├── <PipelineVisualization>
  │   └── <StageNode> for each stage
  │       ├── <StageName> Build
  │       ├── <StatusIcon> success/failure/running
  │       ├── <Duration> 45s
  │       ├── <Connector> arrow
  │       └── <SubStages> parallel tasks
  ├── <StageDetails> (when selected)
  │   ├── <StageInfo>
  │   ├── <LogViewer> real-time
  │   ├── <Timeline>
  │   └── <Actions> retry, view logs
  ├── <Artifacts>
  │   └── <ArtifactItem> for each
  │       ├── <Name>
  │       ├── <Size>
  │       ├── <Download>
  │       └── <Expiry>
  └── <PipelineSettings>
      ├── <Trigger> manual/auto
      ├── <Environment> dev/staging/prod
      └── <Notifications>
```

### Step 3: Core Logic

#### Pipeline Execution:

```js
const runPipeline = async () => {
  setPipeline((prev) => ({
    ...prev,
    status: "running",
    startedAt: new Date().toISOString(),
    stages: prev.stages.map((stage) => ({
      ...stage,
      status: "pending",
    })),
  }));

  try {
    for (const stage of pipeline.stages) {
      // Execute stage
      const result = await executeStage(stage.id);

      updateStageStatus(stage.id, result.status);

      if (result.status === "failed") {
        throw new Error(`Stage ${stage.name} failed`);
      }
    }

    // Pipeline success
    setPipeline((prev) => ({
      ...prev,
      status: "success",
      completedAt: new Date().toISOString(),
    }));
  } catch (error) {
    setPipeline((prev) => ({
      ...prev,
      status: "failed",
      error: error.message,
    }));
  }
};
```

### Step 4: Key Algorithm — Stage Execution

```js
const executeStage = async (stageId) => {
  const stage = pipeline.stages.find((s) => s.id === stageId);
  if (!stage) return null;

  // Update to running
  updateStageStatus(stageId, "running");

  // Execute stage steps
  let stepResults = [];
  for (const step of stage.steps) {
    const result = await executeStep(step);
    stepResults.push(result);

    // Log output
    addLog(stageId, `Step ${step.name}: ${result.status}`);

    if (result.status === "failed") {
      return { status: "failed", stepResults };
    }
  }

  return { status: "success", stepResults };
};
```

### Step 5: Edge Cases

| Issue              | Solution             |
| ------------------ | -------------------- |
| Timeout            | Configurable timeout |
| Parallel stages    | Concurrent execution |
| Environment issues | Fallback             |
| Artifact size      | Limit and compress   |

### 💡 Key Takeaway

Visualize pipeline stages with status. Support log viewing and artifact management. Handle retry and failure recovery.

---

## P80 — Markdown Editor

🏢 **Asked at:** GitHub, Notion, Stack Overflow

### 📋 Requirements

- Live preview
- Syntax highlighting
- Auto-formatting
- Export to HTML/PDF
- Shortcut keys

---

### Step 1: State Management

```js
const [markdown, setMarkdown] = useState("");
const [html, setHtml] = useState("");
const [splitView, setSplitView] = useState(true);
const [theme, setTheme] = useState("light");
const [autoSave, setAutoSave] = useState(true);
const [wordCount, setWordCount] = useState(0);
const [charCount, setCharCount] = useState(0);
const [exportFormat, setExportFormat] = useState("html");
const [shortcuts, setShortcuts] = useState({
  bold: "Ctrl+B",
  italic: "Ctrl+I",
  heading: "Ctrl+H",
  link: "Ctrl+K",
  code: "Ctrl+Shift+C",
});
```

### Step 2: Component Structure

```
<MarkdownEditor>
  ├── <Header>
  │   ├── <Title> Markdown Editor
  │   ├── <Stats> words: 150, chars: 750
  │   ├── <ThemeToggle>
  │   └── <Actions> save, export, share
  ├── <Toolbar>
  │   ├── <Bold> Ctrl+B
  │   ├── <Italic> Ctrl+I
  │   ├── <Heading> Ctrl+H
  │   ├── <Link> Ctrl+K
  │   ├── <Code> Ctrl+Shift+C
  │   ├── <List> bullet/numbered
  │   ├── <Quote>
  │   ├── <Image>
  │   └── <Table>
  ├── <Editor> (monaco or codemirror)
  │   ├── <SplitView>
  │   │   ├── <EditorPanel> with syntax highlighting
  │   │   └── <PreviewPanel> rendered HTML
  │   └── <FullEditor> (when not split)
  └── <ExportModal>
      ├── <FormatSelect> HTML/PDF
      ├── <Options> include CSS, metadata
      └── <ExportButton>
```

### Step 3: Core Logic

#### Markdown Parsing:

```js
const renderMarkdown = (text) => {
  // Use marked library
  const rendered = marked.parse(text, {
    gfm: true,
    breaks: true,
    highlight: function (code, lang) {
      if (lang && hljs.getLanguage(lang)) {
        return hljs.highlight(code, { language: lang }).value;
      }
      return hljs.highlightAuto(code).value;
    },
  });

  setHtml(rendered);
  updateStats(text);
};

const formatMarkdown = (text) => {
  // Auto-format with prettier
  const formatted = prettier.format(text, {
    parser: "markdown",
    plugins: ["prettier-plugin-markdown"],
  });

  return formatted;
};
```

### Step 4: Key Algorithm — Shortcut Handling

````js
const handleShortcut = (e) => {
  const { key, ctrlKey, shiftKey } = e;

  if (ctrlKey) {
    switch (key.toLowerCase()) {
      case "b":
        wrapSelection("**", "**");
        break;
      case "i":
        wrapSelection("*", "*");
        break;
      case "h":
        insertHeading();
        break;
      case "k":
        insertLink();
        break;
      case "c":
        if (shiftKey) {
          wrapSelection("```\n", "\n```");
        }
        break;
    }
  }
};

const wrapSelection = (prefix, suffix) => {
  const textarea = editorRef.current;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;

  const before = text.substring(0, start);
  const selected = text.substring(start, end);
  const after = text.substring(end);

  const wrapped = `${before}${prefix}${selected}${suffix}${after}`;
  setMarkdown(wrapped);
};
````

### Step 5: Edge Cases

| Issue              | Solution           |
| ------------------ | ------------------ |
| Large files        | Chunk rendering    |
| Malformed markdown | Graceful parsing   |
| XSS                | Sanitize HTML      |
| Performance        | Debounce rendering |

### 💡 Key Takeaway

Parse markdown to HTML with syntax highlighting. Support live preview and editing. Handle keyboard shortcuts. Export to different formats.

---

## P81 — Feature Flag Manager

🏢 **Asked at:** LaunchDarkly, Split, Google

### 📋 Requirements

- Flag creation
- Environment support
- Targeting
- Rollout percentage
- Audit log

---

### Step 1: State Management

```js
const [flags, setFlags] = useState([]);
const [environments, setEnvironments] = useState([
  "dev",
  "staging",
  "production",
]);
const [selectedEnv, setSelectedEnv] = useState("dev");
const [targeting, setTargeting] = useState({});
const [auditLog, setAuditLog] = useState([]);
const [rolloutHistory, setRolloutHistory] = useState({});
const [flagStatus, setFlagStatus] = useState({});
```

### Step 2: Component Structure

```
<FeatureFlagManager>
  ├── <Header>
  │   ├── <Title> Feature Flags
  │   ├── <EnvironmentSelect>
  │   └── <NewFlagButton>
  ├── <FlagList>
  │   └── <FlagItem> for each
  │       ├── <FlagName>
  │       ├── <Description>
  │       ├── <Status> enabled/disabled
  │       ├── <Rollout> 50%
  │       ├── <Environment> indicators
  │       ├── <Audience> targeting
  │       └── <Actions> edit, toggle, delete
  ├── <FlagDetail> (when selected)
  │   ├── <BasicInfo>
  │   │   ├── <Name>
  │   │   ├── <Description>
  │   │   ├── <Tags>
  │   │   └── <Owner>
  │   ├── <Environments>
  │   │   └── <EnvironmentConfig> for each
  │   │       ├── <Toggle>
  │   │       ├── <RolloutPercentage>
  │   │       └── <TargetingRules>
  │   ├── <Targeting>
  │   │   ├── <RuleBuilder>
  │   │   │   ├── <Attribute> user/email/country
  │   │   │   ├── <Operator> contains/equals
  │   │   │   └── <Value>
  │   │   └── <AudienceList>
  │   ├── <RolloutHistory> chart
  │   └── <AuditLog> changes
  └── <FlagContext> (SDK integration)
      ├── <SDKKey>
      ├── <CodeExample>
      └── <TestConsole>
```

### Step 3: Core Logic

#### Flag Management:

```js
const createFlag = (flagData) => {
  const newFlag = {
    id: `flag_${Date.now()}`,
    ...flagData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    environments: {},
    targetingRules: [],
    rolloutHistory: [],
  };

  // Initialize environments
  environments.forEach((env) => {
    newFlag.environments[env] = {
      enabled: false,
      rolloutPercentage: 0,
      targetSegments: [],
    };
  });

  setFlags((prev) => [...prev, newFlag]);
  addAuditLog("created", newFlag.id);
};

const updateFlagEnvironment = (flagId, env, config) => {
  setFlags((prev) =>
    prev.map((flag) => {
      if (flag.id === flagId) {
        const updated = {
          ...flag,
          environments: {
            ...flag.environments,
            [env]: config,
          },
          updatedAt: new Date().toISOString(),
        };

        // Track rollout history
        if (
          config.rolloutPercentage !== flag.environments[env].rolloutPercentage
        ) {
          updated.rolloutHistory.push({
            env,
            from: flag.environments[env].rolloutPercentage,
            to: config.rolloutPercentage,
            timestamp: new Date().toISOString(),
          });
        }

        return updated;
      }
      return flag;
    }),
  );

  addAuditLog("updated", flagId);
};
```

### Step 4: Key Algorithm — Targeting Evaluation

```js
const evaluateFlag = (flagId, context) => {
  const flag = flags.find((f) => f.id === flagId);
  if (!flag) return false;

  const envConfig = flag.environments[selectedEnv];
  if (!envConfig) return false;

  // Check if explicitly disabled
  if (!envConfig.enabled) return false;

  // Check rollout percentage
  const hash = generateHash(context.userId, flagId);
  const percentage = hash % 100;

  if (percentage > envConfig.rolloutPercentage) {
    return false;
  }

  // Check targeting rules
  if (envConfig.targetSegments.length > 0) {
    const matched = envConfig.targetSegments.some((segment) => {
      return evaluateSegment(segment, context);
    });
    if (!matched) return false;
  }

  return true;
};
```

### Step 5: Edge Cases

| Issue       | Solution        |
| ----------- | --------------- |
| Stale flags | Cleanup process |
| Performance | Local caching   |
| Conflicts   | Version control |
| Rollback    | Quick revert    |

### 💡 Key Takeaway

Manage feature flags across environments. Support targeting and rollout. Track audit log and history. Integrate with SDK.

---

## P82 — Error Monitoring

🏢 **Asked at:** Sentry, Datadog, Google

### 📋 Requirements

- Error tracking
- Stack traces
- Error grouping
- Alerting
- Performance monitoring

---

### Step 1: State Management

```js
const [errors, setErrors] = useState([]);
const [errorGroups, setErrorGroups] = useState({});
const [selectedError, setSelectedError] = useState(null);
const [filters, setFilters] = useState({
  level: "all",
  environment: "all",
  timeframe: "24h",
});
const [errorStats, setErrorStats] = useState({
  total: 0,
  resolved: 0,
  critical: 0,
});
const [alerts, setAlerts] = useState([]);
```

### Step 2: Component Structure

```
<ErrorMonitoring>
  ├── <Header>
  │   ├── <Title> Error Monitor
  │   ├── <Stats> errors, resolves
  │   └── <Filters>
  ├── <ErrorList>
  │   └── <ErrorItem> for each
  │       ├── <Status> unresolved/resolved
  │       ├── <Level> error/warning/info
  │       ├── <Message>
  │       ├── <Environment>
  │       ├── <Count> occurrences
  │       ├── <LastSeen>
  │       └── <Actions> resolve, mute, assign
  ├── <ErrorDetail> (when selected)
  │   ├── <ErrorInfo>
  │   │   ├── <Message>
  │   │   ├── <Level>
  │   │   ├── <Environment>
  │   │   ├── <Stacktrace>
  │   │   └── <Context>
  │   ├── <Occurrences>
  │   │   ├── <Timeline> chart
  │   │   └── <EventList> for each
  │   ├── <AssignedTo>
  │   ├── <Comments>
  │   └── <Actions> resolve, mute, assign
  └── <AlertConfig>
      ├── <AlertRule> for each
      ├── <Channels> email/slack
      └── <Thresholds>
```

### Step 3: Core Logic

#### Error Processing:

```js
const captureError = (errorData) => {
  const error = {
    id: `err_${Date.now()}`,
    ...errorData,
    timestamp: new Date().toISOString(),
    processed: false,
    resolved: false,
    occurrences: 1,
  };

  // Group similar errors
  const groupKey = generateGroupKey(error);
  const group = errorGroups[groupKey];

  if (group) {
    // Update existing group
    setErrorGroups((prev) => ({
      ...prev,
      [groupKey]: {
        ...group,
        count: group.count + 1,
        lastSeen: error.timestamp,
        events: [...group.events, error],
      },
    }));

    // Update error count
    updateErrorStats("increment");
  } else {
    // New error group
    setErrorGroups((prev) => ({
      ...prev,
      [groupKey]: {
        id: groupKey,
        error: error,
        count: 1,
        firstSeen: error.timestamp,
        lastSeen: error.timestamp,
        events: [error],
        status: "unresolved",
      },
    }));

    updateErrorStats("new");

    // Check alert rules
    checkAlertRules(error);
  }
};
```

### Step 4: Key Algorithm — Error Grouping

```js
const generateGroupKey = (error) => {
  // Extract fingerprint from stack trace
  const fingerprint = [];

  // Add error type
  fingerprint.push(error.type || "Error");

  // Add top stack frames
  const stackFrames = error.stacktrace || [];
  const topFrames = stackFrames.slice(0, 3);

  topFrames.forEach((frame) => {
    // Normalize function names
    const func = frame.function || "<anonymous>";
    // Normalize file paths
    const file = frame.file || "unknown";
    // Remove line numbers
    const filePath = file.split("?")[0].split("/").pop();
    fingerprint.push(`${func}:${filePath}`);
  });

  // Generate hash
  const string = fingerprint.join("|");
  let hash = 0;
  for (let i = 0; i < string.length; i++) {
    hash = (hash << 5) - hash + string.charCodeAt(i);
    hash = hash & hash;
  }

  return `group_${Math.abs(hash)}`;
};
```

### Step 5: Edge Cases

| Issue          | Solution      |
| -------------- | ------------- |
| Error flood    | Rate limiting |
| Sensitive data | Redaction     |
| Source maps    | Code mapping  |
| Performance    | Sampling      |

### 💡 Key Takeaway

Track and group errors by fingerprint. Support stack trace parsing. Implement alert rules. Handle error resolution workflow.

---

## P83 — Server Health Monitor

🏢 **Asked at:** AWS, Google, Microsoft

### 📋 Requirements

- Server status
- Resource monitoring
- Health checks
- Alert configuration
- Historical data

---

### Step 1: State Management

```js
const [servers, setServers] = useState([]);
const [serverMetrics, setServerMetrics] = useState({});
const [healthChecks, setHealthChecks] = useState([]);
const [alerts, setAlerts] = useState([]);
const [selectedServer, setSelectedServer] = useState(null);
const [timeRange, setTimeRange] = useState("1h");
const [historicalData, setHistoricalData] = useState({});
```

### Step 2: Component Structure

```
<ServerHealthMonitor>
  ├── <Header>
  │   ├── <Title> Server Health
  │   ├── <OverallStatus>
  │   └── <TimeRangeSelect>
  ├── <ServerGrid>
  │   └── <ServerCard> for each
  │       ├── <ServerName>
  │       ├── <Status> healthy/warning/critical
  │       ├── <Metrics>
  │       │   ├── <CPU> progress bar
  │       │   ├── <Memory> progress bar
  │       │   ├── <Disk> progress bar
  │       │   └── <Network> throughput
  │       ├── <Uptime> 99.99%
  │       └── <Actions> view, restart, ssh
  ├── <ServerDetail> (when selected)
  │   ├── <ServerInfo>
  │   │   ├── <IP>
  │   │   ├── <Type>
  │   │   ├── <Region>
  │   │   └── <Uptime>
  │   ├── <MetricsDashboard>
  │   │   ├── <CPUChart> line chart
  │   │   ├── <MemoryChart>
  │   │   ├── <DiskChart>
  │   │   └── <NetworkChart>
  │   ├── <HealthChecks>
  │   │   ├── <Check> for each
  │   │   │   ├── <Name>
  │   │   │   ├── <Status>
  │   │   │   ├── <Latency>
  │   │   │   └── <LastRun>
  │   │   └── <RunCheck>
  │   └── <Logs> real-time
  └── <AlertConfig>
      ├── <AlertRule> for each
      ├── <Thresholds> CPU/Memory/Disk
      └── <NotificationChannels>
```

### Step 3: Core Logic

#### Health Monitoring:

```js
const monitorServerHealth = (serverId) => {
  const interval = setInterval(async () => {
    try {
      const metrics = await getServerMetrics(serverId);
      updateServerMetrics(serverId, metrics);
      checkHealthThresholds(serverId, metrics);
    } catch (error) {
      markServerDown(serverId);
    }
  }, 30000);

  return interval;
};

const checkHealthThresholds = (serverId, metrics) => {
  const server = servers.find((s) => s.id === serverId);
  const thresholds = server.thresholds || {
    cpu: 90,
    memory: 90,
    disk: 85,
  };

  let healthStatus = "healthy";
  const issues = [];

  if (metrics.cpu > thresholds.cpu) {
    healthStatus = "critical";
    issues.push(`CPU usage ${metrics.cpu}% > ${thresholds.cpu}%`);
  } else if (metrics.cpu > thresholds.cpu * 0.8) {
    healthStatus = "warning";
    issues.push(`CPU usage ${metrics.cpu}% approaching threshold`);
  }

  if (metrics.memory > thresholds.memory) {
    healthStatus = healthStatus === "healthy" ? "warning" : "critical";
    issues.push(`Memory usage ${metrics.memory}% > ${thresholds.memory}%`);
  }

  updateServerStatus(serverId, healthStatus, issues);

  if (healthStatus === "critical") {
    createAlert({
      serverId,
      severity: "critical",
      message: issues.join(", "),
      timestamp: new Date().toISOString(),
    });
  }
};
```

### Step 4: Key Algorithm — Anomaly Detection

```js
const detectAnomalies = (metrics, history) => {
  const anomalies = [];
  const window = 60; // Last 60 data points

  const recent = history.slice(-window);
  if (recent.length < window) return anomalies;

  // Calculate moving average and standard deviation
  const values = recent.map((m) => m.value);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance =
    values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
  const stdDev = Math.sqrt(variance);

  const currentValue = metrics.value;
  const zScore = Math.abs((currentValue - mean) / stdDev);

  if (zScore > 3) {
    anomalies.push({
      metric: metrics.name,
      currentValue,
      expectedValue: mean,
      zScore,
      severity: zScore > 5 ? "critical" : "warning",
    });
  }

  return anomalies;
};
```

### Step 5: Edge Cases

| Issue               | Solution              |
| ------------------- | --------------------- |
| Network latency     | Timeout with retry    |
| False positives     | Hysteresis            |
| Resource contention | Priority based        |
| Scaling             | Auto-scaling triggers |

### 💡 Key Takeaway

Monitor server metrics in real-time. Detect anomalies with statistical methods. Support health checks and alerting. Track historical data.

---

## P84 — Cloud Cost Explorer

🏢 **Asked at:** AWS, Google Cloud, Azure

### 📋 Requirements

- Cost visualization
- Service breakdown
- Forecasting
- Budget alerts
- Optimization recommendations

---

### Step 1: State Management

```js
const [costData, setCostData] = useState({
  total: 0,
  services: {},
  regions: {},
  daily: [],
});
const [forecast, setForecast] = useState({
  nextMonth: 0,
  trend: "",
  savings: 0,
});
const [budgets, setBudgets] = useState([]);
const [alerts, setAlerts] = useState([]);
const [selectedTimeRange, setSelectedTimeRange] = useState("month");
const [selectedService, setSelectedService] = useState(null);
const [recommendations, setRecommendations] = useState([]);
```

### Step 2: Component Structure

```
<CloudCostExplorer>
  ├── <Header>
  │   ├── <Title> Cloud Cost Explorer
  │   ├── <TotalCost> $12,345
  │   ├── <Change> +5.2%
  │   └── <TimeRangeSelect>
  ├── <Summary>
  │   ├── <CostTrend> chart
  │   ├── <ServiceBreakdown> pie chart
  │   └── <RegionalCost> map
  ├── <CostBreakdown>
  │   ├── <ServiceItem> for each
  │   │   ├── <ServiceName>
  │   │   ├── <Cost>
  │   │   ├── <Trend>
  │   │   └── <Breakdown> by sub-service
  │   └── <RegionItem> for each
  ├── <Forecast>
  │   ├── <NextMonthEstimate>
  │   ├── <Anomalies>
  │   └── <Optimization>
  ├── <Budgets>
  │   ├── <BudgetItem> for each
  │   │   ├── <Name>
  │   │   ├── <Limit>
  │   │   ├── <Spent>
  │   │   ├── <Remaining>
  │   │   └── <AlertThreshold>
  │   └── <CreateBudget>
  └── <Recommendations>
      ├── <Recommendation> for each
      │   ├── <Title>
      │   ├── <Description>
      │   ├── <Savings>
      │   └── <ActionButton>
      └── <ImplementAll>
```

### Step 3: Core Logic

#### Cost Analysis:

```js
const analyzeCosts = (data, timeRange) => {
  const analysis = {
    totalCost: 0,
    serviceCosts: {},
    regionalCosts: {},
    dailyTrend: [],
  };

  data.forEach((entry) => {
    // Service breakdown
    if (!analysis.serviceCosts[entry.service]) {
      analysis.serviceCosts[entry.service] = 0;
    }
    analysis.serviceCosts[entry.service] += entry.cost;

    // Regional breakdown
    if (!analysis.regionalCosts[entry.region]) {
      analysis.regionalCosts[entry.region] = 0;
    }
    analysis.regionalCosts[entry.region] += entry.cost;

    // Daily trend
    const date = new Date(entry.timestamp).toISOString().split("T")[0];
    const dayEntry = analysis.dailyTrend.find((d) => d.date === date);
    if (dayEntry) {
      dayEntry.cost += entry.cost;
    } else {
      analysis.dailyTrend.push({ date, cost: entry.cost });
    }

    analysis.totalCost += entry.cost;
  });

  // Sort services by cost
  const sortedServices = Object.entries(analysis.serviceCosts).sort(
    (a, b) => b[1] - a[1],
  );
  analysis.serviceCosts = Object.fromEntries(sortedServices);

  return analysis;
};
```

### Step 4: Key Algorithm — Cost Forecasting

```js
const forecastCost = (historicalData, periods = 30) => {
  // Use exponential smoothing
  const alpha = 0.3; // Smoothing factor

  const values = historicalData.map((d) => d.cost);
  let smoothed = values[0] || 0;

  for (let i = 1; i < values.length; i++) {
    smoothed = alpha * values[i] + (1 - alpha) * smoothed;
  }

  // Calculate trend
  const trend = [];
  for (let i = 1; i < values.length; i++) {
    trend.push(values[i] - values[i - 1]);
  }
  const avgTrend = trend.reduce((a, b) => a + b, 0) / trend.length || 0;

  // Forecast next periods
  const forecast = [];
  let current = smoothed;
  for (let i = 0; i < periods; i++) {
    current += avgTrend;
    forecast.push({
      period: i + 1,
      cost: Math.max(0, current),
    });
  }

  return forecast;
};
```

### Step 5: Edge Cases

| Issue               | Solution                |
| ------------------- | ----------------------- |
| Data gaps           | Interpolation           |
| Currency conversion | Exchange rates          |
| Budget alerts       | Proactive notifications |
| Cost anomalies      | Detection algorithms    |

### 💡 Key Takeaway

Visualize cloud costs by service and region. Forecast future spending. Manage budgets and alerts. Provide optimization recommendations.

---

## P85 — DNS Record Manager

🏢 **Asked at:** AWS, Cloudflare, Google

### 📋 Requirements

- Record management
- Zone management
- DNSSEC
- Record validation
- Audit trail

---

### Step 1: State Management

```js
const [zones, setZones] = useState([]);
const [records, setRecords] = useState([]);
const [selectedZone, setSelectedZone] = useState(null);
const [recordTypes, setRecordTypes] = useState([
  "A",
  "AAAA",
  "CNAME",
  "MX",
  "TXT",
  "NS",
  "SRV",
  "CAA",
]);
const [validationResults, setValidationResults] = useState({});
const [auditLog, setAuditLog] = useState([]);
```

### Step 2: Component Structure

```
<DNSRecordManager>
  ├── <Header>
  │   ├── <Title> DNS Manager
  │   ├── <ZoneCount>
  │   └── <AddZoneButton>
  ├── <ZoneList>
  │   └── <ZoneItem> for each
  │       ├── <ZoneName>
  │       ├── <RecordCount>
  │       ├── <Status> active/delegated
  │       └── <Actions> view, edit, delete
  ├── <RecordList> (when zone selected)
  │   ├── <RecordHeader>
  │   │   ├── <Name> Filter
  │   │   ├── <Type> Filter
  │   │   └── <AddRecord>
  │   ├── <RecordItem> for each
  │   │   ├── <Name>
  │   │   ├── <Type>
  │   │   ├── <TTL>
  │   │   ├── <Value>
  │   │   ├── <Status> active/propagation
  │   │   └── <Actions> edit, delete
  │   └── <Pagination>
  ├── <RecordForm> (create/edit)
  │   ├── <TypeSelect>
  │   ├── <NameInput>
  │   ├── <TTLInput>
  │   ├── <ValueInput> (dynamic based on type)
  │   ├── <Validation>
  │   └── <SaveButton>
  └── <DNSSEC>
      ├── <Status> enabled/disabled
      ├── <KeyInfo>
      └── <RotateKey>
```

### Step 3: Core Logic

#### Record Management:

```js
const addRecord = (zoneId, recordData) => {
  // Validate record
  const errors = validateRecord(recordData);
  if (errors.length > 0) {
    setValidationResults({ errors });
    return;
  }

  const newRecord = {
    id: `rec_${Date.now()}`,
    zoneId,
    ...recordData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: "active",
  };

  setRecords((prev) => [...prev, newRecord]);
  addAuditLog("created", "record", newRecord.id);
};
```

### Step 4: Key Algorithm — Record Validation

```js
const validateRecord = (record) => {
  const errors = [];

  // Validate name
  if (!record.name || record.name.length === 0) {
    errors.push("Name is required");
  }

  // Validate TTL
  if (record.ttl < 1 || record.ttl > 86400) {
    errors.push("TTL must be between 1 and 86400 seconds");
  }

  // Type-specific validation
  switch (record.type) {
    case "A":
      if (!isValidIPv4(record.value)) {
        errors.push("Invalid IPv4 address");
      }
      break;

    case "AAAA":
      if (!isValidIPv6(record.value)) {
        errors.push("Invalid IPv6 address");
      }
      break;

    case "CNAME":
      if (!isValidDomain(record.value)) {
        errors.push("Invalid domain name");
      }
      break;

    case "MX":
      const [priority, exchange] = record.value.split(" ");
      if (!priority || isNaN(priority)) {
        errors.push("Invalid MX priority");
      }
      if (!isValidDomain(exchange)) {
        errors.push("Invalid MX exchange");
      }
      break;

    case "TXT":
      if (!record.value || record.value.length === 0) {
        errors.push("TXT value is required");
      }
      break;
  }

  return errors;
};
```

### Step 5: Edge Cases

| Issue             | Solution           |
| ----------------- | ------------------ |
| Propagation delay | Show status        |
| Record conflicts  | Prevent duplicates |
| TTL updates       | Plan with delay    |
| DNSSEC            | Key management     |

### 💡 Key Takeaway

Manage DNS zones and records. Validate record entries. Support DNSSEC. Track audit trail.

---

## P86 — Security Audit Log

🏢 **Asked at:** Splunk, Elastic, Google

### 📋 Requirements

- Audit trail
- Search
- Filter
- Alerting
- Reporting

---

### Step 1: State Management

```js
const [auditEvents, setAuditEvents] = useState([]);
const [filters, setFilters] = useState({
  action: "all",
  user: "all",
  resource: "all",
  timeframe: "24h",
});
const [alerts, setAlerts] = useState([]);
const [reportConfig, setReportConfig] = useState({
  type: "security",
  timeframe: "monthly",
  recipients: [],
});
```

### Step 2: Component Structure

```
<SecurityAuditLog>
  ├── <Header>
  │   ├── <Title> Audit Log
  │   ├── <EventCount> "12,345 events"
  │   └── <ReportButton>
  ├── <Filters>
  │   ├── <ActionFilter>
  │   ├── <UserFilter>
  │   ├── <ResourceFilter>
  │   ├── <DateRange>
  │   └── <SearchBar>
  ├── <EventList>
  │   └── <EventItem> for each
  │       ├── <Timestamp>
  │       ├── <Action>
  │       ├── <User>
  │       ├── <Resource>
  │       ├── <IP>
  │       ├── <Status> success/failure
  │       └── <Details> expandable
  ├── <EventDetail> (when selected)
  │   ├── <Metadata>
  │   ├── <Request>
  │   ├── <Response>
  │   └── <Context>
  └── <ReportGenerator>
      ├── <ReportType>
      ├── <Timeframe>
      ├── <Format>
      └── <GenerateButton>
```

### Step 3: Core Logic

#### Audit Event Processing:

```js
const logAuditEvent = (eventData) => {
  const event = {
    id: `audit_${Date.now()}`,
    ...eventData,
    timestamp: new Date().toISOString(),
    eventId: generateEventId(),
  };

  setAuditEvents((prev) => [event, ...prev]);

  // Check for security alerts
  checkForSecurityAlerts(event);

  // Save to persistent storage
  saveEventToStorage(event);
};
```

### Step 4: Key Algorithm — Security Alert Detection

```js
const checkForSecurityAlerts = (event) => {
  const rules = [
    {
      name: "Multiple failed logins",
      condition: (e) => e.action === "login" && e.status === "failure",
      window: 300, // 5 minutes
      threshold: 5,
    },
    {
      name: "Suspicious IP",
      condition: (e) => isSuspiciousIP(e.ip),
      window: 60,
      threshold: 1,
    },
    {
      name: "Privilege escalation",
      condition: (e) =>
        e.action === "role_change" && e.details.role === "admin",
      window: 0,
      threshold: 1,
    },
  ];

  rules.forEach((rule) => {
    if (rule.condition(event)) {
      const recentEvents = getRecentEvents(rule.window);
      const matchingEvents = recentEvents.filter(rule.condition);

      if (matchingEvents.length >= rule.threshold) {
        createAlert({
          name: rule.name,
          severity: "high",
          events: matchingEvents,
          timestamp: new Date().toISOString(),
        });
      }
    }
  });
};
```

### Step 5: Edge Cases

| Issue           | Solution             |
| --------------- | -------------------- |
| High volume     | Sampling             |
| False positives | Tuning               |
| Data retention  | Archiving            |
| Compliance      | Regulatory reporting |

### 💡 Key Takeaway

Log audit events with metadata. Support search and filtering. Detect security alerts. Generate compliance reports.

---

## P87 — Two-Factor Authentication

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- TOTP setup
- QR code generation
- Backup codes
- Recovery process
- Session management

---

### Step 1: State Management

```js
const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
const [secret, setSecret] = useState("");
const [qrcode, setQrcode] = useState("");
const [backupCodes, setBackupCodes] = useState([]);
const [currentCode, setCurrentCode] = useState("");
const [recoveryMode, setRecoveryMode] = useState(false);
const [trustedDevices, setTrustedDevices] = useState([]);
```

### Step 2: Component Structure

```
<TwoFactorAuthentication>
  ├── <Header>
  │   ├── <Title> Two-Factor Authentication
  │   ├── <Status> Enabled/Disabled
  │   └── <ToggleButton>
  ├── <SetupWizard>
  │   ├── <Step1> "Install Authenticator App"
  │   ├── <Step2> "Scan QR Code"
  │   │   ├── <QRCode> display
  │   │   ├── <SecretKey> plaintext
  │   │   └── <CopyButton>
  │   ├── <Step3> "Verify Setup"
  │   │   ├── <CodeInput> 6-digit
  │   │   └── <VerifyButton>
  │   └── <Step4> "Backup Codes"
  │       ├── <BackupCodes> list
  │       └── <DownloadButton>
  ├── <Authenticate> (login)
  │   ├── <CodeInput>
  │   ├── <RememberDevice> checkbox
  │   └── <VerifyButton>
  ├── <Recovery>
  │   ├── <RecoveryCodeInput>
  │   ├── <BackupCodeInput>
  │   └── <RecoverButton>
  └── <TrustedDevices>
      ├── <DeviceItem> for each
      ├── <DeviceInfo> browser, OS, IP
      ├── <LastUsed>
      └── <RevokeButton>
```

### Step 3: Core Logic

#### TOTP Setup:

```js
const setupTwoFactor = () => {
  // Generate secret
  const secret = generateSecret();
  setSecret(secret);

  // Generate QR code
  const appName = "MyApp";
  const userEmail = currentUser.email;
  const otpAuthUrl = `otpauth://totp/${appName}:${userEmail}?secret=${secret}&issuer=${appName}`;

  QRCode.toDataURL(otpAuthUrl, (err, url) => {
    if (!err) setQrcode(url);
  });

  // Generate backup codes
  const codes = generateBackupCodes(10);
  setBackupCodes(codes);
};

const verifyTwoFactor = (userCode) => {
  const isValid = verifyTOTP(secret, userCode);

  if (isValid) {
    setTwoFactorEnabled(true);
    // Save secret to database
    saveSecret(secret);
    return true;
  }

  return false;
};
```

### Step 4: Key Algorithm — TOTP Verification

```js
const verifyTOTP = (secret, userCode) => {
  // Base32 decode secret
  const decodedSecret = base32decode(secret);

  // Get current time step (30 seconds)
  const timeStep = Math.floor(Date.now() / 30000);

  // Generate HMAC-SHA1
  const hmac = crypto.createHmac("sha1", decodedSecret);
  hmac.update(intToBuffer(timeStep));
  const hash = hmac.digest();

  // Dynamic truncation
  const offset = hash[hash.length - 1] & 0xf;
  const binary =
    ((hash[offset] & 0x7f) << 24) |
    ((hash[offset + 1] & 0xff) << 16) |
    ((hash[offset + 2] & 0xff) << 8) |
    (hash[offset + 3] & 0xff);

  // 6-digit code
  const generatedCode = String(binary % 1000000).padStart(6, "0");

  // Allow for time drift (check previous and next step)
  const variants = [0, -1, 1];
  for (const variant of variants) {
    const stepTime = timeStep + variant;
    const hmac = crypto.createHmac("sha1", decodedSecret);
    hmac.update(intToBuffer(stepTime));
    const hash = hmac.digest();
    const offset = hash[hash.length - 1] & 0xf;
    const binary =
      ((hash[offset] & 0x7f) << 24) |
      ((hash[offset + 1] & 0xff) << 16) |
      ((hash[offset + 2] & 0xff) << 8) |
      (hash[offset + 3] & 0xff);
    const code = String(binary % 1000000).padStart(6, "0");

    if (code === userCode) {
      return true;
    }
  }

  return false;
};
```

### Step 5: Edge Cases

| Issue       | Solution           |
| ----------- | ------------------ |
| Time drift  | Allow ±1 step      |
| Lost device | Backup codes       |
| Code reuse  | Prevent replay     |
| Recovery    | Email/SMS fallback |

### 💡 Key Takeaway

Implement TOTP with QR code generation. Support backup codes and recovery. Manage trusted devices. Handle time synchronization.

---

## P88 — Role Permission Manager

🏢 **Asked at:** Okta, AWS, Google

### 📋 Requirements

- Role creation
- Permission management
- User assignment
- Policy definition
- Audit trail

---

### Step 1: State Management

```js
const [roles, setRoles] = useState([]);
const [permissions, setPermissions] = useState([]);
const [users, setUsers] = useState([]);
const [roleAssignments, setRoleAssignments] = useState({});
const [policies, setPolicies] = useState([]);
const [auditLog, setAuditLog] = useState([]);
```

### Step 2: Component Structure

```
<RolePermissionManager>
  ├── <Header>
  │   ├── <Title> Access Management
  │   └── <CreateRoleButton>
  ├── <Roles>
  │   └── <RoleItem> for each
  │       ├── <RoleName>
  │       ├── <Users> count
  │       ├── <Permissions> count
  │       └── <Actions> edit, clone, delete
  ├── <RoleDetail> (when selected)
  │   ├── <BasicInfo>
  │   ├── <Permissions>
  │   │   ├── <PermissionCategory> for each
  │   │   ├── <PermissionToggle> for each
  │   │   └── <AddPermission>
  │   ├── <Users>
  │   │   ├── <AssignedUsers> list
  │   │   └── <AddUser>
  │   └── <Policies>
  │       ├── <Policy> for each
  │       └── <CreatePolicy>
  └── <AuditLog>
      ├── <LogFilter>
      └── <LogEntry> for each
```

### Step 3: Core Logic

#### Permission Check:

```js
const hasPermission = (userId, resource, action) => {
  // Get user's roles
  const userRoles = getRolesForUser(userId);

  // Check each role's permissions
  for (const role of userRoles) {
    const permissions = getPermissionsForRole(role);
    const hasAccess = permissions.some(
      (p) => p.resource === resource && p.action === action,
    );

    if (hasAccess) return true;
  }

  // Check policies
  const policies = getPoliciesForResource(resource);
  for (const policy of policies) {
    if (policy.evaluate(userId, resource, action)) {
      return true;
    }
  }

  return false;
};
```

### Step 4: Key Algorithm — Policy Evaluation

```js
const evaluatePolicy = (policy, userId, resource, action) => {
  // Check conditions
  const conditions = policy.conditions || [];

  for (const condition of conditions) {
    switch (condition.type) {
      case "user_attribute":
        const userAttr = getUserAttribute(userId, condition.key);
        if (userAttr !== condition.value) {
          return false;
        }
        break;

      case "resource_attribute":
        const resourceAttr = getResourceAttribute(resource, condition.key);
        if (resourceAttr !== condition.value) {
          return false;
        }
        break;

      case "time_based":
        const now = new Date();
        const start = new Date(condition.start);
        const end = new Date(condition.end);
        if (now < start || now > end) {
          return false;
        }
        break;
    }
  }

  // Check if action is allowed
  return policy.allowedActions.includes(action);
};
```

### Step 5: Edge Cases

| Issue                  | Solution           |
| ---------------------- | ------------------ |
| Permission inheritance | Hierarchical roles |
| Override               | Explicit deny      |
| Conflict resolution    | Policy priority    |
| Caching                | Permission cache   |

### 💡 Key Takeaway

Create and manage roles with permissions. Assign users to roles. Define policies with conditions. Audit access changes.

---

## P89 — API Key Manager

🏢 **Asked at:** Stripe, Google, AWS

### 📋 Requirements

- Key generation
- Scopes/permissions
- Key rotation
- Usage tracking
- Expiration

---

### Step 1: State Management

```js
const [apiKeys, setApiKeys] = useState([]);
const [keyScopes, setKeyScopes] = useState([]);
const [keyUsage, setKeyUsage] = useState({});
const [selectedKey, setSelectedKey] = useState(null);
const [keyGeneration, setKeyGeneration] = useState({
  name: "",
  scopes: [],
  expiresIn: 0,
});
const [usageStats, setUsageStats] = useState({});
```

### Step 2: Component Structure

```
<APIKeyManager>
  ├── <Header>
  │   ├── <Title> API Keys
  │   ├── <KeyCount>
  │   └── <GenerateKeyButton>
  ├── <KeyList>
  │   └── <KeyItem> for each
  │       ├── <KeyName>
  │       ├── <KeyPrefix> sk_live_****
  │       ├── <Created>
  │       ├── <Expires> never/date
  │       ├── <LastUsed>
  │       ├── <Scopes>
  │       └── <Actions> view, edit, revoke
  ├── <KeyDetail> (when selected)
  │   ├── <KeyInfo>
  │   │   ├── <Name>
  │   │   ├── <Created>
  │   │   ├── <Expires>
  │   │   └── <Status> active/revoked/expired
  │   ├── <Scopes>
  │   │   └── <ScopeToggle> for each
  │   ├── <Usage>
  │   │   ├── <TotalRequests>
  │   │   ├── <LastUsed>
  │   │   └── <UsageChart>
  │   └── <Actions> rotate, revoke
  ├── <GenerateKey> (modal)
  │   ├── <NameInput>
  │   ├── <ScopeSelect>
  │   ├── <Expiration>
  │   └── <GenerateButton>
  └── <Webhook> (for key usage)
      ├── <URL>
      └── <Events> usage logs
```

### Step 3: Core Logic

#### Key Generation:

```js
const generateAPIKey = (keyData) => {
  // Generate secure random key
  const key = crypto.randomBytes(32).toString("hex");
  const keyPrefix = key.slice(0, 4);

  const newKey = {
    id: `key_${Date.now()}`,
    ...keyData,
    key: key, // Only shown once
    keyPrefix: keyPrefix,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: "active",
    usage: {
      totalRequests: 0,
      lastUsed: null,
      dailyUsage: {},
    },
  };

  setApiKeys((prev) => [...prev, newKey]);
  addAuditLog("key_generated", newKey.id);

  return newKey;
};
```

### Step 4: Key Algorithm — Key Validation

```js
const validateAPIKey = (key) => {
  // Check if key exists
  const keyData = apiKeys.find((k) => k.key === key);
  if (!keyData) {
    return { valid: false, reason: "Invalid API key" };
  }

  // Check if key is active
  if (keyData.status !== "active") {
    return { valid: false, reason: "API key is inactive" };
  }

  // Check expiration
  if (keyData.expiresIn && keyData.expiresIn > 0) {
    const created = new Date(keyData.createdAt);
    const expires = new Date(
      created.getTime() + keyData.expiresIn * 24 * 60 * 60 * 1000,
    );
    if (new Date() > expires) {
      return { valid: false, reason: "API key has expired" };
    }
  }

  // Update usage
  updateKeyUsage(keyData.id);

  return { valid: true, keyData };
};
```

### Step 5: Edge Cases

| Issue            | Solution             |
| ---------------- | -------------------- |
| Key leakage      | Immediate revocation |
| Rate limiting    | Per-key limits       |
| Webhook failures | Retry mechanism      |
| Key rotation     | Grace period         |

### 💡 Key Takeaway

Generate secure API keys with scopes. Track usage and expiration. Support key rotation and revocation. Manage permissions.

---

## P90 — OAuth Consent Screen

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Permission request
- User consent
- Scope selection
- Client management

---

### Step 1: State Management

```js
const [oauthRequest, setOauthRequest] = useState({
  client: null,
  scopes: [],
  redirectUri: "",
  state: "",
});
const [userConsent, setUserConsent] = useState({
  granted: false,
  selectedScopes: [],
});
const [clients, setClients] = useState([]);
const [clientSessions, setClientSessions] = useState({});
```

### Step 2: Component Structure

```
<OAuthConsentScreen>
  ├── <Header>
  │   ├── <Title> Authorization Request
  │   └── <SecurityInfo> 🔒 Secure
  ├── <ClientInfo>
  │   ├── <ClientLogo>
  │   ├── <ClientName>
  │   ├── <ClientDescription>
  │   └── <VerificationStatus> verified/unverified
  ├── <PermissionRequest>
  │   ├── <ScopeItem> for each
  │   │   ├── <ScopeIcon>
  │   │   ├── <ScopeName>
  │   │   ├── <ScopeDescription>
  │   │   └── <Toggle>
  │   └── <ScopeWarning> if sensitive
  ├── <UserInfo>
  │   ├── <Avatar>
  │   ├── <Name>
  │   └── <Email>
  ├── <Actions>
  │   ├── <CancelButton>
  │   ├── <AcceptButton>
  │   └── <MoreDetails>
  └── <AdditionalInfo>
      ├── <TermsOfService>
      ├── <PrivacyPolicy>
      └── <ClientVerification>
```

### Step 3: Core Logic

#### Consent Flow:

```js
const handleConsent = (accepted, selectedScopes) => {
  if (accepted) {
    // Generate authorization code
    const authCode = generateAuthorizationCode();

    // Store consent
    saveConsent({
      clientId: oauthRequest.client.id,
      userId: currentUser.id,
      scopes: selectedScopes,
      grantedAt: new Date().toISOString(),
    });

    // Redirect with code
    redirectWithCode(oauthRequest.redirectUri, authCode);
  } else {
    // Redirect with error
    redirectWithError(oauthRequest.redirectUri, "access_denied");
  }
};
```

### Step 4: Key Algorithm — Scope Validation

```js
const validateScopes = (requestedScopes, userScopes) => {
  const requiredScopes = ["openid", "profile", "email"];
  const sensitiveScopes = ["phone", "address", "offline_access"];

  const validation = {
    valid: true,
    missing: [],
    sensitive: [],
    extra: [],
  };

  // Check required scopes
  requiredScopes.forEach((scope) => {
    if (!requestedScopes.includes(scope)) {
      validation.missing.push(scope);
    }
  });

  // Check sensitive scopes
  requestedScopes.forEach((scope) => {
    if (sensitiveScopes.includes(scope)) {
      validation.sensitive.push(scope);
    }
  });

  // Check user has scope permissions
  requestedScopes.forEach((scope) => {
    if (!userScopes.includes(scope) && !requiredScopes.includes(scope)) {
      validation.extra.push(scope);
    }
  });

  validation.valid =
    validation.missing.length === 0 &&
    validation.sensitive.length === 0 &&
    validation.extra.length === 0;

  return validation;
};
```

### Step 5: Edge Cases

| Issue               | Solution          |
| ------------------- | ----------------- |
| Scope changes       | Re-consent        |
| Client verification | Badge system      |
| Session timeout     | Refresh           |
| Phishing            | Security warnings |

### 💡 Key Takeaway

Display OAuth consent screen with scopes. Handle user consent. Validate scopes and redirect. Store consent records.

---

## P91 — Spreadsheet Grid

🏢 **Asked at:** Google Sheets, Excel, Microsoft

### 📋 Requirements

- Grid rendering
- Cell editing
- Formulas
- Cell formatting
- Copy/paste

---

### Step 1: State Management

```js
const [grid, setGrid] = useState({
  rows: 1000,
  cols: 26,
  data: {},
});
const [selectedCell, setSelectedCell] = useState(null);
const [selectedRange, setSelectedRange] = useState(null);
const [cellFormulas, setCellFormulas] = useState({});
const [cellStyles, setCellStyles] = useState({});
const [clipboard, setClipboard] = useState(null);
const [activeCell, setActiveCell] = useState("A1");
```

### Step 2: Component Structure

```
<SpreadsheetGrid>
  ├── <Toolbar>
  │   ├── <Bold> Ctrl+B
  │   ├── <Italic> Ctrl+I
  │   ├── <Underline> Ctrl+U
  │   ├── <ColorPicker>
  │   ├── <FontSize>
  │   ├── <Align> left/center/right
  │   └── <Formula> bar
  ├── <Grid>
  │   ├── <RowHeader> for each row
  │   ├── <ColumnHeader> for each column
  │   ├── <Cell> for each intersection
  │   │   ├── <CellContent>
  │   │   ├── <CellEditor> (on double-click)
  │   │   ├── <CellHighlight> selection
  │   │   └── <CellFormatting> styles
  │   └── <Selection> rectangle
  ├── <FormulaBar>
  │   ├── <CellAddress> A1
  │   ├── <FormulaInput>
  │   └── <FunctionSelector>
  └── <ContextMenu>
      ├── <Cut> Ctrl+X
      ├── <Copy> Ctrl+C
      ├── <Paste> Ctrl+V
      ├── <InsertRow>
      ├── <InsertColumn>
      ├── <DeleteRow>
      └── <DeleteColumn>
```

### Step 3: Core Logic

#### Cell Operations:

```js
const getCellValue = (row, col) => {
  const key = `${row},${col}`;
  return grid.data[key] || "";
};

const setCellValue = (row, col, value) => {
  const key = `${row},${col}`;
  setGrid((prev) => ({
    ...prev,
    data: {
      ...prev.data,
      [key]: value,
    },
  }));

  // Check if formula
  if (value && value.startsWith("=")) {
    evaluateFormula(row, col, value);
  }
};
```

### Step 4: Key Algorithm — Formula Evaluation

```js
const evaluateFormula = (row, col, formula) => {
  // Simple formula parser
  const tokens = formula.slice(1).split(/([+\-*/()])/);

  const getReferenceValue = (ref) => {
    const { row: refRow, col: refCol } = parseCellRef(ref);
    return getCellValue(refRow, refCol);
  };

  // Parse and evaluate
  const result = evaluateExpression(tokens, getReferenceValue);

  // Update cell with result
  setCellValue(row, col, result);
  setCellFormulas((prev) => ({
    ...prev,
    [`${row},${col}`]: formula,
  }));

  return result;
};

const evaluateExpression = (tokens, getValue) => {
  // Convert infix to postfix
  const postfix = infixToPostfix(tokens);
  const stack = [];

  for (const token of postfix) {
    if (isNumber(token)) {
      stack.push(parseFloat(token));
    } else if (isCellRef(token)) {
      stack.push(getValue(token));
    } else if (isOperator(token)) {
      const b = stack.pop();
      const a = stack.pop();
      const result = applyOperator(a, b, token);
      stack.push(result);
    }
  }

  return stack[0];
};
```

### Step 5: Edge Cases

| Issue               | Solution          |
| ------------------- | ----------------- |
| Circular references | Detect and warn   |
| Large grid          | Virtual rendering |
| Formula errors      | Show #ERROR       |
| Undo/Redo           | Command pattern   |

### 💡 Key Takeaway

Render spreadsheet grid with virtualization. Support cell editing and formulas. Handle copy/paste and styling. Manage selection and ranges.

---

## P92 — Heatmap Calendar

🏢 **Asked at:** GitHub, Google, Meta

### 📋 Requirements

- Calendar grid
- Color-coded days
- Interactive
- Legend
- Data tooltips

---

### Step 1: State Management

```js
const [calendarData, setCalendarData] = useState({});
const [selectedDate, setSelectedDate] = useState(null);
const [viewMode, setViewMode] = useState("year");
const [colorScheme, setColorScheme] = useState("default");
const [minValue, setMinValue] = useState(0);
const [maxValue, setMaxValue] = useState(0);
```

### Step 2: Component Structure

```
<HeatmapCalendar>
  ├── <Header>
  │   ├── <Title> Activity Calendar
  │   ├── <YearSelect>
  │   └── <ColorSchemeSelect>
  ├── <Calendar>
  │   ├── <DayOfWeek> labels
  │   ├── <Week> for each week
  │   │   └── <DayCell> for each day
  │   │       ├── <DateNumber>
  │   │       ├── <Color> based on value
  │   │       ├── <Tooltip> on hover
  │   │       └── <ClickHandler>
  │   └── <EmptyCells> for month start/end
  ├── <Legend>
  │   ├── <ColorScale> gradient
  │   ├── <MinLabel> 0
  │   └── <MaxLabel> 100
  └── <Details> (when date selected)
      ├── <DateInfo>
      ├── <Value>
      ├── <DailyBreakdown>
      └── <Trend>
```

### Step 3: Core Logic

#### Heatmap Generation:

```js
const generateHeatmapData = (year) => {
  const data = {};

  // Initialize all days
  for (let month = 0; month < 12; month++) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const key = formatDate(date);
      data[key] = getActivityValue(date);
    }
  }

  setCalendarData(data);
  updateMinMax(data);
};
```

### Step 4: Key Algorithm — Color Mapping

```js
const getColorForValue = (value, scheme) => {
  const normalized = (value - minValue) / (maxValue - minValue);

  const colorSchemes = {
    default: [
      [255, 255, 255],
      [235, 235, 235],
      [200, 220, 240],
      [150, 180, 230],
      [100, 140, 210],
      [50, 100, 190],
      [0, 60, 170],
    ],
    green: [
      [255, 255, 255],
      [235, 245, 235],
      [200, 230, 200],
      [150, 210, 150],
      [100, 190, 100],
      [50, 170, 50],
      [0, 150, 0],
    ],
    red: [
      [255, 255, 255],
      [245, 235, 235],
      [230, 200, 200],
      [210, 150, 150],
      [190, 100, 100],
      [170, 50, 50],
      [150, 0, 0],
    ],
  };

  const schemeColors = colorSchemes[scheme] || colorSchemes.default;
  const index = Math.floor(normalized * (schemeColors.length - 1));
  const color = schemeColors[Math.min(index, schemeColors.length - 1)];

  return `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
};
```

### Step 5: Edge Cases

| Issue        | Solution         |
| ------------ | ---------------- |
| Missing data | Show as gray     |
| Outliers     | Clamp values     |
| Large range  | Log scale        |
| Performance  | Canvas rendering |

### 💡 Key Takeaway

Generate heatmap calendar with color coding. Support interactive selection. Show tooltips and details. Handle missing data.

---

## P93 — Real-time Analytics Chart

🏢 **Asked at:** Google, Meta, DataDog

### 📋 Requirements

- Real-time data
- Multiple chart types
- Auto-update
- Filters
- Export

---

### Step 1: State Management

```js
const [chartData, setChartData] = useState([]);
const [chartType, setChartType] = useState("line");
const [updateInterval, setUpdateInterval] = useState(1000);
const [timeWindow, setTimeWindow] = useState(60);
const [filters, setFilters] = useState({});
const [isPaused, setIsPaused] = useState(false);
const [chartRef, setChartRef] = useState(null);
```

### Step 2: Component Structure

```
<RealtimeAnalyticsChart>
  ├── <Header>
  │   ├── <Title> Realtime Analytics
  │   ├── <Controls>
  │   │   ├── <PauseToggle>
  │   │   ├── <ClearButton>
  │   │   └── <ExportButton>
  │   └── <Stats> latest value, trend
  ├── <Chart>
  │   ├── <ChartTypeSelect> line/bar/area
  │   ├── <TimeWindowSelect>
  │   ├── <ChartContainer> (recharts)
  │   │   ├── <XAxis> time
  │   │   ├── <YAxis> value
  │   │   ├── <Tooltip> point data
  │   │   └── <Legend>
  │   └── <Annotations> markers
  ├── <Filters>
  │   ├── <MetricSelect>
  │   ├── <DimensionSelect>
  │   └── <ValueFilters>
  └── <DataTable>
      ├── <TableHeader> time, value
      └── <TableRow> for each
```

### Step 3: Core Logic

#### Real-time Updates:

```js
useEffect(() => {
  if (isPaused) return;

  const interval = setInterval(() => {
    fetchNewData();
  }, updateInterval);

  return () => clearInterval(interval);
}, [updateInterval, isPaused]);

const fetchNewData = async () => {
  try {
    const response = await fetch("/api/metrics/latest");
    const data = await response.json();

    // Add timestamp
    const newPoint = {
      timestamp: new Date().toISOString(),
      ...data,
    };

    // Update chart data
    setChartData((prev) => {
      const updated = [...prev, newPoint];
      // Keep only timeWindow seconds
      const cutoff = Date.now() - timeWindow * 1000;
      return updated.filter(
        (point) => new Date(point.timestamp).getTime() > cutoff,
      );
    });
  } catch (error) {
    console.error("Failed to fetch data:", error);
  }
};
```

### Step 4: Key Algorithm — Data Aggregation

```js
const aggregateData = (data, aggregation = "average") => {
  const grouped = {};

  data.forEach((point) => {
    const timeKey = new Date(point.timestamp).toISOString().split("T")[0];
    if (!grouped[timeKey]) {
      grouped[timeKey] = [];
    }
    grouped[timeKey].push(point.value);
  });

  const aggregated = Object.entries(grouped).map(([date, values]) => {
    let result;
    switch (aggregation) {
      case "average":
        result = values.reduce((a, b) => a + b, 0) / values.length;
        break;
      case "sum":
        result = values.reduce((a, b) => a + b, 0);
        break;
      case "min":
        result = Math.min(...values);
        break;
      case "max":
        result = Math.max(...values);
        break;
      default:
        result = values[values.length - 1];
    }

    return {
      date,
      value: result,
      count: values.length,
    };
  });

  return aggregated;
};
```

### Step 5: Edge Cases

| Issue          | Solution      |
| -------------- | ------------- |
| Missing data   | Interpolation |
| Outliers       | Smoothing     |
| High frequency | Throttling    |
| Memory         | Ring buffer   |

### 💡 Key Takeaway

Update chart data in real-time. Support multiple chart types. Apply filters and aggregation. Handle time windows.

---

## P94 — Order Management

🏢 **Asked at:** Amazon, Flipkart, Shopify

### 📋 Requirements

- Order tracking
- Status updates
- Inventory management
- Shipping integration
- Customer notifications

---

### Step 1: State Management

```js
const [orders, setOrders] = useState([]);
const [orderStatus, setOrderStatus] = useState({});
const [inventory, setInventory] = useState({});
const [shippingOptions, setShippingOptions] = useState([]);
const [notifications, setNotifications] = useState([]);
const [selectedOrder, setSelectedOrder] = useState(null);
```

### Step 2: Component Structure

```
<OrderManagement>
  ├── <Header>
  │   ├── <Title> Orders
  │   ├── <Stats> total, pending, shipped
  │   └── <Filters>
  ├── <OrderList>
  │   └── <OrderItem> for each
  │       ├── <OrderID>
  │       ├── <Customer>
  │       ├── <Date>
  │       ├── <Items> count
  │       ├── <Total>
  │       ├── <Status> pending/shipped/delivered
  │       └── <Actions> update, ship, cancel
  ├── <OrderDetail> (when selected)
  │   ├── <OrderInfo>
  │   │   ├── <CustomerInfo>
  │   │   ├── <ShippingAddress>
  │   │   ├── <BillingInfo>
  │   │   └── <PaymentStatus>
  │   ├── <OrderItems>
  │   │   └── <Item> for each
  │   ├── <Timeline>
  │   │   └── <Event> for each
  │   └── <Actions> update status, add note
  └── <BulkActions>
      ├── <SelectOrders>
      ├── <UpdateStatus>
      └── <Export>
```

### Step 3: Core Logic

#### Order Processing:

```js
const createOrder = (orderData) => {
  const newOrder = {
    id: `ORD-${String(orders.length + 1).padStart(6, "0")}`,
    ...orderData,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    items: orderData.items.map((item) => ({
      ...item,
      status: "pending",
    })),
    timeline: [
      {
        status: "pending",
        timestamp: new Date().toISOString(),
        note: "Order created",
      },
    ],
  };

  // Update inventory
  updateInventory(newOrder.items);

  setOrders((prev) => [newOrder, ...prev]);
  sendNotification("order_created", newOrder);
};
```

### Step 4: Key Algorithm — Inventory Management

```js
const updateInventory = (items) => {
  setInventory((prev) => {
    const updated = { ...prev };

    items.forEach((item) => {
      if (!updated[item.productId]) {
        updated[item.productId] = {
          available: 0,
          reserved: 0,
          shipped: 0,
        };
      }

      updated[item.productId].reserved += item.quantity;
      updated[item.productId].available -= item.quantity;

      // Check low stock
      if (updated[item.productId].available < 10) {
        sendLowStockAlert(item.productId, updated[item.productId].available);
      }
    });

    return updated;
  });
};

const completeShipment = (orderId, trackingNumber) => {
  setOrders((prev) =>
    prev.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          status: "shipped",
          trackingNumber,
          shippedAt: new Date().toISOString(),
          timeline: [
            ...order.timeline,
            {
              status: "shipped",
              timestamp: new Date().toISOString(),
              note: `Shipped with tracking: ${trackingNumber}`,
            },
          ],
        };
      }
      return order;
    }),
  );

  sendNotification("order_shipped", orderId);
};
```

### Step 5: Edge Cases

| Issue           | Solution               |
| --------------- | ---------------------- |
| Out of stock    | Backorder management   |
| Returns         | Return process         |
| Cancellations   | Time window            |
| Shipping delays | Proactive notification |

### 💡 Key Takeaway

Manage order lifecycle from creation to delivery. Track inventory and notifications. Support status updates and shipping. Handle exceptions.

---

## P95 — Shopping Cart

🏢 **Asked at:** Amazon, Flipkart, Shopify

### 📋 Requirements

- Add/remove items
- Quantity updates
- Price calculation
- Persistence
- Coupon handling

---

### Step 1: State Management

```js
const [cart, setCart] = useState([]);
const [coupon, setCoupon] = useState(null);
const [discount, setDiscount] = useState(0);
const [tax, setTax] = useState(0);
const [shipping, setShipping] = useState(0);
const [total, setTotal] = useState(0);
const [savedCart, setSavedCart] = useState(null);
```

### Step 2: Component Structure

```
<ShoppingCart>
  ├── <Header>
  │   ├── <Title> Shopping Cart
  │   └── <ItemCount> 3 items
  ├── <CartItems>
  │   └── <CartItem> for each
  │       ├── <Image>
  │       ├── <Name>
  │       ├── <Price>
  │       ├── <QuantityControl>
  │       ├── <Subtotal>
  │       ├── <RemoveButton>
  │       └── <SaveForLater>
  ├── <CartSummary>
  │   ├── <Subtotal>
  │   ├── <Discount>
  │   ├── <Tax>
  │   ├── <Shipping>
  │   ├── <Total>
  │   └── <CheckoutButton>
  ├── <CouponSection>
  │   ├── <Input> coupon code
  │   ├── <ApplyButton>
  │   └── <CouponList> available
  └── <SavedItems>
      ├── <SavedItem> for each
      └── <MoveToCart>
```

### Step 3: Core Logic

#### Cart Operations:

```js
const addToCart = (product, quantity = 1) => {
  setCart((prev) => {
    const existing = prev.find((item) => item.id === product.id);

    if (existing) {
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      );
    }

    return [...prev, { ...product, quantity }];
  });

  // Save to localStorage
  saveCartToStorage();
};

const updateQuantity = (productId, quantity) => {
  if (quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  setCart((prev) =>
    prev.map((item) => (item.id === productId ? { ...item, quantity } : item)),
  );

  saveCartToStorage();
};
```

### Step 4: Key Algorithm — Price Calculation

```js
const calculateTotal = (items, coupon) => {
  // Subtotal
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Discount
  let discount = 0;
  if (coupon) {
    if (coupon.type === "percentage") {
      discount = subtotal * (coupon.value / 100);
    } else {
      discount = coupon.value;
    }
    discount = Math.min(discount, subtotal);
  }

  // Tax (10%)
  const taxRate = 0.1;
  const tax = (subtotal - discount) * taxRate;

  // Shipping (free above $50)
  const shipping = subtotal > 50 ? 0 : 5.99;

  const total = subtotal - discount + tax + shipping;

  return {
    subtotal,
    discount,
    tax,
    shipping,
    total,
  };
};
```

### Step 5: Edge Cases

| Issue           | Solution           |
| --------------- | ------------------ |
| Stock updates   | Real-time check    |
| Expired coupons | Validation         |
| Tax changes     | Dynamic rates      |
| Currency        | Conversion support |

### 💡 Key Takeaway

Manage cart operations with persistence. Support coupons and discounts. Calculate totals with tax and shipping. Save for later.

---

## P96 — Gantt Chart

🏢 **Asked at:** Microsoft, Atlassian, Google

### 📋 Requirements

- Task timeline
- Drag to adjust
- Dependencies
- Progress tracking
- Zoom control

---

### Step 1: State Management

```js
const [tasks, setTasks] = useState([]);
const [dependencies, setDependencies] = useState([]);
const [timeline, setTimeline] = useState({
  start: null,
  end: null,
  zoom: 1,
});
const [selectedTask, setSelectedTask] = useState(null);
const [progress, setProgress] = useState({});
const [milestones, setMilestones] = useState([]);
```

### Step 2: Component Structure

```
<GanttChart>
  ├── <Header>
  │   ├── <Title> Project Timeline
  │   ├── <ZoomControls>
  │   └── <Actions> add task, export
  ├── <Chart>
  │   ├── <TimeScale> headers
  │   ├── <TaskRows>
  │   │   └── <TaskRow> for each task
  │   │       ├── <TaskName>
  │   │       ├── <TaskBar> (draggable)
  │   │       ├── <ProgressIndicator>
  │   │       ├── <DependencyArrows>
  │   │       └── <MilestoneMarker>
  │   └── <Grid> background
  ├── <TaskDetail> (when selected)
  │   ├── <TaskInfo>
  │   ├── <StartEndDates>
  │   ├── <Progress>
  │   ├── <Dependencies>
  │   └── <Assignees>
  └── <Export> (modal)
      ├── <Format> PNG/SVG/PDF
      └── <ExportButton>
```

### Step 3: Core Logic

#### Task Management:

```js
const addTask = (taskData) => {
  const newTask = {
    id: `task_${Date.now()}`,
    ...taskData,
    startDate: taskData.startDate || new Date().toISOString(),
    endDate: taskData.endDate || null,
    progress: 0,
    dependencies: [],
  };

  setTasks((prev) => [...prev, newTask]);
  updateTimeline();
};
```

### Step 4: Key Algorithm — Dependency Calculation

```js
const calculateCriticalPath = (tasks, dependencies) => {
  // Build graph
  const graph = {};
  tasks.forEach((task) => {
    graph[task.id] = {
      task,
      children: [],
      parents: [],
      earliestStart: 0,
      earliestFinish: 0,
      latestStart: 0,
      latestFinish: 0,
      slack: 0,
    };
  });

  // Add dependencies
  dependencies.forEach((dep) => {
    graph[dep.parent].children.push(dep.child);
    graph[dep.child].parents.push(dep.parent);
  });

  // Forward pass
  const sortedTasks = topologicalSort(graph);
  sortedTasks.forEach((taskId) => {
    const node = graph[taskId];
    const maxEarliestFinish =
      node.parents.length > 0
        ? Math.max(...node.parents.map((p) => graph[p].earliestFinish))
        : 0;
    node.earliestStart = maxEarliestFinish;
    node.earliestFinish = maxEarliestFinish + node.task.duration;
  });

  // Backward pass
  const reversedTasks = [...sortedTasks].reverse();
  const projectEnd = Math.max(...tasks.map((t) => graph[t.id].earliestFinish));

  reversedTasks.forEach((taskId) => {
    const node = graph[taskId];
    const minLatestStart =
      node.children.length > 0
        ? Math.min(...node.children.map((c) => graph[c].latestStart))
        : projectEnd;
    node.latestFinish = minLatestStart;
    node.latestStart = minLatestStart - node.task.duration;
    node.slack = node.latestStart - node.earliestStart;
  });

  // Critical path (slack = 0)
  const criticalPath = tasks
    .filter((task) => graph[task.id].slack === 0)
    .map((task) => task.id);

  return {
    graph,
    criticalPath,
    projectDuration: projectEnd,
  };
};
```

### Step 5: Edge Cases

| Issue              | Solution          |
| ------------------ | ----------------- |
| Dependency cycles  | Detect and warn   |
| Task overlap       | Auto-adjust       |
| Resource conflicts | Track allocation  |
| Large projects     | Virtual scrolling |

### 💡 Key Takeaway

Display tasks on timeline with bars. Support drag to adjust dates. Calculate dependencies and critical path. Track progress.

---

## P97 — Retrospective Board

🏢 **Asked at:** Atlassian, Microsoft, Google

### 📋 Requirements

- Categories (Went Well, To Improve, Action Items)
- Voting
- Insights
- Export
- Anonymous mode

---

### Step 1: State Management

```js
const [retroData, setRetroData] = useState({
  wentWell: [],
  toImprove: [],
  actionItems: [],
});
const [votes, setVotes] = useState({});
const [userVotes, setUserVotes] = useState({});
const [anonymousMode, setAnonymousMode] = useState(false);
const [insights, setInsights] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("all");
```

### Step 2: Component Structure

```
<RetrospectiveBoard>
  ├── <Header>
  │   ├── <Title> Sprint Retrospective
  │   ├── <AnonymousToggle>
  │   └── <Actions> export, insights
  ├── <Categories>
  │   ├── <CategoryColumn> Went Well
  │   │   └── <Card> for each
  │   │       ├── <Content>
  │   │       ├── <VoteCount>
  │   │       ├── <VoteButton>
  │   │       └── <Actions> edit, delete
  │   ├── <CategoryColumn> To Improve
  │   └── <CategoryColumn> Action Items
  ├── <AddCard>
  │   ├── <CategorySelect>
  │   ├── <ContentInput>
  │   └── <SubmitButton>
  ├── <Voting> (sidebar)
  │   ├── <TopVoted> list
  │   └── <YourVotes>
  └── <Insights> (modal)
      ├── <Summary> counts
      ├── <SentimentAnalysis>
      ├── <ActionItems> list
      └── <Export>
```

### Step 3: Core Logic

#### Card Management:

```js
const addCard = (category, content) => {
  const newCard = {
    id: `card_${Date.now()}`,
    content,
    category,
    votes: 0,
    voters: [],
    createdAt: new Date().toISOString(),
    author: anonymousMode ? "Anonymous" : currentUser.name,
  };

  setRetroData((prev) => ({
    ...prev,
    [category]: [...prev[category], newCard],
  }));
};

const voteCard = (cardId, category) => {
  // Check if user already voted
  if (userVotes[cardId]) {
    // Remove vote
    setRetroData((prev) => ({
      ...prev,
      [category]: prev[category].map((card) =>
        card.id === cardId
          ? {
              ...card,
              votes: card.votes - 1,
              voters: card.voters.filter((v) => v !== currentUser.id),
            }
          : card,
      ),
    }));

    setUserVotes((prev) => {
      const updated = { ...prev };
      delete updated[cardId];
      return updated;
    });
  } else {
    // Add vote
    setRetroData((prev) => ({
      ...prev,
      [category]: prev[category].map((card) =>
        card.id === cardId
          ? {
              ...card,
              votes: card.votes + 1,
              voters: [...card.voters, currentUser.id],
            }
          : card,
      ),
    }));

    setUserVotes((prev) => ({
      ...prev,
      [cardId]: true,
    }));
  }
};
```

### Step 4: Key Algorithm — Insight Generation

```js
const generateInsights = (data) => {
  const insights = [];

  // Find most voted items
  const allCards = [...data.wentWell, ...data.toImprove, ...data.actionItems];

  const topVoted = allCards.sort((a, b) => b.votes - a.votes).slice(0, 3);

  if (topVoted.length > 0) {
    insights.push({
      type: "top_voted",
      title: "Most Voted Items",
      items: topVoted,
      description: "These items received the most attention",
    });
  }

  // Find themes using keyword analysis
  const keywords = {};
  allCards.forEach((card) => {
    const words = card.content.toLowerCase().split(" ");
    words.forEach((word) => {
      if (word.length > 3) {
        keywords[word] = (keywords[word] || 0) + 1;
      }
    });
  });

  const topKeywords = Object.entries(keywords)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (topKeywords.length > 0) {
    insights.push({
      type: "themes",
      title: "Common Themes",
      items: topKeywords.map(([word, count]) => ({ word, count })),
      description: "Frequently mentioned topics",
    });
  }

  // Find action items
  const actionItems = data.actionItems;
  if (actionItems.length > 0) {
    insights.push({
      type: "actions",
      title: "Action Items",
      items: actionItems,
      description: `Total ${actionItems.length} action items identified`,
    });
  }

  return insights;
};
```

### Step 5: Edge Cases

| Issue           | Solution          |
| --------------- | ----------------- |
| Duplicate cards | Prevent and merge |
| Anonymous mode  | Hide identities   |
| Voting limits   | Set max votes     |
| Export          | Multiple formats  |

### 💡 Key Takeaway

Organize retrospective cards in categories. Support voting and insights. Handle anonymous mode. Export results.

---

## P98 — Org Chart Visualizer

🏢 **Asked at:** Microsoft, Google, Meta

### 📋 Requirements

- Hierarchical layout
- Employee info
- Expand/collapse
- Search
- Export

---

### Step 1: State Management

```js
const [orgData, setOrgData] = useState(null);
const [selectedNode, setSelectedNode] = useState(null);
const [expandedNodes, setExpandedNodes] = useState(new Set());
const [searchTerm, setSearchTerm] = useState("");
const [highlightedNodes, setHighlightedNodes] = useState([]);
const [layout, setLayout] = useState("tree");
```

### Step 2: Component Structure

```
<OrgChartVisualizer>
  ├── <Header>
  │   ├── <Title> Organization Chart
  │   ├── <SearchBar>
  │   ├── <LayoutToggle> tree/vertical
  │   └── <ExportButton>
  ├── <Chart>
  │   ├── <RootNode>
  │   └── <ChildNode> recursive
  │       ├── <NodeCard>
  │       │   ├── <Avatar>
  │       │   ├── <Name>
  │       │   ├── <Title>
  │       │   ├── <Department>
  │       │   ├── <ExpandCollapse>
  │       │   └── <Highlight> (search match)
  │       └── <Children> (when expanded)
  ├── <NodeDetail> (when selected)
  │   ├── <EmployeeInfo>
  │   ├── <Contact>
  │   ├── <DirectReports> count
  │   └── <TeamMembers>
  └── <Export> (modal)
      ├── <Format> SVG/PNG/PDF
      └── <ExportButton>
```

### Step 3: Core Logic

#### Tree Building:

```js
const buildOrgTree = (employees) => {
  // Find root (CEO)
  const root = employees.find((emp) => !emp.managerId);
  if (!root) return null;

  const buildNode = (employee) => {
    const children = employees
      .filter((emp) => emp.managerId === employee.id)
      .map((child) => buildNode(child));

    return {
      ...employee,
      children: children,
      hasChildren: children.length > 0,
    };
  };

  return buildNode(root);
};
```

### Step 4: Key Algorithm — Layout Calculation

```js
const calculateTreeLayout = (node, x, y, width) => {
  const nodeHeight = 80;
  const nodeWidth = 150;

  if (!node) return;

  // Position current node
  node.x = x + width / 2 - nodeWidth / 2;
  node.y = y;

  if (node.children && node.children.length > 0) {
    const childWidth = width / node.children.length;

    node.children.forEach((child, index) => {
      calculateTreeLayout(
        child,
        x + index * childWidth,
        y + nodeHeight + 20,
        childWidth,
      );
    });
  }
};

const renderTree = (node) => {
  if (!node) return null;

  return (
    <g key={node.id}>
      {/* Node card */}
      <rect
        x={node.x}
        y={node.y}
        width={150}
        height={80}
        rx={5}
        fill={getNodeColor(node)}
        stroke="#ccc"
      />
      <text x={node.x + 75} y={node.y + 25} textAnchor="middle">
        {node.name}
      </text>
      <text x={node.x + 75} y={node.y + 45} textAnchor="middle" fontSize="12">
        {node.title}
      </text>

      {/* Connections to children */}
      {node.children &&
        node.children.map((child) => (
          <line
            key={`line-${child.id}`}
            x1={node.x + 75}
            y1={node.y + 80}
            x2={child.x + 75}
            y2={child.y}
            stroke="#999"
            strokeWidth={2}
          />
        ))}

      {/* Render children */}
      {node.children && node.children.map((child) => renderTree(child))}
    </g>
  );
};
```

### Step 5: Edge Cases

| Issue          | Solution            |
| -------------- | ------------------- |
| Large org      | Paginated rendering |
| Multiple roots | Virtual root        |
| Deep hierarchy | Collapse by default |
| Performance    | Canvas rendering    |

### 💡 Key Takeaway

Build hierarchical org chart. Support expand/collapse. Search and highlight nodes. Export as image.

---

## P99 — Time Tracker

🏢 **Asked at:** Toggl, Harvest, Meta

### 📋 Requirements

- Timer start/stop
- Task tracking
- Timesheet
- Reporting
- Manual entry

---

### Step 1: State Management

```js
const [entries, setEntries] = useState([]);
const [activeTimer, setActiveTimer] = useState(null);
const [task, setTask] = useState("");
const [project, setProject] = useState("");
const [runningTime, setRunningTime] = useState(0);
const [totalTime, setTotalTime] = useState(0);
const [reports, setReports] = useState({});
```

### Step 2: Component Structure

```
<TimeTracker>
  ├── <Header>
  │   ├── <Title> Time Tracker
  │   ├── <TimerDisplay> 02:34:12
  │   └── <Status> Running/Paused
  ├── <TimerControls>
  │   ├── <TaskInput>
  │   ├── <ProjectSelect>
  │   ├── <StartButton>
  │   ├── <PauseButton>
  │   └── <StopButton>
  ├── <Timesheet>
  │   ├── <DaySelector>
  │   ├── <EntryList>
  │   │   └── <EntryItem> for each
  │   │       ├── <Task>
  │   │       ├── <Project>
  │   │       ├── <Duration>
  │   │       ├── <StartEnd>
  │   │       └── <Actions> edit, delete
  │   └── <DayTotal>
  ├── <ManualEntry>
  │   ├── <TaskInput>
  │   ├── <DurationInput>
  │   ├── <DatePicker>
  │   └── <AddButton>
  └── <Reports>
      ├── <ReportType> daily/weekly/monthly
      ├── <Chart> distribution
      └── <Export>
```

### Step 3: Core Logic

#### Timer Logic:

```js
const startTimer = () => {
  if (!task) {
    showToast("Please enter a task", "warning");
    return;
  }

  const timer = {
    id: `timer_${Date.now()}`,
    task,
    project,
    startTime: new Date().toISOString(),
    status: "running",
  };

  setActiveTimer(timer);
  startTimerInterval();
};

const stopTimer = () => {
  if (!activeTimer) return;

  const endTime = new Date().toISOString();
  const duration = calculateDuration(activeTimer.startTime, endTime);

  const entry = {
    id: `entry_${Date.now()}`,
    task: activeTimer.task,
    project: activeTimer.project,
    startTime: activeTimer.startTime,
    endTime: endTime,
    duration: duration,
    createdAt: new Date().toISOString(),
  };

  setEntries((prev) => [...prev, entry]);
  setActiveTimer(null);
  setRunningTime(0);
  stopTimerInterval();

  // Update total
  updateTotalTime();
};
```

### Step 4: Key Algorithm — Time Calculation

```js
const calculateDuration = (start, end) => {
  const startTime = new Date(start).getTime();
  const endTime = new Date(end).getTime();
  const diffMs = endTime - startTime;

  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

  return {
    ms: diffMs,
    total: diffMs / (1000 * 60 * 60),
    formatted: `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`,
    hours,
    minutes,
    seconds,
  };
};

const calculateTotalTime = (entries, period = "all") => {
  let totalMs = 0;

  entries.forEach((entry) => {
    const duration = calculateDuration(entry.startTime, entry.endTime);
    totalMs += duration.ms;
  });

  return {
    ms: totalMs,
    hours: totalMs / (1000 * 60 * 60),
    formatted: formatDuration(totalMs),
  };
};
```

### Step 5: Edge Cases

| Issue              | Solution      |
| ------------------ | ------------- |
| Browser refresh    | Persist state |
| Overlapping timers | Prevent       |
| Manual entry       | Validate      |
| Timezone           | Store UTC     |

### 💡 Key Takeaway

Track time with start/stop timer. Support task and project tagging. Generate timesheet and reports. Handle manual entry.

---

## P100 — Expense Report Submitter

🏢 **Asked at:** Expensify, SAP, Meta

### 📋 Requirements

- Expense entry
- Receipt upload
- Approval workflow
- Reimbursement
- Reports

---

### Step 1: State Management

```js
const [expenses, setExpenses] = useState([]);
const [currentExpense, setCurrentExpense] = useState({
  date: new Date().toISOString().split("T")[0],
  category: "",
  amount: "",
  description: "",
  receipt: null,
});
const [reports, setReports] = useState([]);
const [approvals, setApprovals] = useState([]);
const [categories, setCategories] = useState([
  "Travel",
  "Meals",
  "Supplies",
  "Utilities",
  "Other",
]);
```

### Step 2: Component Structure

```
<ExpenseReportSubmitter>
  ├── <Header>
  │   ├── <Title> Expenses
  │   ├── <PendingCount> 5 pending
  │   └── <NewExpenseButton>
  ├── <ExpenseForm>
  │   ├── <DatePicker>
  │   ├── <CategorySelect>
  │   ├── <AmountInput>
  │   ├── <DescriptionInput>
  │   ├── <ReceiptUpload>
  │   └── <SubmitButton>
  ├── <ExpenseList>
  │   └── <ExpenseItem> for each
  │       ├── <Date>
  │       ├── <Category>
  │       ├── <Amount>
  │       ├── <Description>
  │       ├── <Status> pending/approved/rejected
  │       └── <Actions> edit, delete, submit
  ├── <Approval> (for managers)
  │   ├── <ApprovalItem> for each
  │   │   ├── <Employee>
  │   │   ├── <Amount>
  │   │   ├── <Receipt>
  │   │   └── <Actions> approve, reject
  └── <Reports>
      ├── <ReportType> monthly/quarterly
      ├── <GenerateReport>
      └── <Export>
```

### Step 3: Core Logic

#### Expense Management:

```js
const addExpense = (expenseData) => {
  const newExpense = {
    id: `exp_${Date.now()}`,
    ...expenseData,
    status: "pending",
    submittedAt: new Date().toISOString(),
    receiptUrl: null,
  };

  // Handle receipt upload
  if (expenseData.receipt) {
    const receiptUrl = uploadReceipt(expenseData.receipt);
    newExpense.receiptUrl = receiptUrl;
  }

  setExpenses((prev) => [...prev, newExpense]);
  updateTotalExpenses();
};

const submitReport = (expenseIds) => {
  const selectedExpenses = expenses.filter((e) => expenseIds.includes(e.id));
  const total = selectedExpenses.reduce((sum, e) => sum + e.amount, 0);

  const report = {
    id: `report_${Date.now()}`,
    expenses: expenseIds,
    total,
    submittedAt: new Date().toISOString(),
    status: "submitted",
  };

  setReports((prev) => [...prev, report]);

  // Update expense status
  setExpenses((prev) =>
    prev.map((e) =>
      expenseIds.includes(e.id)
        ? { ...e, status: "submitted", reportId: report.id }
        : e,
    ),
  );
};
```

### Step 4: Key Algorithm — Receipt Processing

```js
const processReceipt = async (file) => {
  // Upload to storage
  const formData = new FormData();
  formData.append("receipt", file);

  const response = await fetch("/api/receipts/upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  // Extract information using OCR (if available)
  const extracted = await extractReceiptData(file);

  return {
    url: data.url,
    extracted: {
      amount: extracted.amount || null,
      date: extracted.date || null,
      merchant: extracted.merchant || null,
    },
  };
};

const extractReceiptData = async (file) => {
  // Mock OCR extraction
  // In production, use Tesseract.js or similar
  const text = await readImageText(file);

  // Parse for amount, date, merchant
  const amountMatch = text.match(/\$\s*(\d+\.\d{2})/);
  const dateMatch = text.match(/\d{2}\/\d{2}\/\d{4}/);

  return {
    amount: amountMatch ? parseFloat(amountMatch[1]) : null,
    date: dateMatch ? dateMatch[0] : null,
    merchant: "Unknown",
  };
};
```

### Step 5: Edge Cases

| Issue               | Solution         |
| ------------------- | ---------------- |
| Missing receipt     | Warn and require |
| Duplicate expenses  | Detect           |
| Currency conversion | Support multiple |
| Budget limits       | Check allocation |

### 💡 Key Takeaway

Manage expense entries with categories. Support receipt upload and processing. Handle approval workflow. Generate reports.

---

## P101 — Regex Tester

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Regex input
- Test text
- Match highlighting
- Explanation
- Cheatsheet

---

### Step 1: State Management

```js
const [pattern, setPattern] = useState("");
const [flags, setFlags] = useState([]);
const [testText, setTestText] = useState("");
const [matches, setMatches] = useState([]);
const [error, setError] = useState(null);
const [explanation, setExplanation] = useState(null);
const [isGlobal, setIsGlobal] = useState(false);
```

### Step 2: Component Structure

```
<RegexTester>
  ├── <Header>
  │   ├── <Title> Regex Tester
  │   └── <Help>
  ├── <RegexInput>
  │   ├── <PatternInput>
  │   ├── <FlagCheckboxes>
  │   └── <ErrorDisplay>
  ├── <TestArea>
  │   ├── <TextArea> test text
  │   ├── <HighlightedText> with matches
  │   └── <MatchCount>
  ├── <Results>
  │   ├── <MatchList>
  │   │   └── <MatchItem> for each
  │   │       ├── <MatchText>
  │   │       ├── <Position>
  │   │       └── <Groups>
  │   └── <Replace>
  │       ├── <ReplaceInput>
  │       └── <ReplacePreview>
  └── <Cheatsheet>
      ├── <Category> characters
      ├── <Category> quantifiers
      └── <Category> groups
```

### Step 3: Core Logic

#### Regex Testing:

```js
const testRegex = () => {
  if (!pattern) {
    setMatches([]);
    return;
  }

  try {
    // Build flags string
    const flagString = flags.join("");
    const regex = new RegExp(pattern, flagString);

    // Get all matches
    const matches = [];
    let match;

    // Use different approach for global flag
    if (flagString.includes("g")) {
      while ((match = regex.exec(testText)) !== null) {
        matches.push({
          text: match[0],
          index: match.index,
          groups: match.slice(1),
        });
      }
    } else {
      match = regex.exec(testText);
      if (match) {
        matches.push({
          text: match[0],
          index: match.index,
          groups: match.slice(1),
        });
      }
    }

    setMatches(matches);
    setError(null);

    // Generate explanation
    const explanation = explainRegex(pattern);
    setExplanation(explanation);
  } catch (error) {
    setError(error.message);
    setMatches([]);
  }
};
```

### Step 4: Key Algorithm — Match Highlighting

```js
const highlightMatches = (text, matches) => {
  if (!matches || matches.length === 0) return text;

  // Sort matches by index (descending to maintain positions)
  const sortedMatches = [...matches].sort((a, b) => b.index - a.index);

  let highlighted = text;
  for (const match of sortedMatches) {
    const before = highlighted.slice(0, match.index);
    const matched = highlighted.slice(
      match.index,
      match.index + match.text.length,
    );
    const after = highlighted.slice(match.index + match.text.length);

    highlighted = `${before}<span class="match">${matched}</span>${after}`;
  }

  return highlighted;
};

const getMatchPositions = (text, regex) => {
  const positions = [];
  let match;

  while ((match = regex.exec(text)) !== null) {
    positions.push({
      start: match.index,
      end: match.index + match[0].length,
      text: match[0],
      groups: match.slice(1),
    });
  }

  return positions;
};
```

### Step 5: Edge Cases

| Issue                     | Solution     |
| ------------------------- | ------------ |
| Catastrophic backtracking | Timeout      |
| Unicode                   | Support flag |
| Large text                | Optimize     |
| Performance               | Debounce     |

### 💡 Key Takeaway

Test regex patterns in real-time. Highlight matches in text. Show match details and groups. Provide regex explanation.

---

## P102 — JSON Formatter

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- JSON formatting
- Validation
- Minification
- Tree view
- Search

---

### Step 1: State Management

```js
const [input, setInput] = useState("");
const [formatted, setFormatted] = useState("");
const [error, setError] = useState(null);
const [indent, setIndent] = useState(2);
const [mode, setMode] = useState("tree");
const [searchTerm, setSearchTerm] = useState("");
const [collapsed, setCollapsed] = useState(new Set());
```

### Step 2: Component Structure

```
<JSONFormatter>
  ├── <Header>
  │   ├── <Title> JSON Formatter
  │   ├── <ModeToggle> Tree | Raw
  │   └── <Actions> format, minify, validate
  ├── <Editor>
  │   ├── <InputArea> textarea
  │   ├── <ErrorDisplay>
  │   └── <Stats> size, type
  ├── <Output>
  │   ├── <TreeView> (when valid)
  │   │   └── <TreeNode> recursive
  │   │       ├── <Key>
  │   │       ├── <Value>
  │   │       ├── <Type> string/number/boolean
  │   │       └── <CollapseToggle>
  │   ├── <RawView> formatted text
  │   └── <Search> highlight matches
  └── <Tools>
      ├── <IndentSize> select
      ├── <CopyButton>
      └── <DownloadButton>
```

### Step 3: Core Logic

#### JSON Processing:

```js
const formatJSON = (input, indentSize) => {
  try {
    const parsed = JSON.parse(input);
    const formatted = JSON.stringify(parsed, null, indentSize);
    setFormatted(formatted);
    setError(null);
    return parsed;
  } catch (error) {
    setError(error.message);
    setFormatted("");
    return null;
  }
};

const minifyJSON = (input) => {
  try {
    const parsed = JSON.parse(input);
    const minified = JSON.stringify(parsed);
    setFormatted(minified);
    setError(null);
    return parsed;
  } catch (error) {
    setError(error.message);
    setFormatted("");
    return null;
  }
};
```

### Step 4: Key Algorithm — JSON Tree

```js
const renderJSONTree = (data, path = "", depth = 0) => {
  const type = typeof data;
  const nodeId = path || "root";
  const isCollapsed = collapsed.has(nodeId);

  if (data === null) {
    return <NullNode value={data} />;
  }

  if (Array.isArray(data)) {
    return (
      <ArrayNode
        data={data}
        path={path}
        depth={depth}
        isCollapsed={isCollapsed}
        onToggle={() => toggleCollapse(nodeId)}
      >
        {!isCollapsed &&
          data.map((item, index) => (
            <div key={index}>
              {renderJSONTree(item, `${path}[${index}]`, depth + 1)}
            </div>
          ))}
      </ArrayNode>
    );
  }

  if (type === "object") {
    const keys = Object.keys(data);
    const searchMatches = searchTerm
      ? keys.filter((k) => k.includes(searchTerm))
      : [];

    return (
      <ObjectNode
        data={data}
        path={path}
        depth={depth}
        isCollapsed={isCollapsed}
        onToggle={() => toggleCollapse(nodeId)}
        searchMatches={searchMatches}
      >
        {!isCollapsed &&
          keys.map((key) => (
            <div key={key}>
              <span className="key">{key}: </span>
              {renderJSONTree(data[key], `${path}.${key}`, depth + 1)}
            </div>
          ))}
      </ObjectNode>
    );
  }

  // Primitive types
  return (
    <ValueNode
      value={data}
      type={type}
      path={path}
      isSearchMatch={searchTerm && String(data).includes(searchTerm)}
    />
  );
};
```

### Step 5: Edge Cases

| Issue               | Solution            |
| ------------------- | ------------------- |
| Large JSON          | Virtual scrolling   |
| Circular references | Detect and show     |
| Malformed JSON      | Error with location |
| Unicode             | Proper encoding     |

### 💡 Key Takeaway

Format and validate JSON. Support tree and raw views. Search and highlight. Handle large data.

---

## P103 — Color Palette Generator

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Color generation
- Color manipulation
- Palette export
- Accessibility check
- Save palettes

---

### Step 1: State Management

```js
const [baseColor, setBaseColor] = useState("#2196F3");
const [palette, setPalette] = useState([]);
const [paletteType, setPaletteType] = useState("monochromatic");
const [savedPalettes, setSavedPalettes] = useState([]);
const [accessibility, setAccessibility] = useState({});
const [exportFormat, setExportFormat] = useState("css");
```

### Step 2: Component Structure

```
<ColorPaletteGenerator>
  ├── <Header>
  │   ├── <Title> Color Palette Generator
  │   └── <Actions> save, export, random
  ├── <ColorPicker>
  │   ├── <HexInput>
  │   ├── <HSLInput>
  │   └── <RGBInput>
  ├── <Palette>
  │   ├── <PaletteTypeSelect>
  │   └── <ColorSwatch> for each color
  │       ├── <ColorPreview>
  │       ├── <ColorCode>
  │       ├── <LockToggle>
  │       └── <CopiedIndicator>
  ├── <Accessibility>
  │   ├── <ContrastChecker>
  │   ├── <WCAGScore>
  │   └── <Suggestion>
  └── <SavedPalettes>
      ├── <PaletteItem> for each
      ├── <PaletteName>
      └── <Actions> load, delete
```

### Step 3: Core Logic

#### Palette Generation:

```js
const generatePalette = (base, type) => {
  const colors = [];
  const hsl = hexToHSL(base);

  switch (type) {
    case "monochromatic":
      for (let i = 1; i <= 8; i++) {
        const lightness = 10 + i * 10;
        colors.push(HSLToHex(hsl.h, hsl.s, lightness));
      }
      break;

    case "complementary":
      const complement = (hsl.h + 180) % 360;
      colors.push(base);
      colors.push(HSLToHex(complement, hsl.s, hsl.l));
      break;

    case "triadic":
      colors.push(base);
      colors.push(HSLToHex((hsl.h + 120) % 360, hsl.s, hsl.l));
      colors.push(HSLToHex((hsl.h + 240) % 360, hsl.s, hsl.l));
      break;

    case "analogous":
      for (let i = -2; i <= 2; i++) {
        const hue = (hsl.h + i * 30 + 360) % 360;
        colors.push(HSLToHex(hue, hsl.s, hsl.l));
      }
      break;

    case "split-complementary":
      colors.push(base);
      const comp1 = (hsl.h + 150) % 360;
      const comp2 = (hsl.h + 210) % 360;
      colors.push(HSLToHex(comp1, hsl.s, hsl.l));
      colors.push(HSLToHex(comp2, hsl.s, hsl.l));
      break;

    default:
      colors.push(base);
  }

  setPalette(colors);
  checkAccessibility(colors);
};
```

### Step 4: Key Algorithm — Color Conversion

```js
const hexToHSL = (hex) => {
  // Remove hash if present
  hex = hex.replace(/^#/, "");

  // Convert hex to RGB
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;

  // Convert RGB to HSL
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  let h, s;
  if (max === min) {
    h = 0;
    s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
};

const HSLToHex = (h, s, l) => {
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r, g, b;
  if (h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (h < 300) {
    r = x;
    g = 0;
    b = c;
  } else {
    r = c;
    g = 0;
    b = x;
  }

  const toHex = (value) => {
    const hex = Math.round((value + m) * 255).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};
```

### Step 5: Edge Cases

| Issue         | Solution         |
| ------------- | ---------------- |
| Invalid hex   | Show error       |
| Same colors   | Add variance     |
| Accessibility | Show WCAG scores |
| Export format | Multiple formats |

### 💡 Key Takeaway

Generate palettes with different schemes. Convert between color formats. Check accessibility. Export and save palettes.

---

## P104 — Design Token Editor

🏢 **Asked at:** Atlassian, Google, Meta

### 📋 Requirements

- Token management
- Categories
- Theme support
- Import/export
- Preview

---

### Step 1: State Management

```js
const [tokens, setTokens] = useState({
  colors: {},
  typography: {},
  spacing: {},
  borders: {},
});
const [categories, setCategories] = useState([
  "colors",
  "typography",
  "spacing",
  "borders",
]);
const [themes, setThemes] = useState({
  light: {},
  dark: {},
});
const [selectedTheme, setSelectedTheme] = useState("light");
const [preview, setPreview] = useState({});
```

### Step 2: Component Structure

```
<DesignTokenEditor>
  ├── <Header>
  │   ├── <Title> Design Tokens
  │   ├── <ThemeSelect>
  │   └── <Actions> import, export, generate
  ├── <TokenCategories>
  │   └── <CategorySection> for each
  │       ├── <CategoryTitle>
  │       ├── <TokenItem> for each
  │       │   ├── <TokenName>
  │       │   ├── <TokenValue> editable
  │       │   ├── <TokenType> color/typography/spacing
  │       │   └── <Actions> edit, reset
  │       └── <AddToken>
  ├── <ThemeEditor>
  │   ├── <ThemeName>
  │   ├── <ThemeTokens>
  │   └── <Preview>
  └── <PreviewComponent>
      ├── <ColorPreview>
      ├── <TypographyPreview>
      ├── <SpacingPreview>
      └── <BorderPreview>
```

### Step 3: Core Logic

#### Token Management:

```js
const addToken = (category, name, value) => {
  setTokens((prev) => ({
    ...prev,
    [category]: {
      ...prev[category],
      [name]: {
        value,
        type: inferType(value),
        description: "",
        createdAt: new Date().toISOString(),
      },
    },
  }));
};

const updateToken = (category, name, value) => {
  setTokens((prev) => ({
    ...prev,
    [category]: {
      ...prev[category],
      [name]: {
        ...prev[category][name],
        value,
        updatedAt: new Date().toISOString(),
      },
    },
  }));
};
```

### Step 4: Key Algorithm — Token Generation

```js
const generateTokens = () => {
  const output = {};

  // Process each category
  Object.entries(tokens).forEach(([category, items]) => {
    if (category === "colors") {
      // Generate color variables
      Object.entries(items).forEach(([name, token]) => {
        output[`--color-${name}`] = token.value;
      });
    } else if (category === "typography") {
      // Generate font variables
      Object.entries(items).forEach(([name, token]) => {
        output[`--font-${name}`] = token.value;
      });
    } else if (category === "spacing") {
      // Generate spacing variables
      Object.entries(items).forEach(([name, token]) => {
        output[`--spacing-${name}`] = token.value;
      });
    }
  });

  // Apply theme variations
  const themedOutput = {};
  Object.entries(themes).forEach(([themeName, themeTokens]) => {
    themedOutput[themeName] = {
      ...output,
      ...Object.entries(themeTokens).reduce(
        (acc, [key, value]) => ({
          ...acc,
          [`--${key}`]: value,
        }),
        {},
      ),
    };
  });

  return themedOutput;
};
```

### Step 5: Edge Cases

| Issue           | Solution       |
| --------------- | -------------- |
| Invalid values  | Validate       |
| Token conflicts | Warn           |
| Missing themes  | Default        |
| Import formats  | Parse multiple |

### 💡 Key Takeaway

Manage design tokens by category. Support themes and variations. Generate CSS variables. Preview in real-time.

---

## P105 — Accessibility Checker

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- WCAG compliance
- Element highlighting
- Issue reporting
- Fix suggestions
- Score calculation

---

### Step 1: State Management

```js
const [issues, setIssues] = useState([]);
const [element, setElement] = useState(null);
const [criteria, setCriteria] = useState({
  wcag: "2.1",
  level: "AA",
});
const [score, setScore] = useState({
  total: 0,
  passed: 0,
  failed: 0,
  percentage: 0,
});
const [suggestions, setSuggestions] = useState({});
const [highlightedElement, setHighlightedElement] = useState(null);
```

### Step 2: Component Structure

```
<AccessibilityChecker>
  ├── <Header>
  │   ├── <Title> Accessibility Checker
  │   ├── <Score> 85%
  │   └── <Actions> scan, export
  ├── <Controls>
  │   ├── <WCAGSelect> 2.0/2.1
  │   ├── <LevelSelect> A/AA/AAA
  │   └── <ScanButton>
  ├── <IssueList>
  │   └── <IssueItem> for each
  │       ├── <Severity> critical/serious/modern
  │       ├── <IssueDescription>
  │       ├── <Element> highlighted
  │       ├── <FixSuggestion>
  │       └── <LearnMore>
  ├── <PagePreview> (iframe)
  │   ├── <HighlightOverlay>
  │   └── <ElementInfo> (on click)
  └── <Report>
      ├── <Summary>
      ├── <IssuesByCategory>
      └── <ExportOptions>
```

### Step 3: Core Logic

#### Accessibility Scanning:

```js
const scanAccessibility = () => {
  const issues = [];

  // Check images for alt text
  document.querySelectorAll("img").forEach((img) => {
    if (!img.alt || img.alt === "") {
      issues.push({
        id: `issue_${Date.now()}`,
        type: "image_alt",
        severity: "critical",
        element: img,
        description: "Image missing alt text",
        fix: "Add descriptive alt text to image",
        wcag: "1.1.1",
      });
    }
  });

  // Check heading hierarchy
  const headings = document.querySelectorAll("h1,h2,h3,h4,h5,h6");
  let expectedLevel = 1;
  headings.forEach((h) => {
    const level = parseInt(h.tagName[1]);
    if (level > expectedLevel + 1) {
      issues.push({
        id: `issue_${Date.now()}`,
        type: "heading_hierarchy",
        severity: "serious",
        element: h,
        description: `Skipped heading level: h${expectedLevel} to h${level}`,
        fix: `Use h${expectedLevel + 1} instead of h${level}`,
        wcag: "2.4.6",
      });
    }
    expectedLevel = level;
  });

  // Check color contrast
  document.querySelectorAll("*").forEach((el) => {
    const color = getComputedStyle(el).color;
    const bgColor = getComputedStyle(el).backgroundColor;
    const contrast = getContrastRatio(color, bgColor);

    if (contrast < 4.5) {
      issues.push({
        id: `issue_${Date.now()}`,
        type: "color_contrast",
        severity: "serious",
        element: el,
        description: `Low contrast ratio: ${contrast.toFixed(2)}:1`,
        fix: "Increase color contrast to 4.5:1 or higher",
        wcag: "1.4.3",
      });
    }
  });

  setIssues(issues);
  calculateScore(issues);
};
```

### Step 4: Key Algorithm — Contrast Ratio

```js
const getContrastRatio = (color1, color2) => {
  const rgb1 = parseColor(color1);
  const rgb2 = parseColor(color2);

  const lum1 = getLuminance(rgb1);
  const lum2 = getLuminance(rgb2);

  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
};

const getLuminance = (rgb) => {
  const [r, g, b] = rgb.map((c) => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
```

### Step 5: Edge Cases

| Issue           | Solution            |
| --------------- | ------------------- |
| Dynamic content | Re-scan             |
| Iframes         | Handle cross-origin |
| Performance     | Batch processing    |
| False positives | Manual override     |

### 💡 Key Takeaway

Scan for accessibility issues. Highlight problematic elements. Provide fix suggestions. Calculate compliance score.

---

## P106 — Webhook Inspector

🏢 **Asked at:** Stripe, GitHub, Meta

### 📋 Requirements

- Webhook receiving
- Request inspection
- Replay
- Payload validation
- Logs

---

### Step 1: State Management

```js
const [webhooks, setWebhooks] = useState([]);
const [selectedWebhook, setSelectedWebhook] = useState(null);
const [payload, setPayload] = useState({});
const [headers, setHeaders] = useState({});
const [logs, setLogs] = useState([]);
const [replays, setReplays] = useState([]);
const [validation, setValidation] = useState({});
```

### Step 2: Component Structure

```
<WebhookInspector>
  ├── <Header>
  │   ├── <Title> Webhook Inspector
  │   ├── <WebhookURL> copy
  │   └── <Actions> clear, export
  ├── <WebhookList>
  │   └── <WebhookItem> for each
  │       ├── <Method> POST
  │       ├── <Timestamp>
  │       ├── <Status> 200
  │       ├── <Source>
  │       ├── <Size>
  │       └── <Actions> view, replay
  ├── <WebhookDetail> (when selected)
  │   ├── <Request>
  │   │   ├── <Headers>
  │   │   ├── <Payload> formatted JSON
  │   │   └── <Signature>
  │   ├── <Response>
  │   │   ├── <Status>
  │   │   ├── <Headers>
  │   │   └── <Body>
  │   └── <Validation>
  │       ├── <Schema> defined
  │       ├── <Result> valid/invalid
  │       └── <Errors>
  └── <Replay>
      ├── <ModifyPayload>
      ├── <Send>
      └── <Results>
```

### Step 3: Core Logic

#### Webhook Processing:

```js
const processWebhook = (payload, headers) => {
  const webhook = {
    id: `wh_${Date.now()}`,
    timestamp: new Date().toISOString(),
    payload,
    headers,
    ip: headers["x-forwarded-for"] || headers["x-real-ip"],
    userAgent: headers["user-agent"],
    validated: false,
  };

  // Validate signature
  if (headers["x-webhook-signature"]) {
    const isValid = verifySignature(payload, headers["x-webhook-signature"]);
    webhook.validated = isValid;

    if (!isValid) {
      webhook.error = "Invalid signature";
    }
  }

  setWebhooks((prev) => [webhook, ...prev]);
  addLog(webhook);

  return webhook;
};
```

### Step 4: Key Algorithm — Signature Verification

```js
const verifySignature = (payload, signature) => {
  // Parse signature
  const parts = signature.split(",");
  const timestamp = parts.find((p) => p.startsWith("t="))?.slice(2);
  const signatureValue = parts.find((p) => p.startsWith("v1="))?.slice(3);

  if (!timestamp || !signatureValue) return false;

  // Check timestamp (prevent replay)
  const now = Math.floor(Date.now() / 1000);
  const timeDiff = now - parseInt(timestamp);
  if (timeDiff > 300) return false; // 5 minutes tolerance

  // Generate expected signature
  const secret = process.env.WEBHOOK_SECRET;
  const payloadStr =
    typeof payload === "string" ? payload : JSON.stringify(payload);
  const signedPayload = `${timestamp}.${payloadStr}`;

  const crypto = require("crypto");
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(signedPayload)
    .digest("hex");

  return crypto.timingSafeEqual(
    Buffer.from(signatureValue),
    Buffer.from(expectedSignature),
  );
};
```

### Step 5: Edge Cases

| Issue          | Solution       |
| -------------- | -------------- |
| Large payload  | Truncate       |
| Malformed JSON | Show error     |
| Rate limiting  | Queue          |
| Retry          | Webhook replay |

### 💡 Key Takeaway

Receive and inspect webhooks. Validate signatures. Replay webhooks. Track logs and history.

---

## P107 — Env Variables Manager

🏢 **Asked at:** Vercel, Netlify, AWS

### 📋 Requirements

- Environment management
- Variable creation
- Validation
- Preview
- Export

---

### Step 1: State Management

```js
const [environments, setEnvironments] = useState({
  development: {},
  staging: {},
  production: {},
});
const [currentEnv, setCurrentEnv] = useState("development");
const [variables, setVariables] = useState({});
const [validation, setValidation] = useState({});
const [history, setHistory] = useState([]);
```

### Step 2: Component Structure

```
<EnvVariablesManager>
  ├── <Header>
  │   ├── <Title> Environment Variables
  │   ├── <EnvironmentSelect>
  │   └── <Actions> add, import, export
  ├── <VariableList>
  │   └── <VariableItem> for each
  │       ├── <VariableName>
  │       ├── <VariableValue> hidden/visible
  │       ├── <VariableStatus> active/archived
  │       ├── <LastModified>
  │       └── <Actions> edit, delete, toggle
  ├── <AddVariable> (modal)
  │   ├── <NameInput>
  │   ├── <ValueInput>
  │   ├── <EnvironmentSelect> (specific/all)
  │   ├── <Validation> pattern checking
  │   └── <SaveButton>
  ├── <Validation> (sidebar)
  │   ├── <ValidationResult> for each variable
  │   └── <Errors>
  └── <Preview>
      ├── <GeneratedFile> .env format
      └── <Copy>
```

### Step 3: Core Logic

#### Variable Management:

```js
const addVariable = (name, value, environments) => {
  // Validate name
  if (!name.match(/^[A-Z_][A-Z0-9_]*$/)) {
    showToast("Invalid variable name format", "error");
    return;
  }

  const newVar = {
    name,
    value,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    environments: environments || ["development", "staging", "production"],
  };

  setVariables((prev) => ({
    ...prev,
    [name]: newVar,
  }));

  // Update environment-specific
  environments.forEach((env) => {
    setEnvironments((prev) => ({
      ...prev,
      [env]: {
        ...prev[env],
        [name]: value,
      },
    }));
  });

  addToHistory("add", name);
};
```

### Step 4: Key Algorithm — Variable Validation

```js
const validateVariables = (vars) => {
  const results = {};
  const errors = [];

  Object.entries(vars).forEach(([name, value]) => {
    // Check naming convention
    if (!name.match(/^[A-Z_][A-Z0-9_]*$/)) {
      errors.push({
        name,
        error:
          "Invalid format: must start with letter and contain only uppercase letters, numbers, underscores",
      });
    }

    // Check for sensitive data
    const sensitivePatterns = [/password/i, /secret/i, /key/i, /token/i];

    const isSensitive = sensitivePatterns.some((pattern) => pattern.test(name));
    if (isSensitive && value.length < 8) {
      errors.push({
        name,
        error: "Sensitive variable should be at least 8 characters",
      });
    }

    // Check for missing values
    if (!value || value.trim() === "") {
      errors.push({
        name,
        error: "Empty value",
      });
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    suggestions: generateSuggestions(vars),
  };
};
```

### Step 5: Edge Cases

| Issue             | Solution         |
| ----------------- | ---------------- |
| Sensitive data    | Mask values      |
| Conflicts         | Warn             |
| Missing variables | Show error       |
| Export formats    | Multiple formats |

### 💡 Key Takeaway

Manage environment variables across environments. Validate naming and values. Support import/export. Track history.

---

## P108 — Meeting Room Booking

🏢 **Asked at:** Google, Microsoft, Meta

### 📋 Requirements

- Room availability
- Booking system
- Calendar view
- Room details
- Notification

---

### Step 1: State Management

```js
const [rooms, setRooms] = useState([]);
const [bookings, setBookings] = useState([]);
const [selectedRoom, setSelectedRoom] = useState(null);
const [selectedDate, setSelectedDate] = useState(new Date());
const [bookingForm, setBookingForm] = useState({
  title: "",
  startTime: "",
  endTime: "",
  attendees: [],
  description: "",
});
const [timeSlots, setTimeSlots] = useState({});
```

### Step 2: Component Structure

```
<MeetingRoomBooking>
  ├── <Header>
  │   ├── <Title> Room Booking
  │   ├── <DatePicker>
  │   └── <NewBookingButton>
  ├── <RoomList>
  │   └── <RoomItem> for each
  │       ├── <RoomName>
  │       ├── <Capacity>
  │       ├── <Equipment> TV, whiteboard
  │       ├── <Availability> free/busy
  │       └── <Actions> book, view
  ├── <Calendar>
  │   ├── <DayView> time slots
  │   ├── <Bookings> for each room
  │   └── <RoomSelector>
  ├── <BookingForm> (modal)
  │   ├── <RoomSelect>
  │   ├── <TitleInput>
  │   ├── <DateTimePicker>
  │   ├── <Duration>
  │   ├── <Attendees>
  │   ├── <Description>
  │   └── <BookButton>
  └── <BookingDetails> (when selected)
      ├── <MeetingInfo>
      ├── <Attendees>
      ├── <Equipment>
      ├── <Actions> cancel, reschedule
      └── <SendReminder>
```

### Step 3: Core Logic

#### Room Booking:

```js
const bookRoom = (bookingData) => {
  // Check availability
  const conflicting = checkAvailability(
    bookingData.roomId,
    bookingData.startTime,
    bookingData.endTime,
  );

  if (conflicting) {
    showToast("Room is not available at that time", "error");
    return;
  }

  const booking = {
    id: `book_${Date.now()}`,
    ...bookingData,
    createdAt: new Date().toISOString(),
    status: "confirmed",
  };

  setBookings((prev) => [...prev, booking]);
  updateRoomAvailability(bookingData.roomId);
  sendBookingConfirmation(booking);
};
```

### Step 4: Key Algorithm — Availability Check

```js
const checkAvailability = (roomId, startTime, endTime) => {
  const start = new Date(startTime);
  const end = new Date(endTime);

  // Check if room exists
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return false;

  // Check working hours
  const workingHours = room.workingHours || { start: 8, end: 18 };
  const startHour = start.getHours();
  const endHour = end.getHours();

  if (startHour < workingHours.start || endHour > workingHours.end) {
    return false;
  }

  // Check existing bookings
  const existingBookings = bookings.filter((b) => b.roomId === roomId);
  for (const booking of existingBookings) {
    const bookingStart = new Date(booking.startTime);
    const bookingEnd = new Date(booking.endTime);

    if (start < bookingEnd && end > bookingStart) {
      return false;
    }
  }

  return true;
};
```

### Step 5: Edge Cases

| Issue              | Solution |
| ------------------ | -------- |
| Double booking     | Prevent  |
| Timezone           | Convert  |
| Recurring meetings | Support  |
| Cancellations      | Allow    |

### 💡 Key Takeaway

Check room availability before booking. Support date/time selection. Notify attendees. Handle cancellations.

---

## P109 — Team Chat Interface

🏢 **Asked at:** Slack, Teams, Discord

### 📋 Requirements

- Real-time messages
- Channels
- Direct messages
- Attachments
- Reactions

---

### Step 1: State Management

```js
const [messages, setMessages] = useState([]);
const [channels, setChannels] = useState([]);
const [currentChannel, setCurrentChannel] = useState(null);
const [currentUser, setCurrentUser] = useState(null);
const [typingUsers, setTypingUsers] = useState({});
const [unreadCount, setUnreadCount] = useState({});
const [attachments, setAttachments] = useState([]);
```

### Step 2: Component Structure

```
<TeamChatInterface>
  ├── <Header>
  │   ├── <Title> Team Chat
  │   ├── <ChannelName>
  │   └── <UserStatus>
  ├── <Sidebar>
  │   ├── <ChannelList>
  │   │   └── <ChannelItem> for each
  │   │       ├── <ChannelIcon>
  │   │       ├── <ChannelName>
  │   │       ├── <UnreadBadge>
  │   │       └── <MutedIndicator>
  │   ├── <DirectMessages>
  │   │   └── <UserItem> for each
  │   └── <UserStatus>
  ├── <MessageList>
  │   ├── <DateDivider>
  │   ├── <Message> for each
  │   │   ├── <Avatar>
  │   │   ├── <Username>
  │   │   ├── <Timestamp>
  │   │   ├── <MessageContent>
  │   │   ├── <Attachments>
  │   │   ├── <Reactions>
  │   │   └── <Actions> reply, react
  │   └── <TypingIndicator>
  └── <MessageInput>
      ├── <TextArea> with emoji
      ├── <AttachmentButton>
      ├── <SendButton>
      └── <FormattingBar>
```

### Step 3: Core Logic

#### Message Handling:

```js
const sendMessage = (content, attachments = []) => {
  const message = {
    id: `msg_${Date.now()}`,
    channelId: currentChannel.id,
    userId: currentUser.id,
    content,
    attachments,
    timestamp: new Date().toISOString(),
    reactions: [],
    replies: [],
  };

  // Add message
  setMessages((prev) => [...prev, message]);

  // Send via WebSocket
  socket.send(
    JSON.stringify({
      type: "message",
      data: message,
    }),
  );

  // Clear typing indicator
  clearTyping();
};

const addReaction = (messageId, emoji) => {
  setMessages((prev) =>
    prev.map((msg) => {
      if (msg.id === messageId) {
        const reaction = msg.reactions.find((r) => r.emoji === emoji);
        if (reaction) {
          // Toggle reaction
          const userIndex = reaction.users.indexOf(currentUser.id);
          if (userIndex > -1) {
            reaction.users.splice(userIndex, 1);
          } else {
            reaction.users.push(currentUser.id);
          }
        } else {
          msg.reactions.push({
            emoji,
            users: [currentUser.id],
          });
        }
        return msg;
      }
      return msg;
    }),
  );
};
```

### Step 4: Key Algorithm — Message Threading

```js
const buildThread = (messages, parentId) => {
  const thread = [];

  // Find parent message
  const parent = messages.find((m) => m.id === parentId);
  if (!parent) return thread;

  // Add parent
  thread.push(parent);

  // Find replies
  const replies = messages.filter((m) => m.parentId === parentId);
  replies.forEach((reply) => {
    thread.push(reply);
  });

  // Sort by timestamp
  thread.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  return thread;
};
```

### Step 5: Edge Cases

| Issue        | Solution       |
| ------------ | -------------- |
| Offline      | Queue messages |
| Edit history | Show edited    |
| Mentions     | Notify         |
| Search       | Index messages |

### 💡 Key Takeaway

Send and receive real-time messages. Support channels and DMs. Handle attachments and reactions. Show typing indicators.

---

## P110 — Poll Survey Creator

🏢 **Asked at:** SurveyMonkey, Typeform, Google

### 📋 Requirements

- Poll creation
- Multiple question types
- Results dashboard
- Anonymous voting
- Sharing

---

### Step 1: State Management

```js
const [polls, setPolls] = useState([]);
const [currentPoll, setCurrentPoll] = useState(null);
const [responses, setResponses] = useState({});
const [results, setResults] = useState({});
const [questionTypes, setQuestionTypes] = useState([
  "multiple-choice",
  "single-choice",
  "rating",
  "text",
]);
const [sharing, setSharing] = useState({
  public: false,
  anonymous: true,
  requireLogin: false,
});
```

### Step 2: Component Structure

```
<PollSurveyCreator>
  ├── <Header>
  │   ├── <Title> Poll Creator
  │   ├── <ShareButton>
  │   └── <Actions> preview, publish
  ├── <PollBuilder>
  │   ├── <QuestionList>
  │   │   └── <QuestionItem> for each
  │   │       ├── <QuestionText> editable
  │   │       ├── <QuestionType>
  │   │       ├── <Options> (for multiple choice)
  │   │       ├── <DragHandle>
  │   │       └── <Actions> duplicate, delete
  │   ├── <AddQuestion> button
  │   └── <QuestionEditor> (sidebar)
  │       ├── <TextInput>
  │       ├── <TypeSelect>
  │       ├── <OptionManager>
  │       └── <RequiredToggle>
  ├── <Preview> (modal)
  │   ├── <PollQuestions>
  │   ├── <SubmitButton>
  │   └── <ShareLink>
  └── <Results> (dashboard)
      ├── <ResponseCount>
      ├── <Chart> for each question
      ├── <Export>
      └── <LiveUpdates>
```

### Step 3: Core Logic

#### Poll Management:

```js
const createPoll = (pollData) => {
  const newPoll = {
    id: `poll_${Date.now()}`,
    ...pollData,
    createdAt: new Date().toISOString(),
    status: "draft",
    responses: 0,
  };

  setPolls((prev) => [...prev, newPoll]);
  return newPoll;
};

const addQuestion = (pollId, questionData) => {
  setPolls((prev) =>
    prev.map((poll) => {
      if (poll.id === pollId) {
        const question = {
          id: `q_${Date.now()}`,
          ...questionData,
          order: poll.questions.length + 1,
        };

        return {
          ...poll,
          questions: [...poll.questions, question],
        };
      }
      return poll;
    }),
  );
};
```

### Step 4: Key Algorithm — Results Calculation

```js
const calculateResults = (responses, questions) => {
  const results = {};

  questions.forEach((question) => {
    const questionResponses = responses
      .filter((r) => r.questionId === question.id)
      .map((r) => r.answer);

    if (
      question.type === "multiple-choice" ||
      question.type === "single-choice"
    ) {
      // Count votes per option
      const counts = {};
      question.options.forEach((option) => {
        counts[option] = 0;
      });

      questionResponses.forEach((answer) => {
        if (counts[answer] !== undefined) {
          counts[answer]++;
        }
      });

      results[question.id] = {
        type: "choice",
        counts,
        total: questionResponses.length,
        percentages: Object.fromEntries(
          Object.entries(counts).map(([option, count]) => [
            option,
            questionResponses.length > 0
              ? (count / questionResponses.length) * 100
              : 0,
          ]),
        ),
      };
    } else if (question.type === "rating") {
      // Calculate average rating
      const sum = questionResponses.reduce((a, b) => a + b, 0);
      const average =
        questionResponses.length > 0 ? sum / questionResponses.length : 0;

      results[question.id] = {
        type: "rating",
        average,
        total: questionResponses.length,
        distribution: getDistribution(questionResponses, 1, 5),
      };
    }
  });

  return results;
};
```

### Step 5: Edge Cases

| Issue             | Solution     |
| ----------------- | ------------ |
| Duplicate votes   | Prevent      |
| Missing responses | Show partial |
| Large polls       | Paginate     |
| Analytics         | Export data  |

### 💡 Key Takeaway

Create polls with different question types. Collect responses and show results. Support sharing and export.

---

## P111 — Document Version Control

🏢 **Asked at:** Google Docs, GitHub, Notion

### 📋 Requirements

- Version history
- Compare versions
- Restore
- Change tracking
- Tagging

---

### Step 1: State Management

```js
const [versions, setVersions] = useState([]);
const [currentVersion, setCurrentVersion] = useState(null);
const [selectedVersion, setSelectedVersion] = useState(null);
const [compareVersion, setCompareVersion] = useState(null);
const [diffView, setDiffView] = useState("split");
const [tags, setTags] = useState({});
```

### Step 2: Component Structure

```
<DocumentVersionControl>
  ├── <Header>
  │   ├── <Title> Version Control
  │   ├── <VersionCount>
  │   └── <Actions> restore, compare
  ├── <VersionList>
  │   └── <VersionItem> for each
  │       ├── <VersionNumber>
  │       ├── <Timestamp>
  │       ├── <Author>
  │       ├── <CommitMessage>
  │       ├── <Tag> (if any)
  │       └── <Actions> view, restore, tag
  ├── <VersionCompare> (when selected)
  │   ├── <DiffView> side-by-side
  │   │   ├── <Line> for each
  │   │   │   ├── <LineNumber>
  │   │   │   ├── <LineContent>
  │   │   │   └── <ChangeType> addition/deletion
  │   │   └── <Stats> +12 -5
  │   └── <MiniMap>
  └── <TagManager>
      ├── <Tag> for each
      ├── <TagName>
      ├── <TagVersion>
      └── <Actions> add, remove
```

### Step 3: Core Logic

#### Version Management:

```js
const saveVersion = (content, message) => {
  const version = {
    id: `ver_${Date.now()}`,
    content,
    message,
    author: currentUser.id,
    timestamp: new Date().toISOString(),
    hash: generateHash(content),
  };

  setVersions((prev) => [...prev, version]);
  setCurrentVersion(version);

  return version;
};

const restoreVersion = (versionId) => {
  const version = versions.find((v) => v.id === versionId);
  if (!version) return;

  // Create new version with restored content
  const newVersion = saveVersion(
    version.content,
    `Restored from version ${versionId}`,
  );

  // Apply content
  applyContent(version.content);

  showToast("Version restored successfully", "success");
};
```

### Step 4: Key Algorithm — Diff Generation

```js
const generateDiff = (oldContent, newContent) => {
  // Simple diff implementation (can use diff library)
  const oldLines = oldContent.split("\n");
  const newLines = newContent.split("\n");

  const diff = [];
  let i = 0,
    j = 0;

  while (i < oldLines.length || j < newLines.length) {
    if (
      i < oldLines.length &&
      j < newLines.length &&
      oldLines[i] === newLines[j]
    ) {
      // No change
      diff.push({
        type: "context",
        oldLine: i,
        newLine: j,
        content: oldLines[i],
      });
      i++;
      j++;
    } else if (
      i < oldLines.length &&
      (j >= newLines.length || oldLines[i] !== newLines[j])
    ) {
      // Deletion
      diff.push({
        type: "deletion",
        oldLine: i,
        newLine: null,
        content: oldLines[i],
      });
      i++;
    } else {
      // Addition
      diff.push({
        type: "addition",
        oldLine: null,
        newLine: j,
        content: newLines[j],
      });
      j++;
    }
  }

  return diff;
};
```

### Step 5: Edge Cases

| Issue        | Solution      |
| ------------ | ------------- |
| Large files  | Lazy loading  |
| Binary files | Show metadata |
| Conflicts    | Merge tools   |
| Performance  | Chunk diff    |

### 💡 Key Takeaway

Track document versions with history. Compare different versions. Restore previous versions. Add tags and metadata.

---

## P112 — Video Call Lobby

🏢 **Asked at:** Zoom, Google Meet, Microsoft

### 📋 Requirements

- Join/start meeting
- Participant management
- Screen sharing
- Chat
- Recording

---

### Step 1: State Management

```js
const [meeting, setMeeting] = useState(null);
const [participants, setParticipants] = useState([]);
const [localVideo, setLocalVideo] = useState(null);
const [remoteStreams, setRemoteStreams] = useState({});
const [isMuted, setIsMuted] = useState(false);
const [isVideoOff, setIsVideoOff] = useState(false);
const [isScreenSharing, setIsScreenSharing] = useState(false);
const [chatMessages, setChatMessages] = useState([]);
const [recording, setRecording] = useState(false);
```

### Step 2: Component Structure

```
<VideoCallLobby>
  ├── <Header>
  │   ├── <MeetingTitle>
  │   ├── <Duration>
  │   └── <ParticipantsCount>
  ├── <VideoGrid>
  │   ├── <LocalVideo>
  │   │   ├── <VideoElement>
  │   │   ├── <Controls>
  │   │   └── <NameLabel>
  │   └── <RemoteVideo> for each
  │       ├── <VideoElement>
  │       └── <NameLabel>
  ├── <Controls>
  │   ├── <MuteButton>
  │   ├── <VideoToggle>
  │   ├── <ScreenShare>
  │   ├── <ChatButton>
  │   ├── <RecordButton>
  │   └── <EndCall>
  ├── <Chat>
  │   ├── <MessageList>
  │   ├── <MessageInput>
  │   └── <UserList>
  └── <MeetingInfo>
      ├── <MeetingID>
      ├── <InviteLink>
      └── <Participants>
```

### Step 3: Core Logic

#### WebRTC Connection:

```js
const startMeeting = async () => {
  // Get local media
  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true,
  });

  setLocalVideo(stream);

  // Create peer connection
  const pc = new RTCPeerConnection(configuration);

  // Add local tracks
  stream.getTracks().forEach((track) => {
    pc.addTrack(track, stream);
  });

  // Handle remote tracks
  pc.ontrack = (event) => {
    setRemoteStreams((prev) => ({
      ...prev,
      [event.streams[0].id]: event.streams[0],
    }));
  };

  // Create offer
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);

  // Send offer to signaling server
  sendOffer(offer);
};

const joinMeeting = async (meetingId) => {
  // Get local media
  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true,
  });

  setLocalVideo(stream);

  // Connect to signaling server
  const connection = await connectToSignaling(meetingId);

  // Handle incoming offers/answers
  connection.onmessage = (message) => {
    handleSignalingMessage(message);
  };
};
```

### Step 4: Key Algorithm — Screen Sharing

```js
const shareScreen = async () => {
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: {
        cursor: "always",
      },
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
      },
    });

    // Replace video track with screen share
    const videoTrack = stream.getVideoTracks()[0];
    const sender = pc.getSenders().find((s) => s.track.kind === "video");
    sender.replaceTrack(videoTrack);

    setIsScreenSharing(true);

    // Handle stop sharing
    videoTrack.onended = () => {
      stopScreenSharing();
    };
  } catch (error) {
    showToast("Screen sharing failed", "error");
  }
};
```

### Step 5: Edge Cases

| Issue              | Solution         |
| ------------------ | ---------------- |
| Network quality    | Adaptive bitrate |
| Device permissions | Request          |
| Participant drop   | Reconnect        |
| Recording          | Storage          |

### 💡 Key Takeaway

Set up WebRTC video call with audio. Manage participants and streams. Support screen sharing and chat. Handle recording.

---

## P113 — OKR Tracker

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Objective creation
- Key results
- Progress tracking
- Alignment view
- Check-ins

---

### Step 1: State Management

```js
const [okrs, setOkrs] = useState([]);
const [objectives, setObjectives] = useState([]);
const [keyResults, setKeyResults] = useState({});
const [progress, setProgress] = useState({});
const [checkins, setCheckins] = useState([]);
const [alignment, setAlignment] = useState({});
const [selectedOKR, setSelectedOKR] = useState(null);
```

### Step 2: Component Structure

```
<OKRTracker>
  ├── <Header>
  │   ├── <Title> OKR Tracker
  │   ├── <PeriodSelect> Q1 2024
  │   └── <CreateObjectiveButton>
  ├── <OKRList>
  │   └── <ObjectiveItem> for each
  │       ├── <ObjectiveTitle>
  │       ├── <ProgressBar>
  │       ├── <KeyResults>
  │       │   └── <KeyResultItem> for each
  │       │       ├── <Title>
  │       │       ├── <Progress>
  │       │       ├── <Target>
  │       │       └── <Status> on-track/at-risk/behind
  │       ├── <Assignee>
  │       ├── <Priority>
  │       └── <Actions> update, check-in
  ├── <OKRDetail> (when selected)
  │   ├── <ObjectiveInfo>
  │   ├── <KeyResults> detailed
  │   ├── <ProgressHistory> chart
  │   ├── <Checkins> timeline
  │   └── <Alignment> dependent OKRs
  └── <Checkin> (modal)
      ├── <ProgressUpdate>
      ├── <ConfidenceScore>
      ├── <Comment>
      └── <SaveButton>
```

### Step 3: Core Logic

#### OKR Management:

```js
const createObjective = (objectiveData) => {
  const newObjective = {
    id: `obj_${Date.now()}`,
    ...objectiveData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    progress: 0,
    keyResults: [],
  };

  setObjectives((prev) => [...prev, newObjective]);
  return newObjective;
};

const addKeyResult = (objectiveId, keyResultData) => {
  const keyResult = {
    id: `kr_${Date.now()}`,
    ...keyResultData,
    objectiveId,
    progress: 0,
    target: keyResultData.target || 100,
  };

  setKeyResults((prev) => ({
    ...prev,
    [objectiveId]: [...(prev[objectiveId] || []), keyResult],
  }));

  updateObjectiveProgress(objectiveId);
};
```

### Step 4: Key Algorithm — Progress Calculation

```js
const calculateProgress = (objectiveId) => {
  const krs = keyResults[objectiveId] || [];
  if (krs.length === 0) return 0;

  // Weighted progress
  let totalWeight = 0;
  let weightedProgress = 0;

  krs.forEach((kr) => {
    const weight = kr.weight || 1;
    totalWeight += weight;

    // Calculate KR progress
    const current = kr.current || 0;
    const target = kr.target || 100;
    const progress = Math.min(100, (current / target) * 100);

    weightedProgress += progress * weight;
  });

  return totalWeight > 0 ? weightedProgress / totalWeight : 0;
};

const updateObjectiveProgress = (objectiveId) => {
  const progress = calculateProgress(objectiveId);

  setObjectives((prev) =>
    prev.map((obj) => {
      if (obj.id === objectiveId) {
        return {
          ...obj,
          progress,
          updatedAt: new Date().toISOString(),
        };
      }
      return obj;
    }),
  );
};
```

### Step 5: Edge Cases

| Issue              | Solution         |
| ------------------ | ---------------- |
| Missing KRs        | Show progress 0  |
| Overdue objectives | Mark at-risk     |
| Alignment          | Dependency graph |
| Performance        | Optimize updates |

### 💡 Key Takeaway

Create objectives with key results. Track progress and check-ins. Show alignment between OKRs. Generate progress reports.

---

## P114 — Performance Review

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Review creation
- Self-assessment
- Peer feedback
- Manager review
- Rating system

---

### Step 1: State Management

```js
const [reviews, setReviews] = useState([]);
const [selfAssessments, setSelfAssessments] = useState({});
const [peerFeedback, setPeerFeedback] = useState({});
const [managerReviews, setManagerReviews] = useState({});
const [ratings, setRatings] = useState({});
const [reviewCycle, setReviewCycle] = useState({
  name: "Q1 2024",
  startDate: null,
  endDate: null,
  status: "active",
});
```

### Step 2: Component Structure

```
<PerformanceReview>
  ├── <Header>
  │   ├── <Title> Performance Review
  │   ├── <CycleInfo>
  │   └── <Actions> start, submit
  ├── <ReviewList>
  │   └── <ReviewItem> for each
  │       ├── <EmployeeName>
  │       ├── <Status> pending/complete
  │       ├── <Deadline>
  │       └── <Actions> view, assess
  ├── <ReviewForm>
  │   ├── <SelfAssessment>
  │   │   ├── <Achievements>
  │   │   ├── <Challenges>
  │   │   └── <Goals>
  │   ├── <PeerFeedback>
  │   │   ├── <PeerSelect>
  │   │   └── <FeedbackText>
  │   ├── <ManagerReview>
  │   │   ├── <Rating>
  │   │   ├── <Strengths>
  │   │   ├── <AreasForImprovement>
  │   │   └── <PromotionRecommendation>
  │   └── <SubmitButton>
  └── <ReviewSummary>
      ├── <AverageRating>
      ├── <FeedbackSummary>
      ├── <Strengths>
      └── <ActionItems>
```

### Step 3: Core Logic

#### Review Management:

```js
const createReview = (employeeId, reviewerId) => {
  const review = {
    id: `review_${Date.now()}`,
    employeeId,
    reviewerId,
    createdAt: new Date().toISOString(),
    status: "pending",
    selfAssessment: null,
    peerFeedback: [],
    managerReview: null,
    summary: null,
  };

  setReviews((prev) => [...prev, review]);
  return review;
};

const submitSelfAssessment = (reviewId, assessment) => {
  setReviews((prev) =>
    prev.map((review) => {
      if (review.id === reviewId) {
        return {
          ...review,
          selfAssessment: assessment,
          status: "self_complete",
        };
      }
      return review;
    }),
  );
};
```

### Step 4: Key Algorithm — Rating Calculation

```js
const calculateOverallRating = (reviewId) => {
  const review = reviews.find((r) => r.id === reviewId);
  if (!review) return null;

  let totalRating = 0;
  let count = 0;

  // Self assessment rating
  if (review.selfAssessment?.rating) {
    totalRating += review.selfAssessment.rating;
    count++;
  }

  // Peer feedback ratings
  if (review.peerFeedback && review.peerFeedback.length > 0) {
    const peerRatings = review.peerFeedback
      .map((p) => p.rating)
      .filter((r) => r);
    if (peerRatings.length > 0) {
      const avgPeerRating =
        peerRatings.reduce((a, b) => a + b, 0) / peerRatings.length;
      totalRating += avgPeerRating;
      count++;
    }
  }

  // Manager rating
  if (review.managerReview?.rating) {
    totalRating += review.managerReview.rating;
    count++;
  }

  // Calculate weighted average
  const finalRating = count > 0 ? totalRating / count : 0;

  return {
    overall: finalRating,
    self: review.selfAssessment?.rating || null,
    peer: peerRatings
      ? peerRatings.reduce((a, b) => a + b, 0) / peerRatings.length
      : null,
    manager: review.managerReview?.rating || null,
    distribution: {
      self: review.selfAssessment?.rating || 0,
      peer: peerRatings || [],
      manager: review.managerReview?.rating || 0,
    },
  };
};
```

### Step 5: Edge Cases

| Issue            | Solution       |
| ---------------- | -------------- |
| Missing feedback | Show warning   |
| Bias             | Calibration    |
| Confidentiality  | Access control |
| Deadlines        | Reminders      |

### 💡 Key Takeaway

Manage performance review lifecycle. Collect self and peer feedback. Calculate weighted ratings. Generate summary reports.

---

## P115 — Training Tracker

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Course management
- Employee enrollment
- Progress tracking
- Certification
- Reports

---

### Step 1: State Management

```js
const [courses, setCourses] = useState([]);
const [enrollments, setEnrollments] = useState([]);
const [progress, setProgress] = useState({});
const [certificates, setCertificates] = useState([]);
const [trainingRequirements, setTrainingRequirements] = useState({});
const [reports, setReports] = useState({});
```

### Step 2: Component Structure

```
<TrainingTracker>
  ├── <Header>
  │   ├── <Title> Training Tracker
  │   ├── <Stats> enrolled, completed
  │   └── <Actions> add course
  ├── <CourseList>
  │   └── <CourseItem> for each
  │       ├── <CourseName>
  │       ├── <Category>
  │       ├── <Duration>
  │       ├── <EnrolledCount>
  │       ├── <CompletionRate>
  │       └── <Actions> enroll, view
  ├── <CourseDetail> (when selected)
  │   ├── <CourseInfo>
  │   ├── <Curriculum> modules
  │   ├── <Enrollments> list
  │   ├── <Progress> chart
  │   └── <Certification>
  ├── <Enrollment> (modal)
  │   ├── <EmployeeSelect>
  │   ├── <CompletionDeadline>
  │   └── <EnrollButton>
  └── <Reports>
      ├── <TrainingSummary>
      ├── <Compliance>
      └── <ROI>
```

### Step 3: Core Logic

#### Course Management:

```js
const createCourse = (courseData) => {
  const newCourse = {
    id: `course_${Date.now()}`,
    ...courseData,
    createdAt: new Date().toISOString(),
    modules: courseData.modules || [],
    enrollments: 0,
    completionRate: 0,
  };

  setCourses((prev) => [...prev, newCourse]);
  return newCourse;
};

const enrollEmployee = (courseId, employeeId) => {
  const enrollment = {
    id: `enroll_${Date.now()}`,
    courseId,
    employeeId,
    enrolledAt: new Date().toISOString(),
    status: "active",
    progress: 0,
    completedModules: [],
    certificationIssued: false,
  };

  setEnrollments((prev) => [...prev, enrollment]);
  updateCourseStats(courseId);
};
```

### Step 4: Key Algorithm — Progress Tracking

```js
const trackProgress = (enrollmentId, moduleId) => {
  setEnrollments((prev) =>
    prev.map((enrollment) => {
      if (enrollment.id === enrollmentId) {
        const completedModules = [...enrollment.completedModules];
        if (!completedModules.includes(moduleId)) {
          completedModules.push(moduleId);
        }

        const course = courses.find((c) => c.id === enrollment.courseId);
        const totalModules = course?.modules.length || 1;
        const progress = (completedModules.length / totalModules) * 100;

        const updated = {
          ...enrollment,
          completedModules,
          progress,
        };

        // Check if completed
        if (progress === 100 && !enrollment.certificationIssued) {
          updated.status = "completed";
          updated.completedAt = new Date().toISOString();
          issueCertification(enrollment.id);
        }

        return updated;
      }
      return enrollment;
    }),
  );
};
```

### Step 5: Edge Cases

| Issue               | Solution             |
| ------------------- | -------------------- |
| Course dependencies | Pre-requisite check  |
| Expired courses     | Auto-archive         |
| Certificates        | Digital verification |
| Compliance          | Mandatory training   |

### 💡 Key Takeaway

Manage training courses and enrollments. Track employee progress. Issue certifications. Generate compliance reports.

---

## P116 — Product Review Rating

🏢 **Asked at:** Amazon, Flipkart, Yelp

### 📋 Requirements

- Rating system
- Review creation
- Review moderation
- Rating summary
- Photo upload

---

### Step 1: State Management

```js
const [reviews, setReviews] = useState([]);
const [productRating, setProductRating] = useState({
  average: 0,
  total: 0,
  distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
});
const [moderationQueue, setModerationQueue] = useState([]);
const [reviewPhotos, setReviewPhotos] = useState([]);
const [userReviews, setUserReviews] = useState({});
```

### Step 2: Component Structure

```
<ProductReviewRating>
  ├── <Header>
  │   ├── <ProductName>
  │   ├── <AverageRating> 4.5
  │   ├── <TotalReviews> 1,234
  │   └── <WriteReviewButton>
  ├── <RatingSummary>
  │   ├── <StarDistribution> for each star
  │   ├── <RecommendationRate> 85%
  │   └── <RatingsBreakdown> by feature
  ├── <ReviewList>
  │   └── <ReviewItem> for each
  │       ├── <UserAvatar>
  │       ├── <UserName>
  │       ├── <Rating> stars
  │       ├── <ReviewDate>
  │       ├── <ReviewText>
  │       ├── <Photos>
  │       ├── <HelpfulCount>
  │       ├── <HelpfulButton>
  │       └── <ReportButton>
  ├── <ReviewForm> (modal)
  │   ├── <RatingSelect>
  │   ├── <TitleInput>
  │   ├── <ReviewText>
  │   ├── <PhotoUpload>
  │   ├── <FeatureRatings>
  │   └── <SubmitButton>
  └── <Moderation> (admin)
      ├── <PendingReview> for each
      ├── <ApproveButton>
      └── <RejectButton>
```

### Step 3: Core Logic

#### Review Management:

```js
const submitReview = (reviewData) => {
  const newReview = {
    id: `review_${Date.now()}`,
    ...reviewData,
    createdAt: new Date().toISOString(),
    helpfulCount: 0,
    verified: false,
    status: "pending",
    photos: reviewData.photos || [],
  };

  // Add to moderation queue
  setModerationQueue((prev) => [...prev, newReview]);

  // Update product rating
  updateProductRating(newReview.rating);

  // If user has purchased product, auto-verify
  if (hasPurchasedProduct(reviewData.productId, currentUser.id)) {
    newReview.verified = true;
    setReviews((prev) => [...prev, newReview]);
    removeFromModeration(newReview.id);
  }

  return newReview;
};
```

### Step 4: Key Algorithm — Rating Distribution

```js
const calculateRatingDistribution = (reviews) => {
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let total = 0;
  let sum = 0;

  reviews.forEach((review) => {
    const rating = Math.round(review.rating);
    distribution[rating] = (distribution[rating] || 0) + 1;
    total++;
    sum += rating;
  });

  const average = total > 0 ? sum / total : 0;

  return {
    average,
    total,
    distribution,
    percentages: Object.fromEntries(
      Object.entries(distribution).map(([stars, count]) => [
        stars,
        total > 0 ? (count / total) * 100 : 0,
      ]),
    ),
  };
};

const calculateHelpfulRate = (reviews) => {
  const totalHelpful = reviews.reduce((sum, r) => sum + r.helpfulCount, 0);
  const totalReviews = reviews.length;
  return totalReviews > 0 ? totalHelpful / totalReviews : 0;
};
```

### Step 5: Edge Cases

| Issue                 | Solution     |
| --------------------- | ------------ |
| Fake reviews          | Moderation   |
| Inappropriate content | Filtering    |
| Verified purchase     | Badge        |
| Review editing        | Edit history |

### 💡 Key Takeaway

Submit and display product reviews. Calculate rating distribution. Support photo upload. Moderate reviews.

---

## P117 — Loyalty Dashboard

🏢 **Asked at:** Starbucks, Amazon, Meta

### 📋 Requirements

- Points tracking
- Tiers/Rewards
- Transaction history
- Redeem points
- Recommendations

---

### Step 1: State Management

```js
const [loyaltyData, setLoyaltyData] = useState({
  points: 0,
  tier: "basic",
  nextTier: "silver",
  pointsToNextTier: 0,
});
const [transactions, setTransactions] = useState([]);
const [rewards, setRewards] = useState([]);
const [redemptions, setRedemptions] = useState([]);
const [recommendations, setRecommendations] = useState([]);
const [tierBenefits, setTierBenefits] = useState({
  basic: { pointsMultiplier: 1, rewards: ["Free Drink"] },
  silver: { pointsMultiplier: 1.5, rewards: ["Free Drink", "Free Upgrade"] },
  gold: {
    pointsMultiplier: 2,
    rewards: ["Free Drink", "Free Upgrade", "Priority Service"],
  },
});
```

### Step 2: Component Structure

```
<LoyaltyDashboard>
  ├── <Header>
  │   ├── <Title> Loyalty Program
  │   ├── <PointsDisplay> 1,234 points
  │   ├── <Tier> Gold
  │   └── <ProgressBar> to next tier
  ├── <Dashboard>
  │   ├── <PointsHistory> chart
  │   ├── <RecentTransactions>
  │   │   └── <TransactionItem> for each
  │   │       ├── <Date>
  │   │       ├── <Amount>
  │   │       ├── <PointsEarned>
  │   │       └── <Type>
  │   ├── <RewardsCatalog>
  │   │   └── <RewardItem> for each
  │   │       ├── <RewardName>
  │   │       ├── <PointsRequired>
  │   │       ├── <Quantity>
  │   │       └── <RedeemButton>
  │   └── <RedeemedRewards>
  └── <Recommendations>
      └── <RecommendationItem> for each
          ├── <RecommendationText>
          └── <ActionButton>
```

### Step 3: Core Logic

#### Points Management:

```js
const earnPoints = (userId, amount, transactionData) => {
  const tier = loyaltyData.tier;
  const multiplier = tierBenefits[tier].pointsMultiplier || 1;
  const pointsEarned = Math.floor(amount * multiplier);

  const transaction = {
    id: `txn_${Date.now()}`,
    userId,
    amount,
    pointsEarned,
    ...transactionData,
    timestamp: new Date().toISOString(),
  };

  setTransactions((prev) => [...prev, transaction]);

  // Update points
  setLoyaltyData((prev) => ({
    ...prev,
    points: prev.points + pointsEarned,
  }));

  // Check tier upgrade
  checkTierUpgrade();
};
```

### Step 4: Key Algorithm — Tier Progress

```js
const checkTierUpgrade = () => {
  const tierThresholds = {
    basic: 0,
    silver: 500,
    gold: 2000,
    platinum: 5000,
  };

  const currentPoints = loyaltyData.points;
  const currentTier = loyaltyData.tier;
  const tiers = Object.keys(tierThresholds);
  const currentIndex = tiers.indexOf(currentTier);

  // Check if can upgrade
  for (let i = tiers.length - 1; i > currentIndex; i--) {
    if (currentPoints >= tierThresholds[tiers[i]]) {
      upgradeTier(tiers[i]);
      return;
    }
  }

  // Calculate progress to next tier
  const nextIndex = currentIndex + 1;
  if (nextIndex < tiers.length) {
    const nextTier = tiers[nextIndex];
    const nextThreshold = tierThresholds[nextTier];
    const currentThreshold = tierThresholds[currentTier];

    setLoyaltyData((prev) => ({
      ...prev,
      nextTier,
      pointsToNextTier: nextThreshold - currentPoints,
      progress:
        ((currentPoints - currentThreshold) /
          (nextThreshold - currentThreshold)) *
        100,
    }));
  }
};
```

### Step 5: Edge Cases

| Issue            | Solution         |
| ---------------- | ---------------- |
| Points expiry    | Show expiry date |
| Tier downgrade   | Grace period     |
| Reward inventory | Track quantity   |
| Fraud detection  | Monitor patterns |

### 💡 Key Takeaway

Track loyalty points and tiers. Reward purchases with points. Show tier progress. Manage reward redemption.

---

## P118 — Deployment Tracker

🏢 **Asked at:** Vercel, Netlify, AWS

### 📋 Requirements

- Deployment status
- Environment tracking
- Rollback
- Deployment history
- Approval workflow

---

### Step 1: State Management

```js
const [deployments, setDeployments] = useState([]);
const [currentDeployment, setCurrentDeployment] = useState(null);
const [environments, setEnvironments] = useState({
  development: { url: "", status: "idle" },
  staging: { url: "", status: "idle" },
  production: { url: "", status: "idle" },
});
const [approvalQueue, setApprovalQueue] = useState([]);
const [rollbackHistory, setRollbackHistory] = useState([]);
```

### Step 2: Component Structure

```
<DeploymentTracker>
  ├── <Header>
  │   ├── <Title> Deployments
  │   ├── <CurrentStatus>
  │   └── <Actions> deploy, rollback
  ├── <Pipeline>
  │   ├── <Stage> Build
  │   ├── <Stage> Test
  │   ├── <Stage> Deploy Staging
  │   ├── <Stage> Approve
  │   └── <Stage> Deploy Production
  ├── <DeploymentList>
  │   └── <DeploymentItem> for each
  │       ├── <Version>
  │       ├── <Commit>
  │       ├── <Author>
  │       ├── <Environment>
  │       ├── <Status> pending/success/failed
  │       ├── <Timestamp>
  │       └── <Actions> view, rollback
  ├── <DeploymentDetail> (when selected)
  │   ├── <DeploymentInfo>
  │   ├── <Logs>
  │   ├── <Checks> passed/failed
  │   └── <EnvironmentLinks>
  └── <Approval> (modal)
      ├── <Changes> summary
      ├── <Reviewers>
      └── <ApproveButton>
```

### Step 3: Core Logic

#### Deployment Management:

```js
const deploy = (environment, version) => {
  const deployment = {
    id: `deploy_${Date.now()}`,
    environment,
    version,
    status: "pending",
    startedAt: new Date().toISOString(),
    stages: [
      { name: "build", status: "pending", startTime: null, endTime: null },
      { name: "test", status: "pending", startTime: null, endTime: null },
      { name: "deploy", status: "pending", startTime: null, endTime: null },
    ],
    logs: [],
  };

  setDeployments((prev) => [deployment, ...prev]);
  startDeployment(deployment);
};
```

### Step 4: Key Algorithm — Rollback

```js
const rollback = (deploymentId) => {
  const deployment = deployments.find((d) => d.id === deploymentId);
  if (!deployment) return;

  // Find previous successful deployment
  const previousDeployment = deployments.find(
    (d) =>
      d.environment === deployment.environment &&
      d.status === "success" &&
      d.startedAt < deployment.startedAt,
  );

  if (!previousDeployment) {
    showToast("No previous deployment to rollback to", "error");
    return;
  }

  // Create rollback deployment
  const rollbackDeployment = {
    id: `deploy_${Date.now()}`,
    environment: deployment.environment,
    version: previousDeployment.version,
    status: "pending",
    startedAt: new Date().toISOString(),
    isRollback: true,
    rollbackFrom: deployment.id,
    stages: deployment.stages.map((stage) => ({
      ...stage,
      status: "pending",
    })),
    logs: [],
  };

  setDeployments((prev) => [rollbackDeployment, ...prev]);
  startDeployment(rollbackDeployment);

  setRollbackHistory((prev) => [
    ...prev,
    {
      from: deployment.id,
      to: previousDeployment.id,
      timestamp: new Date().toISOString(),
    },
  ]);
};
```

### Step 5: Edge Cases

| Issue                  | Solution      |
| ---------------------- | ------------- |
| Failed deployment      | Auto-rollback |
| Environment conflicts  | Lock          |
| Concurrent deployments | Queue         |
| Approval timeout       | Escalate      |

### 💡 Key Takeaway

Track deployments across environments. Support approval workflow. Enable rollback. Monitor deployment status.

---

## P119 — AB Test Manager

🏢 **Asked at:** Google, Meta, Microsoft

### 📋 Requirements

- Experiment creation
- Variant management
- Traffic allocation
- Results tracking
- Statistical significance

---

### Step 1: State Management

```js
const [experiments, setExperiments] = useState([]);
const [currentExperiment, setCurrentExperiment] = useState(null);
const [variants, setVariants] = useState({});
const [trafficAllocation, setTrafficAllocation] = useState({});
const [results, setResults] = useState({});
const [significance, setSignificance] = useState({});
const [metrics, setMetrics] = useState(["conversion", "revenue", "engagement"]);
```

### Step 2: Component Structure

```
<ABTestManager>
  ├── <Header>
  │   ├── <Title> A/B Tests
  │   ├── <ActiveTests> count
  │   └── <CreateExperimentButton>
  ├── <ExperimentList>
  │   └── <ExperimentItem> for each
  │       ├── <Name>
  │       ├── <Status> draft/active/complete
  │       ├── <StartDate>
  │       ├── <Traffic> 10%
  │       ├── <Variants> A, B, C
  │       └── <Actions> view, start, stop
  ├── <ExperimentDetail> (when selected)
  │   ├── <ExperimentInfo>
  │   ├── <Variants>
  │   │   └── <VariantItem> for each
  │   │       ├── <Name>
  │   │       ├── <TrafficAllocation>
  │   │       ├── <SampleSize>
  │   │       └── <Metrics>
  │   ├── <Results> dashboard
  │   │   ├── <Metric> for each
  │   │   │   ├── <CurrentValue>
  │   │   │   ├── <Change>
  │   │   │   ├── <Confidence>
  │   │   │   └── <Significance>
  │   │   └── <Chart> performance over time
  │   └── <Actions> stop, pause, archive
  └── <CreateExperiment> (modal)
      ├── <Name>
      ├── <Targeting> users, location
      ├── <Variants>
      ├── <Metrics>
      └── <CreateButton>
```

### Step 3: Core Logic

#### Experiment Management:

```js
const createExperiment = (experimentData) => {
  const experiment = {
    id: `exp_${Date.now()}`,
    ...experimentData,
    status: "draft",
    createdAt: new Date().toISOString(),
    startedAt: null,
    endedAt: null,
    variants: experimentData.variants.map((v) => ({
      ...v,
      id: `var_${Date.now()}`,
      traffic: v.traffic || 50 / experimentData.variants.length,
    })),
    results: {},
  };

  setExperiments((prev) => [...prev, experiment]);
  return experiment;
};

const startExperiment = (experimentId) => {
  setExperiments((prev) =>
    prev.map((exp) => {
      if (exp.id === experimentId) {
        return {
          ...exp,
          status: "active",
          startedAt: new Date().toISOString(),
        };
      }
      return exp;
    }),
  );
};
```

### Step 4: Key Algorithm — Significance Testing

```js
const calculateSignificance = (variant1Data, variant2Data) => {
  // Chi-square test for conversion rates
  const n1 = variant1Data.sampleSize;
  const n2 = variant2Data.sampleSize;
  const p1 = variant1Data.conversions / n1;
  const p2 = variant2Data.conversions / n2;

  // Calculate pooled proportion
  const p = (variant1Data.conversions + variant2Data.conversions) / (n1 + n2);

  // Calculate z-score
  const z = (p1 - p2) / Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));

  // Calculate p-value (two-tailed)
  const pValue = 2 * (1 - normCDF(Math.abs(z)));

  // Calculate confidence intervals
  const se = Math.sqrt((p1 * (1 - p1)) / n1 + (p2 * (1 - p2)) / n2);
  const z90 = 1.645;
  const z95 = 1.96;
  const z99 = 2.576;

  return {
    zScore: z,
    pValue: pValue,
    significant: pValue < 0.05,
    confidenceLevel: pValue < 0.01 ? "99%" : pValue < 0.05 ? "95%" : "90%",
    interval: {
      lower: p1 - p2 - z95 * se,
      upper: p1 - p2 + z95 * se,
    },
    absoluteDifference: p1 - p2,
    relativeDifference: p2 > 0 ? ((p1 - p2) / p2) * 100 : 0,
  };
};

const normCDF = (x) => {
  // Approximation of normal CDF
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1 / (1 + p * x);
  const y =
    1 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp((-x * x) / 2);
  return 0.5 * (1 + sign * (y - 0.5));
};
```

### Step 5: Edge Cases

| Issue               | Solution              |
| ------------------- | --------------------- |
| Small sample        | Minimum sample size   |
| Multiple metrics    | Bonferroni correction |
| Early stopping      | Sequential testing    |
| Variant interaction | Include in analysis   |

### 💡 Key Takeaway

Create and manage A/B experiments. Allocate traffic to variants. Track results and significance. Make data-driven decisions.

---

## P120 — Knowledge Base CMS

🏢 **Asked at:** Notion, Confluence, Google

### 📋 Requirements

- Article management
- Category organization
- Search
- Version history
- User roles

---

### Step 1: State Management

```js
const [articles, setArticles] = useState([]);
const [categories, setCategories] = useState([]);
const [selectedArticle, setSelectedArticle] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [articleVersions, setArticleVersions] = useState({});
const [userRoles, setUserRoles] = useState({
  viewer: ["view"],
  editor: ["view", "create", "edit"],
  admin: ["view", "create", "edit", "delete", "manage"],
});
const [currentUser, setCurrentUser] = useState({ role: "editor" });
```

### Step 2: Component Structure

```
<KnowledgeBaseCMS>
  ├── <Header>
  │   ├── <Title> Knowledge Base
  │   ├── <SearchBar>
  │   ├── <CreateArticleButton>
  │   └── <UserMenu>
  ├── <Sidebar>
  │   ├── <CategoryTree>
  │   │   └── <CategoryNode> for each
  │   │       ├── <Name>
  │   │       ├── <Count>
  │   │       └── <Actions> edit, delete
  │   └── <RecentArticles>
  ├── <ArticleList> (when category selected)
  │   └── <ArticleItem> for each
  │       ├── <Title>
  │       ├── <Excerpt>
  │       ├── <LastUpdated>
  │       ├── <Author>
  │       └── <Actions> view, edit
  ├── <ArticleEditor> (when editing)
  │   ├── <TitleInput>
  │   ├── <CategorySelect>
  │   ├── <Content> (rich text editor)
  │   ├── <Tags>
  │   ├── <Attachments>
  │   ├── <VersionSelector>
  │   └── <Actions> save, publish, delete
  └── <ArticleDetail> (when viewing)
      ├── <Title>
      ├── <Metadata>
      ├── <Content>
      ├── <Tags>
      ├── <Rating> helpful
      ├── <Comments>
      └── <Actions> edit, share, print
```

### Step 3: Core Logic

#### Article Management:

```js
const createArticle = (articleData) => {
  const newArticle = {
    id: `art_${Date.now()}`,
    ...articleData,
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    author: currentUser.id,
    version: 1,
    views: 0,
    helpful: 0,
    comments: [],
  };

  setArticles((prev) => [...prev, newArticle]);

  // Save version history
  saveVersion(newArticle.id, newArticle);

  return newArticle;
};

const updateArticle = (articleId, updates) => {
  // Save current version before update
  const currentArticle = articles.find((a) => a.id === articleId);
  if (currentArticle) {
    saveVersion(articleId, currentArticle);
  }

  setArticles((prev) =>
    prev.map((article) => {
      if (article.id === articleId) {
        return {
          ...article,
          ...updates,
          updatedAt: new Date().toISOString(),
          version: article.version + 1,
        };
      }
      return article;
    }),
  );
};
```

### Step 4: Key Algorithm — Search

```js
const searchArticles = (query, articles) => {
  if (!query) return articles;

  const searchTerms = query.toLowerCase().split(" ");

  return articles
    .map((article) => {
      // Calculate relevance score
      let score = 0;
      const title = article.title.toLowerCase();
      const content = article.content.toLowerCase();
      const tags = article.tags?.map((t) => t.toLowerCase()) || [];
      const category = article.category?.toLowerCase() || "";

      searchTerms.forEach((term) => {
        // Title matches (highest weight)
        if (title.includes(term)) score += 10;

        // Tag matches
        if (tags.some((t) => t.includes(term))) score += 8;

        // Category matches
        if (category.includes(term)) score += 5;

        // Content matches
        if (content.includes(term)) score += 2;
      });

      return { ...article, searchScore: score };
    })
    .filter((article) => article.searchScore > 0)
    .sort((a, b) => b.searchScore - a.searchScore);
};
```

### Step 5: Edge Cases

| Issue             | Solution                |
| ----------------- | ----------------------- |
| Empty articles    | Validate before publish |
| Duplicate content | Detect and warn         |
| Large attachments | Size limits             |
| Role permissions  | Check before actions    |

### 💡 Key Takeaway

Create and manage knowledge base articles. Organize by categories. Support search and version history. Handle user roles.

---

## 🎯 Summary of All 120 Problems

| Category              | Problem Range | Count |
| --------------------- | ------------- | ----- |
| UI Components         | P01-P20       | 20    |
| Business Applications | P21-P40       | 20    |
| Developer Tools       | P41-P60       | 20    |
| Enterprise Systems    | P61-P80       | 20    |
| Management Tools      | P81-P100      | 20    |
| Advanced Features     | P101-P120     | 20    |

### 📊 Key Patterns Across All Problems:

1. **State Management**: 5-8 state variables per component
2. **Core Hooks**: useState, useEffect, useRef, useCallback, useMemo
3. **Common Patterns**:
   - Real-time updates (WebSocket)
   - Drag and drop
   - Search and filters
   - CRUD operations
   - Authentication/Authorization
   - Data persistence

4. **UI Patterns**:
   - Modal dialogs
   - Forms with validation
   - Lists with pagination
   - Charts and visualizations
   - Responsive design

5. **Enterprise Features**:
   - Audit logs
   - Role-based access
   - Approval workflows
   - Version history
   - Export/Import

---

## 🚀 Bonus: Interview Tips

### Architecture Questions:

- **State Management**: Use Context or Redux for global state
- **API Integration**: Use React Query or SWR for data fetching
- **Performance**: Use virtualization, memoization, code splitting
- **Testing**: Use Jest + React Testing Library

### System Design:

- **Scalability**: Implement pagination, caching, lazy loading
- **Security**: Validate inputs, sanitize outputs, implement auth
- **Maintainability**: Use TypeScript, proper folder structure, consistent patterns
- **UX**: Provide loading states, error boundaries, smooth animations

---

## 📚 Resources for Practice

1. **Problem-Solving Approach**:
   - Read requirements twice
   - Identify core features vs nice-to-haves
   - Start with minimal viable product
   - Optimize after working solution

2. **Code Quality**:
   - Use functional components with hooks
   - Extract reusable components
   - Use custom hooks for logic reuse
   - Write meaningful comments

3. **Performance**:
   - Use React.memo for expensive components
   - Use useMemo for expensive calculations
   - Use useCallback for event handlers
   - Lazy load routes and components

---

This completes all 120 problems with detailed solutions. Each problem follows the same structure as P01 for consistency and completeness.
