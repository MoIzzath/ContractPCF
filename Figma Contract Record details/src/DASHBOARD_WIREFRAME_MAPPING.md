# Dashboard Wireframe - UI Element Mapping

## Overview
This document maps the Dashboard page wireframe to actual visual UI components, clearly identifying each structural element and its purpose.

## Access
Navigate to **Dashboard Wireframe** in the sidebar to view the annotated wireframe version of the dashboard.

---

## Page Structure & UI Elements

### 1. **Header with Search + Action Buttons**
**Location**: Top of page  
**UI Components**:
- Page Title: "Business Cases"
- Description Text: "Manage and track your portfolio of business cases"
- Search Input (AI-powered): Accepts text input, keyboard shortcuts (⌘K or /)
- "Add New" Button: Primary action to create new business case
- Filters Toggle Button: Shows/hides filter sidebar with active filter count badge

**Functionality**:
- Search triggers AI-powered command palette
- Real-time filtering as user types
- Smart search suggestions and filters

**Visual Treatment**: 
- Standard page header layout
- Search bar with icon
- Action buttons aligned right

---

### 2. **Metric Cards with Trend Indicators**
**Location**: Below header  
**UI Components**:
- 3x2 grid layout (3 columns, 2 rows = 6 cards total)
- Each card contains:
  - Metric label (small text at top)
  - Large value display (prominent number/currency)
  - Trend indicator with arrow (↑ up or ↓ down)
  - Percentage change (positive green, negative red, neutral gray)

**Cards Displayed**:
1. **Total Cases** - Count of all business cases (↑ 12%)
2. **Investment 2025** - Year 1 investment total (↑ 3%)
3. **Investment 2026** - Year 2 investment total (↑ 5%)
4. **Investment 2027** - Year 3 investment total (↑ 8%)
5. **Average ROI** - Average ROI across all cases (→ 0%)
6. **Total Benefits** - Total planned benefits (↑ 2%)

**Functionality**:
- Real-time calculation from business case data
- Trend percentages show comparison to previous period
- Color-coded arrows: Green ↑ (positive), Red ↓ (negative), Gray → (neutral)
- Hover effect for better interactivity
- Click to filter/drill down (future enhancement)

**Visual Treatment**:
- Clean white cards with subtle borders
- Large typography for primary values (text-3xl)
- Small typography for labels and trends (text-sm)
- Arrow icons from lucide-react (ArrowUp, ArrowDown)
- Responsive grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- Hover shadow effect for depth

---

### 3. **Quick Filter Buttons (Triage Strip)**
**Location**: Below KPI cards  
**UI Components**:
- Horizontal scrollable strip of filter buttons
- Each button shows:
  - Filter label
  - Count badge
  - Active state indicator

**Filter Types**:
- Needs Attention
- High Priority
- Regulatory
- Pending Review
- Overdue
- At Risk

**Functionality**:
- Single-click filtering
- Toggle on/off
- Combines with other filters
- Badge shows matching count

**Visual Treatment**:
- Pill-shaped buttons
- Scrollable horizontal container
- Active state highlighting

---

### 4. **Filter Sidebar (Collapsible)**
**Location**: Left side of main content area  
**UI Components**:
- Collapsible panel (toggle via header button)
- Multiple filter sections:
  - Module/Org Scope
  - Type
  - Status
  - Stage
  - Category
  - Risk Rating
  - Confidence Level
  - Priority
  - Regulatory
  - Portfolio
  - Program
  - Sponsor
  - Lead
  - Release
  - Owner

**Functionality**:
- Multi-select checkboxes
- Search within filter options
- "Clear All" button per section
- Shows count of selected filters
- Filters apply immediately (real-time)
- Persists state when collapsed/expanded

**Visual Treatment**:
- Accordion-style sections
- Checkbox groups
- Scrollable content
- Fixed width (256px)

---

### 5. **Results Counter**
**Location**: Above data table  
**UI Components**:
- Text display showing: "Showing X of Y business cases"
- Only visible when filters are active

**Functionality**:
- Updates in real-time as filters change
- Shows filtered count vs total count

**Visual Treatment**:
- Small text with border
- Gray background
- Clear, readable typography

---

### 6. **Sortable/Filterable/Editable Table (Excel-like Grid)**
**Location**: Main content area  
**UI Components**:
- Column headers with sort indicators (▲▼)
- Inline editable cells with pencil icon (🖊️) on hover
- Pill-shaped status badges (Planning, Executing, etc.)
- Export to CSV button
- Totals footer

**Columns**:
- BC-ID (read-only, blue monospace)
- Title (read-only, click for detail view)
- Stage (editable dropdown with badge)
- Owner (editable text)
- Portfolio (editable text)
- Investment (calculated, read-only)
- Capital (editable number)
- Operating (editable number)
- NPV (editable number)
- ROI % (editable number)
- Payback (editable number)
- Benefit Plan (editable number)
- Benefit Actual (editable number)
- Confidence (editable dropdown with badge)
- Type (editable dropdown)

**Functionality**:
- **Sortable**: Click column headers to sort asc/desc, click third time to clear
- **Filterable**: Search across ID, Title, Owner fields
- **Editable**: Click cells to edit inline (pencil icon appears on hover)
  - Text inputs for names/text fields
  - Number inputs for financial fields
  - Dropdown selects for status/category fields
- **Row Click**: Opens full business case detail view
- **Cell Edit**: Click specific cell to edit (stops propagation)
- **Keyboard Navigation**: Enter to save, Escape to cancel, Tab to move (planned)
- **Export**: Download visible data as CSV

**Visual Treatment**:
- Clean minimal borders (no zebra striping)
- Subtle hover state (`bg-slate-50`)
- Pencil icon appears on hover for editable cells
- Status badges are pill-shaped with color coding
- Blue focus ring for accessibility
- Sticky header on scroll
- Horizontal scroll for many columns

---

## Data Flow

```
Business Case Data
    ↓
Filter Logic (Sidebar + Triage + Search)
    ↓
Filtered Dataset
    ↓
Sort Logic (Column Headers)
    ↓
Sorted Dataset
    ↓
Excel-like Grid Display
```

---

## Interaction Patterns

### Search
1. User clicks search input or presses ⌘K/
2. AI command palette opens
3. User types query
4. Smart suggestions appear
5. User selects suggestion or presses Enter
6. Filters apply, table updates

### Filtering
1. User opens filter sidebar
2. User selects filter criteria (checkboxes)
3. Filters apply immediately
4. Results counter updates
5. Table refreshes with filtered data
6. Active filter count badge shows in header

### Sorting
1. User clicks column header
2. Sort indicator appears (↑ or ↓)
3. Table re-sorts by that column
4. Click again to reverse sort
5. Click third time to clear sort

### Editing
1. User clicks editable cell
2. Cell switches to edit mode (input field)
3. User types new value
4. Press Enter or click away to save
5. Data updates, audit log created

---

## Responsive Behavior

### Desktop (>1024px)
- Full layout with sidebar
- 4-column KPI grid
- All columns visible in table

### Tablet (768px - 1024px)
- Filter sidebar auto-collapses
- 2-column KPI grid
- Fewer columns visible, horizontal scroll enabled

### Mobile (<768px)
- Sidebar completely hidden (mobile menu)
- Stacked KPI cards
- Card-based view instead of table (future enhancement)

---

## Element Type Reference

| Wireframe Element | UI Component Type | Interactive? |
|------------------|-------------------|--------------|
| Header with Search + Action Buttons | Composite (text + input + buttons) | Yes |
| Metric Cards with Trend Indicators | Card grid layout (3x2) with icons | Partial (hover) |
| Quick Filter Buttons | Button group (horizontal scroll) | Yes |
| Filter Sidebar | Collapsible panel with checkbox groups | Yes |
| Results Counter | Text display | No |
| Sortable/Filterable/Editable Table | Data grid component | Yes |

---

## Related Files

- **Component**: `/components/DashboardPageWireframe.tsx`
- **Production Component**: `/components/DashboardPage.tsx`
- **Dependencies**:
  - `/components/ModernPageHeader.tsx`
  - `/components/ModernKPICards.tsx`
  - `/components/TriageStrip.tsx`
  - `/components/FilterSidebar.tsx`
  - `/components/ExcelLikeGrid.tsx`
  - `/components/SmartSearchCommand.tsx`

---

## Notes

- This wireframe version adds visual labels to clearly identify each UI element type
- Yellow badge in top-right indicates wireframe mode
- Black borders highlight structural boundaries
- Legend at bottom explains each element
- All functionality remains intact - this is a visual mapping layer only
- Use this as a reference when implementing similar layouts in other pages

---

## Future Enhancements

1. Mobile card view for business cases
2. Drag-and-drop column reordering
3. Save custom views/layouts
4. Advanced filter builder
5. Bulk import/export
6. Real-time collaboration indicators
