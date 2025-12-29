# Wireframe to Implementation Guide

## Dashboard Page - Complete Mapping

This guide shows how each wireframe element maps to actual UI components and implementation details.

---

## Complete Page Structure

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER WITH SEARCH + ACTION BUTTONS                            │
│ • Title, description, AI search, Add button, Filter toggle     │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│ METRIC CARDS WITH TREND INDICATORS (3×2 Grid)                  │
│ ┌───────────┐  ┌───────────┐  ┌───────────┐                   │
│ │ Total     │  │ Invest    │  │ Invest    │                   │
│ │ Cases     │  │ 2025      │  │ 2026      │                   │
│ │ 42  ↑12%  │  │ $2.5M ↑3% │  │ $3.2M ↑5% │                   │
│ └───────────┘  └───────────┘  └───────────┘                   │
│ ┌───────────┐  ┌───────────┐  ┌───────────┐                   │
│ │ Invest    │  │ Avg ROI   │  │ Total     │                   │
│ │ 2027      │  │           │  │ Benefits  │                   │
│ │ $1.8M ↑8% │  │ 145% →0%  │  │ $8.5M ↑2% │                   │
│ └───────────┘  └───────────┘  └───────────┘                   │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│ QUICK FILTER BUTTONS (Triage Strip)                            │
│ [Needs Attention 3] [High Priority 5] [Regulatory 2] ...       │
└─────────────────────────────────────────────────────────────────┘
┌──────────────┬──────────────────────────────────────────────────┐
│ FILTER       │ SORTABLE/FILTERABLE/EDITABLE TABLE               │
│ SIDEBAR      │ ┌──────────────────────────────────────────────┐ │
│              │ │ Showing X of Y business cases                │ │
│ □ Module     │ └──────────────────────────────────────────────┘ │
│   □ UniSC    │ ┌──────────────────────────────────────────────┐ │
│   □ Campus   │ │ ID  ▼ | Title | Status | Type | Owner | ... │ │
│              │ ├──────────────────────────────────────────────┤ │
│ □ Type       │ │ BC-001 | Digital ... | Draft | Platform | ..│ │
│   □ Platform │ │ BC-002 | Cloud ...   | Review| Infrastr | ..│ │
│   □ App      │ │ BC-003 | Security ...| Approved | App | ... │ │
│              │ └──────────────────────────────────────────────┘ │
│ [Clear All]  │                                                  │
└──────────────┴──────────────────────────────────────────────────┘
```

---

## Element-by-Element Breakdown

### 1. Header with Search + Action Buttons

**Wireframe Label**: "Header with Search + Action Buttons"

**Implementation**: `ModernPageHeader.tsx`

**Contains**:
- Title (h1): "Business Cases"
- Description (p): "Manage and track your portfolio..."
- Search input: AI-powered with ⌘K shortcut
- "Add New" button: Primary CTA
- Filter toggle: Shows/hides sidebar + badge count

**Code Location**: Line 239-248 in `DashboardPage.tsx`

---

### 2. Metric Cards with Trend Indicators

**Wireframe Label**: "Metric Cards with Trend Indicators (3×2 Grid)"

**Implementation**: `ModernKPICards.tsx`

**Visual Pattern**:
```
┌─────────────────────┐
│ Metric Label        │  ← Small text (text-sm)
│                     │
│ 4.2M         ↑ 12% │  ← Large value + trend
└─────────────────────┘
```

**Each Card Contains**:
- Label (text-sm, text-slate-600)
- Value (text-3xl, text-slate-900)
- Arrow icon (ArrowUp/ArrowDown, h-4 w-4)
- Percentage (text-sm, color-coded)

**Grid**: `grid grid-cols-3 gap-4`

**Cards**:
1. Total Cases (count)
2. Investment 2025 ($XM)
3. Investment 2026 ($XM)
4. Investment 2027 ($XM)
5. Average ROI (X%)
6. Total Benefits ($XM)

**Code Location**: Line 250-253 in `DashboardPage.tsx`

---

### 3. Quick Filter Buttons (Triage Strip)

**Wireframe Label**: "Quick Filter Buttons (Triage Strip)"

**Implementation**: `TriageStrip.tsx`

**Visual Pattern**:
```
[Needs Attention 3] [High Priority 5] [Regulatory 2] [...]
     ↑ Active          ↑ Inactive           ↑ Inactive
```

**Contains**:
- Horizontal scrollable container
- Pill-shaped buttons
- Badge with count
- Active/inactive states

**Code Location**: Line 255-260 in `DashboardPage.tsx`

---

### 4. Filter Sidebar (Collapsible)

**Wireframe Label**: "Filter Sidebar (Collapsible)"

**Implementation**: `FilterSidebar.tsx`

**Visual Pattern**:
```
┌──────────────┐
│ □ Module     │  ← Accordion section
│   □ UniSC    │  ← Checkbox
│   □ Campus   │  ← Checkbox
│              │
│ □ Type       │  ← Accordion section
│   □ Platform │
│              │
│ [Clear All]  │  ← Action button
└──────────────┘
```

**Features**:
- Collapsible sections (accordion)
- Multi-select checkboxes
- Search within sections
- Clear all per section
- Fixed width: 256px

**Code Location**: Line 264-276 in `DashboardPage.tsx`

---

### 5. Results Counter

**Wireframe Label**: "Results Counter"

**Implementation**: Inline div in `DashboardPage.tsx`

**Visual Pattern**:
```
┌────────────────────────────────────┐
│ Showing 5 of 42 business cases    │
└────────────────────────────────────┘
```

**Contains**:
- Text display only
- Shows filtered count / total count
- Only visible when filters active

**Code Location**: Line 280-284 in `DashboardPage.tsx`

---

### 6. Sortable/Filterable/Editable Table

**Wireframe Label**: "Sortable/Filterable/Editable Table (Excel-like Grid)"

**Implementation**: `ExcelLikeGrid.tsx`

**Visual Pattern**:
```
┌───────────────────────────────────────────────┐
│ ID ▼ | Title | Status | Type | Owner | ...   │ ← Headers (sortable)
├───────────────────────────────────────────────┤
│ BC-001 | Digital... | Draft | Platform | ... │ ← Row (editable)
│ BC-002 | Cloud...   | Review| Infrastr | ... │
└───────────────────────────────────────────────┘
```

**Features**:
- **Sortable**: Click headers (▲▼ indicators)
- **Filterable**: Search across columns
- **Editable**: Click cells to edit inline
- **Row actions**: 3-dot menu (Quick View, Edit, Delete, History)
- **Column controls**: Show/Hide, Reorder, Resize
- **Bulk actions**: Select multiple rows
- **Keyboard nav**: Arrow keys, Enter, Escape

**Code Location**: Line 286-294 in `DashboardPage.tsx`

---

## Component Tree

```
DashboardPage
├── SmartSearchCommand (AI search modal)
├── ModernPageHeader
│   ├── Title
│   ├── Description
│   ├── Search Input
│   ├── Add Button
│   └── Filter Toggle
├── ModernKPICards
│   ├── Card × 6
│   │   ├── Label
│   │   ├── Value
│   │   └── Trend (Arrow + %)
├── TriageStrip
│   └── Button × N (with badges)
└── Main Content (flex container)
    ├── FilterSidebar (collapsible)
    │   ├── Section × N
    │   │   └── Checkbox × N
    │   └── Clear Button
    └── Content Area
        ├── Results Counter
        └── ExcelLikeGrid
            ├── Header Row
            ├── Data Rows
            └── Actions
```

---

## Data Flow

```
businessCases (props)
    ↓
Filter Logic
    ├── Filter Sidebar selections
    ├── Triage Strip clicks
    └── Search term
    ↓
filteredBusinessCases
    ↓
Sort Logic
    └── Column header clicks
    ↓
displayedBusinessCases
    ↓
ExcelLikeGrid (render)
```

---

## State Management

```typescript
// Filter state
const [filters, setFilters] = useState<FilterState>({
  modules: [],
  types: [],
  statuses: [],
  // ... more filters
});

// UI state
const [activeTriageFilter, setActiveTriageFilter] = useState<string | null>(null);
const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
const [searchTerm, setSearchTerm] = useState('');
const [isSmartSearchOpen, setIsSmartSearchOpen] = useState(false);
```

---

## Styling System

### Colors
- Primary: `#742774` (purple - AlignX brand)
- Success/Positive: `text-green-600` (#059669)
- Danger/Negative: `text-red-600` (#DC2626)
- Neutral: `text-slate-600` (#64748B)
- Background: `bg-slate-50` (#F8FAFC)

### Typography
- Page title: default (globals.css h1)
- Card labels: `text-sm` (14px)
- Card values: `text-3xl` (30px)
- Body text: `text-sm` (14px)

### Spacing
- Page padding: `px-8 py-6`
- Card gap: `gap-4` (16px)
- Section gap: `space-y-4`

### Borders
- Card: `border border-slate-200`
- Section: `border-b border-slate-200`

---

## Keyboard Shortcuts

| Key           | Action                    |
|---------------|---------------------------|
| ⌘K / Ctrl+K   | Open smart search         |
| /             | Open smart search         |
| Esc           | Close modals/panels       |
| Arrow keys    | Navigate table cells      |
| Enter         | Edit selected cell        |
| Tab           | Next field                |

---

## Responsive Breakpoints

| Size      | Width      | Behavior                                  |
|-----------|------------|-------------------------------------------|
| Desktop   | ≥1024px    | Full layout, 3-col cards, sidebar visible |
| Tablet    | 768-1024px | 2-col cards, sidebar auto-collapse        |
| Mobile    | <768px     | 1-col cards, sidebar hidden, mobile menu  |

---

## File References

### Components
- `/components/DashboardPage.tsx` - Main container
- `/components/DashboardPageWireframe.tsx` - Annotated version
- `/components/ModernPageHeader.tsx` - Header section
- `/components/ModernKPICards.tsx` - **NEW: Metric cards with trends**
- `/components/TriageStrip.tsx` - Quick filter buttons
- `/components/FilterSidebar.tsx` - Collapsible filters
- `/components/ExcelLikeGrid.tsx` - Data table
- `/components/SmartSearchCommand.tsx` - AI search

### Documentation
- `/DASHBOARD_WIREFRAME_MAPPING.md` - Detailed element guide
- `/KPI_CARDS_DESIGN.md` - **NEW: Metric cards design system**
- `/TABLE_ELEMENTS_MAPPING.md` - Table patterns reference

---

## Implementation Checklist

When building similar pages, use this checklist:

- [ ] Header with search + actions
- [ ] Metric cards (3×2 grid with trends)
- [ ] Quick filter strip
- [ ] Collapsible sidebar
- [ ] Results counter
- [ ] Sortable/filterable table
- [ ] Keyboard shortcuts
- [ ] Responsive behavior
- [ ] Loading states
- [ ] Empty states
- [ ] Error handling

---

## Testing Scenarios

1. **Search**: Type in search, verify AI suggestions appear
2. **Filter**: Select filters, verify count updates, table refreshes
3. **Sort**: Click headers, verify sort direction changes
4. **Edit**: Click cell, edit value, press Enter, verify save
5. **Responsive**: Resize window, verify layout adapts
6. **Keyboard**: Use shortcuts, verify navigation works

---

## Notes

- All UI elements maintain full functionality in wireframe mode
- Black borders in wireframe are for visual reference only
- Production mode removes wireframe annotations
- Metric card trend percentages are currently mock data
- Real trend calculation requires historical data comparison

---

Last Updated: November 5, 2025
