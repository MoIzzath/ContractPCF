# Table Elements Demo - UI Component Mapping

## Overview
This document maps wireframe table elements to actual visual UI components using real business case data from the AlignX™ application.

## Access
Navigate to **Table Elements** in the sidebar to view the demo page.

## Components Demonstrated

### 1. Sortable Table
**Visual Element**: Interactive table with sortable columns

**Features**:
- Click column headers to sort ascending/descending
- Visual sort indicators (arrows)
- Highlighted active sort column
- Three-state sorting (asc → desc → none)

**Columns**:
- ID
- Project Name
- Budget

**Implementation**: 
- Uses shadcn Table component
- Arrow icons (ArrowUpDown, ArrowUp, ArrowDown) from lucide-react
- State management for sort column and direction

---

### 2. Editable Inline Table
**Visual Element**: Table with inline cell editing

**Features**:
- Click cells to edit values directly
- Edit icon appears on hover
- Press Enter or blur to save
- Real-time data updates

**Columns**:
- Item (editable)
- Category (editable)
- Cost (editable)

**Implementation**:
- Toggle between display and edit mode per cell
- Input component replaces cell content
- Edit2 icon from lucide-react
- Group hover effects for better UX

---

### 3. Filterable/Searchable Table
**Visual Element**: Table with search bar and filter buttons

**Features**:
- Real-time search across columns
- Filter by status using pill buttons
- Status and Priority badges with color variants
- Results count display
- Empty state handling

**Columns**:
- Project
- Status (badge)
- Priority (badge)

**Controls**:
- Search input with icon
- Filter buttons (All, Draft, In Review, Approved)

**Implementation**:
- Search icon from lucide-react
- shadcn Badge component with variants
- Filter state management
- Combined search + filter logic

---

## Data Source
All tables use real `BusinessCase` data from `/data/business-case-data.ts`

## UI Components Used
- `Table`, `TableHeader`, `TableBody`, `TableHead`, `TableRow`, `TableCell` from shadcn/ui
- `Button` from shadcn/ui
- `Input` from shadcn/ui
- `Badge` from shadcn/ui
- Icons from `lucide-react`

## File Location
`/components/TableElementsDemo.tsx`

## Related Components
These table patterns are used throughout the application:
- `ExcelLikeGrid.tsx` - Sortable table for business cases
- `RequirementsGrid.tsx` - Inline editable requirements
- `OptionsGrid.tsx` - Filterable options comparison
- `FinancialGrid.tsx` - Editable financial data
- `BenefitsGrid.tsx` - Editable benefits data

---

## Notes
This demo page provides a visual reference for mapping wireframe specifications to actual implemented UI components. Each table type demonstrates a different interaction pattern commonly used in enterprise applications.
