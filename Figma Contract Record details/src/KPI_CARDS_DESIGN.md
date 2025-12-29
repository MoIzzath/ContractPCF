# KPI Cards Design - Metric Cards with Trend Indicators

## Overview
The KPI cards section displays key business metrics in a clean, scannable 3x2 grid layout with trend indicators showing performance changes over time.

---

## Visual Design Pattern

### Layout
- **Grid Structure**: 3 columns × 2 rows = 6 metric cards
- **Gap**: 16px (1rem) between cards
- **Card Dimensions**: Flexible width, fixed padding

### Card Anatomy
Each card consists of:

1. **Metric Label** (Top)
   - Small, muted text
   - Font size: text-sm (14px)
   - Color: text-slate-600
   - Positioned at top with margin-bottom

2. **Value Display** (Bottom Left)
   - Large, prominent number
   - Font size: text-3xl (30px)
   - Color: text-slate-900
   - Can be: Number, Currency, or Percentage

3. **Trend Indicator** (Bottom Right)
   - Arrow icon + percentage
   - Icons: ArrowUp ↑, ArrowDown ↓, or Right arrow → (neutral)
   - Color coding:
     - Green (text-green-600): Positive trend ↑
     - Red (text-red-600): Negative trend ↓
     - Gray (text-slate-400): Neutral/no change →
   - Font size: text-sm (14px)

---

## Current Metrics Displayed

### Row 1
1. **Total Cases**
   - Value: Count of all business cases
   - Format: Plain number (e.g., "42")
   - Trend: ↑ 12% (green)

2. **Investment 2025**
   - Value: Year 1 investment total
   - Format: Currency with M/K suffix (e.g., "$2.5M")
   - Trend: ↑ 3% (green)

3. **Investment 2026**
   - Value: Year 2 investment total
   - Format: Currency with M/K suffix (e.g., "$3.2M")
   - Trend: ↑ 5% (green)

### Row 2
4. **Investment 2027**
   - Value: Year 3 investment total
   - Format: Currency with M/K suffix (e.g., "$1.8M")
   - Trend: ↑ 8% (green)

5. **Average ROI**
   - Value: Mean ROI across all business cases
   - Format: Percentage (e.g., "145%")
   - Trend: → 0% (neutral gray)

6. **Total Benefits**
   - Value: Sum of all planned benefits
   - Format: Currency with M/K suffix (e.g., "$8.5M")
   - Trend: ↑ 2% (green)

---

## Data Calculation Logic

### Currency Formatting
```typescript
formatCurrency(amount):
  if amount >= 1M: return "$X.XM"
  if amount >= 1K: return "$X.XK"
  else: return "$XXX"
```

### Percentage Formatting
```typescript
formatPercentage(value):
  return Math.round(value) + "%"
```

### Trend Calculation
Currently using mock data (12%, 3%, 5%, etc.)

**Production Implementation**:
- Compare current period metrics to previous period
- Calculate percentage change: `((current - previous) / previous) * 100`
- Determine direction: positive, negative, or neutral

---

## Styling Details

### Card Container
- Background: `bg-white`
- Border: `border border-slate-200`
- Border radius: `rounded-lg`
- Padding: `px-6 py-4` (24px horizontal, 16px vertical)
- Hover effect: `hover:shadow-md transition-shadow`

### Typography
- **Label**: text-sm (14px), text-slate-600
- **Value**: text-3xl (30px), text-slate-900
- **Trend**: text-sm (14px), conditional color

### Icons
- Size: `h-4 w-4` (16px × 16px)
- Source: lucide-react (ArrowUp, ArrowDown)
- Color matches trend text color

---

## Responsive Behavior

### Desktop (≥1024px)
- 3 columns per row
- Full card visibility
- No stacking

### Tablet (768px - 1024px)
- 2 columns per row
- 3 rows total
- Slight reduction in padding

### Mobile (<768px)
- 1 column (stacked)
- 6 rows total
- Cards take full width

---

## Accessibility

### Screen Readers
- Card structure is semantic
- Trend indicators have aria-label (future enhancement)
- Color is not the only indicator (arrows provide visual cue)

### Contrast
- Text colors meet WCAG AA standards
- Green: #059669 (passes with white background)
- Red: #DC2626 (passes with white background)
- Gray: #94A3B8 (passes with white background)

---

## Future Enhancements

1. **Interactive Drill-Down**
   - Click card to filter dashboard by that metric
   - Example: Click "High Risk" to show only high-risk cases

2. **Time Period Selector**
   - Toggle between: 1 week, 1 month, 3 months, YTD
   - Trend updates based on selected period

3. **Sparkline Charts**
   - Add mini trend chart behind the metric
   - Shows historical data at a glance

4. **Tooltips**
   - Hover to show exact previous value
   - Display calculation method

5. **Comparison Mode**
   - Compare current metrics to:
     - Previous period
     - Same period last year
     - Forecast/target

6. **Custom Metrics**
   - Allow users to configure which metrics to display
   - Save custom dashboard layouts

---

## Implementation Files

- **Component**: `/components/ModernKPICards.tsx`
- **Used In**: 
  - `/components/DashboardPage.tsx`
  - `/components/DashboardPageWireframe.tsx`
- **Documentation**: `/DASHBOARD_WIREFRAME_MAPPING.md`

---

## Design Rationale

### Why 3x2 Grid?
- Optimal scanning pattern (F-pattern reading)
- Fits common desktop widths without scrolling
- Balances information density with whitespace

### Why Trend Indicators?
- Provides immediate context (up/down)
- Reduces cognitive load (no mental math)
- Actionable insights at a glance

### Why Large Numbers?
- Primary information should be most prominent
- Quick scanning in busy dashboards
- Accessibility for users with vision impairment

### Why Currency Abbreviation (M/K)?
- Reduces visual clutter
- Industry standard for financial dashboards
- Easier to compare magnitudes

---

## Related Patterns

This component implements the **Metric Card with Trend** pattern, commonly seen in:
- Google Analytics
- Salesforce dashboards
- HubSpot analytics
- Tableau dashboards
- Power BI reports

**Key Characteristics**:
- Single metric per card
- Large value display
- Contextual indicator (trend)
- Minimal decoration
- Scannable layout
