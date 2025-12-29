# Options & Scenarios Module - AlignX™ Business Case Management

## Overview

The Options & Scenarios module has been completely redesigned to provide a comprehensive, modern interface for managing and evaluating project implementation options. The module now consists of three integrated views that work together to provide decision-makers with clear insights into available options.

## Components

### 1. Options List (Enhanced) - `OptionsGridEnhanced.tsx`

The enhanced options list provides a comprehensive overview of all options with inline intelligence and scoring.

**Features:**
- **Preferred Option Star Badge**: Click the star icon to mark an option as preferred (only one can be preferred)
- **Option Score Column**: Weighted assessment score (0-100) calculated from:
  - NPV (30% weight)
  - ROI (25% weight)
  - Risk Level (20% weight, inverted)
  - Time-to-Value (15% weight, inverted)
  - Confidence (10% weight)
- **Inline Badges**:
  - Complexity: Automatically calculated based on investment size and timeline
  - Risk Level: Color-coded from Low (green) to Critical (red)
  - Strategic Fit: Derived from NPV and ROI performance
  - Assumptions Count: Shows number of documented assumptions
  - Risks Count: Shows number of identified risks

**Columns:**
- ★ (Preferred Star)
- Option Name (with Option ID)
- Score (weighted 0-100)
- Investment (Total)
- NPV (Net Present Value)
- ROI (Return on Investment %)
- Complexity Badge
- Risk Badge
- Strategic Fit Badge
- Assumptions Count
- Risks Count
- Actions (View Details button)

**Color Coding:**
- **Score**: Green (≥80), Blue (≥60), Yellow (≥40), Orange (<40)
- **Risk**: Green (Low), Yellow (Medium), Orange (High), Red (Critical)
- **Complexity**: Green (Low), Yellow (Medium), Red (High)
- **Strategic Fit**: Green (Excellent), Blue (Good), Yellow (Fair), Red (Poor)

### 2. Option Detail Page (New) - `OptionDetailPage.tsx`

Full-page, card-based layout providing comprehensive information about a single option.

**Layout Structure (12-column grid):**

#### Option Summary Card (12 columns, full width)
- Option ID, Name, Status
- Scope Summary (editable)

#### Financial Summary Card (8 columns)
- CAPEX
- Annual OPEX
- Total Investment (highlighted)
- NPV (highlighted)
- ROI (highlighted)
- Payback Period

#### Complexity & Delivery Card (4 columns)
- Complexity Rating (auto-calculated badge)
- Time-to-Value (in months)
- Confidence Level

#### Assumptions Card (6 columns)
- Editable assumptions list (one per line)
- Count badge showing total assumptions
- Visual list of first 5 assumptions

#### Key Risks Card (6 columns)
- Overall risk level badge
- Editable risks list (one per line)
- Visual list of first 5 risks with mitigation

#### Strategic Alignment Card (12 columns, full width)
- Linked Strategic Goals
- Key KPIs
- Organizational Themes

#### Pros & Benefits Card (6 columns)
- Editable list of advantages
- Visual display with thumbs-up icons

#### Cons & Concerns Card (6 columns)
- Editable list of disadvantages
- Visual display with thumbs-down icons

#### Conclusion & Recommendation Card (12 columns, full width)
- Suitability Rating
- Recommendation Flag (Recommended/Under Review)

**Design Elements:**
- Soft purple accents (#742774)
- Rounded corners on all cards
- Color-coded left borders on cards
- Icon badges for each section
- Responsive 12-column grid layout

### 3. Preferred Option Summary - `PreferredOptionSummary.tsx`

Inline section at the top of the Options & Scenarios tab highlighting the selected preferred option.

**Features:**
- Prominent "Preferred Option" header with star badge
- Option name and scope summary
- **Key Metrics Grid** (5 columns):
  - Total Cost (purple gradient)
  - Benefits (green gradient)
  - ROI (blue gradient)
  - Risk Level (orange gradient)
  - Timeline (indigo gradient)
- **Reason for Recommendation**: Auto-generated summary explaining why this option is preferred
- **Key Assumptions Summary**: Shows count of documented assumptions with confidence level
- **Financial Highlights**: NPV, Payback Period, Total Benefits

**When No Preferred Option:**
- Shows placeholder message
- Prompts user to select a preferred option from the list

## Integration

### Main Wrapper Component - `OptionsScenarios.tsx`

This component orchestrates the three views:

```tsx
<OptionsScenarios 
  options={formData.options || []}
  onChange={handleOptionsChange}
/>
```

**Behavior:**
- Displays Preferred Option Summary at the top
- Shows Options List below
- Clicking "View Details" on any option opens the full Option Detail Page
- Detail page appears as full-screen overlay with "Back to Options" button
- All changes are saved back through the onChange handler

## Usage in PowerAppsForm

The Options & Scenarios tab now uses the new `OptionsScenarios` component:

```tsx
<TabsContent value="options" className="mt-0 h-[calc(100vh-200px)]">
  <div className="h-full overflow-hidden">
    <OptionsScenarios
      options={formData.options || []}
      onChange={handleOptionsChange}
    />
  </div>
</TabsContent>
```

## Data Structure

Options use the existing `OptionItem` type from `/types/business-case.ts`:

```typescript
interface OptionItem {
  id: string;
  optionId: string;
  name: string;
  scopeSummary: string;
  timeToValueMonths: number;
  capex: number;
  opexAnnual: number;
  totalInvestment: number;
  benefitsPlanned: number;
  npv: number;
  roiPercent: number;
  paybackMonths: number;
  risk: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: 'Low' | 'Medium' | 'High';
  isPreferred: boolean;
  assumptions?: string;      // Newline-separated
  pros?: string;            // Newline-separated
  cons?: string;            // Newline-separated
  dependencies?: string;    // Newline-separated
  keyRisks?: string;       // Newline-separated
  links?: string;
  netCashFlowBest?: number;
  netCashFlowBase?: number;
  netCashFlowWorst?: number;
}
```

## Scoring Algorithm

The option score (0-100) is calculated using a weighted formula:

```
Score = NPV_Score(30%) + ROI_Score(25%) + Risk_Score(20%) + TTV_Score(15%) + Confidence_Score(10%)

Where:
- NPV_Score: 5-30 points based on NPV ranges
- ROI_Score: 5-25 points based on ROI percentage
- Risk_Score: 5-20 points (inverted - lower risk = higher score)
- TTV_Score: 5-15 points (inverted - faster = higher score)
- Confidence_Score: 4-10 points based on confidence level
```

## Visual Consistency

All components maintain visual consistency with the rest of AlignX:
- Purple primary color: #742774
- Compact spacing for density
- Modern card components with shadows
- Rounded corners (rounded-lg)
- Soft purple accents throughout
- Responsive grid layouts
- Inline badges for quick scanning
- Clear typography hierarchy

## User Workflows

### Workflow 1: Evaluate Options
1. User opens Options & Scenarios tab
2. Views Preferred Option Summary (if selected)
3. Scans Options List with inline badges and scores
4. Sorts/filters options (future enhancement)
5. Clicks "View" to see full Option Detail Page

### Workflow 2: Select Preferred Option
1. User reviews options in the list
2. Clicks star icon on the best option
3. Preferred Option Summary updates automatically
4. Only one option can be marked as preferred at a time

### Workflow 3: Document Option Details
1. User clicks "View" on an option
2. Option Detail Page opens
3. User edits assumptions, pros, cons, risks in text areas
4. Changes save automatically on "Save Changes"
5. Returns to Options List with "Back to Options"

## Future Enhancements

Potential additions for future iterations:
- Scenario analysis view showing Best/Base/Worst case
- Side-by-side option comparison mode
- Export option details to PDF
- Custom scoring weights
- Option dependency mapping
- Timeline visualization for each option
- Cost/benefit waterfall charts
- Risk heat maps

## Technical Notes

- All components use TypeScript for type safety
- Shadcn/ui components for consistent UI
- Lucide React icons throughout
- Responsive design with Tailwind CSS
- State management via React hooks
- No external dependencies beyond project standards

## Testing Recommendations

Test scenarios:
1. Create new option and verify all fields
2. Toggle preferred status between options
3. Edit option details in detail page
4. Verify score calculation accuracy
5. Test with 0, 1, and multiple options
6. Verify responsive layout on different screen sizes
7. Test assumptions/risks parsing (newline-separated)

## Accessibility

- All interactive elements are keyboard accessible
- Color coding supplemented with text labels
- ARIA labels on icon buttons
- Focus states on all clickable elements
- Sufficient color contrast ratios
