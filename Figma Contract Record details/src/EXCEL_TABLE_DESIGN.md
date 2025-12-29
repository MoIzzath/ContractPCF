# Excel-Like Table Design - Clean Wireframe Style

## Overview
The ExcelLikeGrid component displays business case data in a clean, minimal table format with sortable columns, inline editing, and status badges - matching the wireframe specification.

---

## Visual Design Pattern

### Before → After Comparison

**Before**:
- Purple hover effects (Power Apps style)
- Zebra striping with alternating colors
- Box shadow on hover
- No edit indicators
- Colorful gradient styling

**After**:
- Clean hover effect (subtle gray)
- Minimal borders
- **Pencil icon on hover** for editable cells
- **Pill-shaped status badges**
- Professional minimal styling

---

## Table Anatomy

```
┌────────────────────────────────────────────────────────────┐
│ TOOLBAR                                                     │
│ [42 business cases]                        [Export CSV]    │
├────────────────────────────────────────────────────────────┤
│ HEADER ROW (Sortable)                                      │
│ BC-ID ▼ | Title | Stage | Owner | Investment | ...        │
├────────────────────────────────────────────────────────────┤
│ DATA ROW (Editable)                                        │
│ BC-001 | Digital Transform | [Planning] 🖊️ | John | $2.5M │
│ BC-002 | Cloud Migration   | [Executing] 🖊️ | Mary | $1.2M │
├────────────────────────────────────────────────────────────┤
│ FOOTER (Totals)                                            │
│ Capital: $5M | Operating: $2M | Total: $7M | NPV: $10M    │
└────────────────────────────────────────────────────────────┘
```

---

## Key Features

### 1. **Editable Cells with Pencil Icon**

**Visual Indicator**:
- Hover over editable cell → pencil icon (🖊️) appears on right side
- Click cell → enters edit mode with blue border
- Non-editable cells (ID, Title) → no pencil icon

**Editable Columns**:
- ✅ Stage (dropdown)
- ✅ Owner (text input)
- ✅ Portfolio (text input)
- ✅ Capital (number input)
- ✅ Operating (number input)
- ✅ NPV (number input)
- ✅ ROI % (number input)
- ✅ Payback (number input)
- ✅ Benefit Plan (number input)
- ✅ Benefit Actual (number input)
- ✅ Confidence Level (dropdown)
- ✅ Type (dropdown)

**Non-Editable Columns**:
- ❌ BC-ID (read-only identifier)
- ❌ Title (read-only, edit in detail view)
- ❌ Investment (calculated: Capital + Operating)

**Implementation**:
```tsx
// Show pencil icon on hover for editable cells
{editable && isHovered && (
  <Pencil className="h-3 w-3 text-slate-400 opacity-0 group-hover:opacity-100" />
)}
```

---

### 2. **Status Badges (Pill-Shaped)**

**Applied to**:
- Stage column (Initiating, Planning, Executing, etc.)
- Confidence Level (Low, Medium, High)
- Risk Rating (Low, Medium, High, Critical)

**Visual Style**:
```
┌─────────────┐
│  Planning   │  ← Pill shape with border
└─────────────┘
```

**Color Coding**:
- **Blue**: Initiating
- **Purple**: Planning
- **Green**: Executing, Low risk
- **Amber**: Monitoring, Medium confidence/risk
- **Orange**: High risk
- **Red**: Critical risk
- **Gray**: Closing

**Implementation**:
```tsx
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs border bg-purple-100 text-purple-700 border-purple-200">
  Planning
</span>
```

---

### 3. **Sortable Columns**

**Behavior**:
- Click header once → sort ascending (▲)
- Click header twice → sort descending (▼)
- Click header third time → clear sort

**Visual Indicator**:
- Arrow icon appears in header (ChevronUp/ChevronDown)
- Only one column sorted at a time

**Supported Types**:
- Text sorting (alphabetical)
- Number sorting (numerical)
- Currency sorting (by amount)

---

### 4. **Inline Editing**

**Edit Modes**:

1. **Text Input** (Owner, Portfolio, Lead)
   - Click cell → text input with blue border
   - Type to edit
   - Enter/Tab to save, Escape to cancel

2. **Number Input** (Financial fields)
   - Click cell → number input with blue border
   - Numeric keyboard on mobile
   - Auto-format on save (currency or percentage)

3. **Dropdown Select** (Stage, Type, Confidence)
   - Click cell → dropdown with predefined options
   - Select to save automatically

**Visual Treatment**:
- Edit mode: Blue border (`border-blue-400`)
- Focus ring: `focus:ring-2 focus:ring-blue-500`
- White background contrasts with cell

---

### 5. **Row Interactions**

**Hover State**:
- Background: `hover:bg-slate-50` (subtle gray)
- No box shadow (clean design)
- Smooth transition

**Click Behavior**:
- Click row → Opens full business case detail view
- Click specific cell → Enters edit mode (if editable)
- Click propagation stopped for cell edits

**No Zebra Striping**:
- All rows white background
- Hover provides distinction
- Cleaner, more modern look

---

## Layout & Spacing

### Column Widths
| Column | Width | Justification |
|--------|-------|---------------|
| BC-ID | 200px | Enough for ID format (BC-XXX-YYYY) |
| Title | 300px | Accommodate long project names |
| Stage | 140px | Fit pill badge with padding |
| Owner | 180px | Person names |
| Portfolio | 160px | Portfolio names |
| Investment | 140px | Currency with $XXM format |
| Capital | 120px | Shorter currency values |
| Operating | 120px | Shorter currency values |
| NPV | 120px | Financial metric |
| ROI % | 100px | Percentage value |
| Payback | 100px | Months value |
| Benefit Plan | 140px | Currency value |
| Benefit Actual | 140px | Currency value |
| Confidence | 110px | Pill badge |
| Type | 120px | Category text |

### Cell Padding
- Horizontal: `px-3` (12px)
- Vertical: `py-2` (8px)
- Consistent across all cells

### Border Style
- Cell borders: `border-r border-slate-200` (1px solid)
- Header bottom: `border-b-2 border-slate-300` (2px solid)
- Row borders: `border-b border-slate-200` (1px solid)
- Footer top: `border-t-2 border-slate-300` (2px solid)

---

## Typography

### Header Row
- Font size: `12px` (text-xs)
- Font weight: `600` (semibold)
- Color: `text-slate-700`
- Background: `bg-slate-50`

### Data Cells
- Font size: `13px` (text-sm)
- Font weight: `400` (normal)
- Color: `text-slate-900`

### Special Cells
- **BC-ID**: `12px`, `font-mono`, `text-blue-600`
- **Title**: `13px`, `text-slate-900`
- **Empty cells**: `—` (em dash)

### Totals Footer
- Font size: `12px` (text-xs)
- Labels: `text-slate-600`
- Values: `text-slate-900`

---

## Toolbar Section

**Left Side**:
- Results count: "42 business cases"
- Filtered indicator: "(filtered from 50)"

**Right Side**:
- Export CSV button with download icon

**Styling**:
- Background: `bg-white`
- Border: `border-b border-slate-200`
- Padding: `px-4 py-3`

---

## Footer Totals Section

**Displayed Metrics**:
1. **Capital** - Sum of all CAPEX
2. **Operating** - Sum of all OPEX
3. **Total Investment** - Capital + Operating
4. **Total NPV** - Sum of all NPV

**Right Side Helper Text**:
"Hover editable cells to see 🖊️ edit icon"

**Styling**:
- Background: `bg-slate-50`
- Border: `border-t-2 border-slate-300`
- Padding: `px-4 py-3`

---

## Currency Formatting

**Function**:
```typescript
formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
```

**Output Examples**:
- `2500000` → `$2,500,000`
- `1200000` → `$1,200,000`
- `0` → `$0`

---

## Responsive Behavior

### Desktop (>1024px)
- All columns visible
- Horizontal scroll if needed
- Fixed column widths

### Tablet (768px - 1024px)
- Horizontal scroll enabled
- Sticky header on scroll
- Same column widths

### Mobile (<768px)
- Horizontal scroll required
- Consider card view alternative (future)

---

## Keyboard Navigation

| Key | Action |
|-----|--------|
| Click cell | Enter edit mode |
| Enter | Save and exit edit mode |
| Escape | Cancel edit, discard changes |
| Tab | Save and move to next (planned) |
| Arrow keys | Navigate cells (planned) |

---

## Accessibility

### Screen Readers
- Table has proper semantic structure
- Headers use `<th>` tags
- Data cells use `<td>` tags

### Keyboard Access
- All interactive elements focusable
- Edit mode accessible via keyboard
- Sort headers keyboard navigable

### Visual Indicators
- Pencil icon provides clear edit affordance
- Color is not sole indicator (badges have text)
- Focus states visible (blue ring)

### Contrast Ratios
- All text meets WCAG AA standards
- Badge colors tested for accessibility

---

## State Management

### Component State
```typescript
const [editingCell, setEditingCell] = useState<EditingCell>(null);
const [editValue, setEditValue] = useState<string>('');
const [sortConfig, setSortConfig] = useState<SortConfig>(null);
const [selectedCell, setSelectedCell] = useState<CellPosition | null>(null);
const [hoveredCell, setHoveredCell] = useState<CellPosition | null>(null);
```

### Edit Flow
```
1. Hover cell → Show pencil icon
2. Click cell → Enter edit mode
3. Type value → Update editValue state
4. Press Enter → Save to parent component
5. Exit edit mode → Clear editingCell state
```

---

## Performance

### Optimization Techniques
- Virtual scrolling not implemented (42 rows manageable)
- Memoization not needed yet (< 100 rows)
- Re-renders only on data/filter/sort changes

### Future Optimizations
- Virtual scrolling for 1000+ rows
- Lazy loading for large datasets
- Debounced search/filter

---

## Export Functionality

**Format**: CSV (Comma-Separated Values)

**Exported Columns**:
- BC-ID
- Title
- Stage
- Owner
- Investment
- NPV
- ROI%
- Payback
- Benefit Plan
- Benefit Actual

**Filename**: `business-cases-YYYY-MM-DD.csv`

**Implementation**:
```typescript
const csv = [...data].map(row => 
  row.map(cell => `"${cell}"`).join(',')
).join('\n');

const blob = new Blob([csv], { type: 'text/csv' });
// Download blob
```

---

## Comparison to Wireframe

### Matches Wireframe Spec ✅
- ✅ Clean borders (no shadows)
- ✅ Pencil icon for editable cells
- ✅ Pill-shaped status badges
- ✅ Minimal styling
- ✅ Sortable headers
- ✅ Inline editing
- ✅ Totals footer

### Enhancements Beyond Wireframe
- ✅ Hover states for better UX
- ✅ Blue focus ring for accessibility
- ✅ Export to CSV functionality
- ✅ Smart edit detection (different input types)

---

## Implementation Files

**Component**: `/components/ExcelLikeGrid.tsx`

**Used In**:
- `/components/DashboardPage.tsx`
- `/components/DashboardPageWireframe.tsx`

**Dependencies**:
- `lucide-react`: Icons (Pencil, ChevronUp, ChevronDown, Download)
- `./ui/button`: Button component
- `./ui/utils`: cn() utility
- `../types/business-case`: BusinessCase type

---

## Code Examples

### Editable Cell with Pencil Icon
```tsx
<td className="px-3 py-2 border-r border-slate-200 relative group cursor-pointer hover:bg-blue-50/30">
  <div className="flex items-center justify-between">
    <span>John Smith</span>
    {editable && isHovered && (
      <Pencil className="h-3 w-3 text-slate-400 opacity-0 group-hover:opacity-100" />
    )}
  </div>
</td>
```

### Status Badge
```tsx
<span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs border bg-purple-100 text-purple-700 border-purple-200">
  Planning
</span>
```

### Sortable Header
```tsx
<th onClick={() => handleSort('stage')} className="cursor-pointer hover:bg-slate-100">
  <div className="flex items-center justify-between">
    <span>Stage</span>
    {isSorted && (
      <ChevronUp className="h-3 w-3" />
    )}
  </div>
</th>
```

---

## Future Enhancements

### Short Term
- [ ] Column reordering (drag & drop)
- [ ] Column visibility toggle
- [ ] Save custom view preferences
- [ ] Tab key navigation between cells

### Medium Term
- [ ] Bulk edit mode (select multiple rows)
- [ ] Row context menu (right-click)
- [ ] Undo/redo for edits
- [ ] Cell validation (prevent invalid values)

### Long Term
- [ ] Virtual scrolling for 1000+ rows
- [ ] Frozen columns (keep ID visible on scroll)
- [ ] Copy/paste from Excel
- [ ] Advanced filtering (multi-column)
- [ ] Cell comments/notes

---

## Design Rationale

### Why Pencil Icons?
- Provides clear affordance that cell is editable
- Industry standard (Google Sheets, Airtable)
- Doesn't clutter UI (appears only on hover)

### Why Pill-Shaped Badges?
- Visually distinct from regular text
- Modern design pattern
- Easy to scan/recognize
- Works well with color coding

### Why Minimal Styling?
- Focuses attention on data
- Reduces visual noise
- Professional enterprise appearance
- Matches wireframe specification

### Why Single-Click Edit?
- Faster workflow than double-click
- Matches Excel behavior
- Clear visual feedback (blue border)

---

## Browser Compatibility

- ✅ Chrome 120+ (desktop/mobile)
- ✅ Safari 17+ (desktop/mobile)
- ✅ Firefox 121+
- ✅ Edge 120+

**Features Used**:
- CSS Grid
- Flexbox
- CSS transitions
- Modern JavaScript (ES6+)

---

## Related Documentation

- `/TABLE_ELEMENTS_MAPPING.md` - Table patterns reference
- `/DASHBOARD_WIREFRAME_MAPPING.md` - Full dashboard mapping
- `/WIREFRAME_IMPLEMENTATION_GUIDE.md` - Complete implementation guide

---

Last Updated: November 5, 2025
