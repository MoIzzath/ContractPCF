# AlignX™ Collapsible Section Standards

## Overview
This document defines the standard specifications for collapsible/accordion sections used across all tabs in the AlignX™ Business Case Management application.

## Standard Specifications

### Size & Spacing
- **Icon Container**: `w-10 h-10` (40px × 40px)
- **Icon Size**: `h-5 w-5` (20px × 20px)
- **Header Padding**: `px-6 py-4` (24px horizontal, 16px vertical)
- **Chevron Size**: `h-5 w-5` (20px × 20px)

### Typography
- **Title Text**: `font-semibold text-slate-900`
- **Subtitle Text**: `text-xs text-slate-500`

### Colors & Borders
- **Border**: `border border-slate-200`
- **Background**: `bg-white`
- **Hover State**: `hover:bg-slate-50/50 transition-colors`
- **Icon Background**: `bg-{color}-100` (e.g., `bg-blue-100`, `bg-purple-100`)
- **Icon Color**: `text-{color}-600` (e.g., `text-blue-600`, `text-purple-600`)

### Layout
- **Border Radius**: `rounded-lg`
- **Container**: `w-full group bg-white border border-slate-200 rounded-lg overflow-hidden`
- **Chevron Animation**: `transition-transform group-data-[state=open]:rotate-180`

## Standard Structure

```tsx
<Collapsible defaultOpen={true/false} className="w-full">
  <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-{color}-100")}>
          <Icon className="h-5 w-5 text-{color}-600" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Section Title</h3>
          <p className="text-xs text-slate-500">Section description</p>
        </div>
      </CollapsibleTrigger>
      <div className="flex items-center gap-3">
        {/* Optional badges or counts */}
        <CollapsibleTrigger>
          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
      </div>
    </div>
    <CollapsibleContent>
      <div className="border-t border-slate-200">
        {/* Content goes here */}
      </div>
    </CollapsibleContent>
  </div>
</Collapsible>
```

## Color Palette for Icons

### Available Colors
- **Blue** (`bg-blue-100` / `text-blue-600`) - Finance, General
- **Purple** (`bg-purple-100` / `text-purple-600`) - Scope, Goals
- **Amber** (`bg-amber-100` / `text-amber-600`) - Strategy, Planning
- **Green** (`bg-green-100` / `text-green-600`) - Costs, Operations
- **Emerald** (`bg-emerald-100` / `text-emerald-600`) - Basic Info, Success
- **Indigo** (`bg-indigo-100` / `text-indigo-600`) - Options, Analysis
- **Rose/Pink** (`bg-rose-100` / `text-rose-600`) - TCO, Summary
- **Cyan** (`bg-cyan-100` / `text-cyan-600`) - Timeline
- **Red** (`bg-red-100` / `text-red-600`) - Risks, Warnings
- **Teal** (`bg-teal-100` / `text-teal-600`) - Alternative use

## Usage Guidelines

### ✅ DO
- Always use `w-10 h-10` for icon containers
- Always use `h-5 w-5` for icons
- Always use `px-6 py-4` for header padding
- Always use `font-semibold` for titles
- Always use `text-xs` for subtitles
- Include chevron with rotation animation
- Maintain consistent color scheme across similar sections

### ❌ DON'T
- Don't use `w-12 h-12` or other sizes for icon containers in collapsibles
- Don't use `h-6 w-6` or other sizes for icons in collapsibles
- Don't modify padding or spacing
- Don't change typography weights or sizes
- Don't remove the chevron indicator
- Don't use random colors - stick to the palette

## Tabs Using This Standard

All tabs in AlignX™ use this standard for collapsible sections:

1. **Factsheet Tab** - 9 collapsible sections
   - Basic Information
   - Business Context
   - Scope Definition
   - Strategic Alignment
   - Options & Scenarios
   - Planning Details
   - PMI Process Groups
   - Risks
   - Governance

2. **Value & Financials Tab** - 7 collapsible sections
   - Investment
   - Ongoing Costs
   - Quantified Benefits
   - Non-Financial Benefits
   - Financial Analysis
   - Value & Benefits Analysis
   - Total Cost of Ownership (TCO)

3. **People & Capability Tab** - 5 collapsible sections
   - Project Team
   - Business Case Team
   - My Analysis
   - Organisation Structure
   - Capability Requirements

4. **Other Tabs** - Follow same pattern where collapsibles are used
   - Requirements
   - Resources
   - Organisation & Capability
   - Risks
   - Governance
   - Approval
   - Documentation (uses table, not collapsibles)
   - History (uses timeline, not collapsibles)

## Reusable Component

A reusable `StandardCollapsibleSection` component is available at `/components/StandardCollapsibleSection.tsx` that enforces these standards:

```tsx
import { StandardCollapsibleSection } from './components/StandardCollapsibleSection';
import { DollarSign } from 'lucide-react';

<StandardCollapsibleSection
  title="Investment"
  subtitle="Upfront one-off expenditure"
  icon={DollarSign}
  iconColor="blue"
  defaultOpen={true}
  badgeText="4 options"
>
  <div className="p-6">
    Your content here
  </div>
</StandardCollapsibleSection>
```

## Verification Completed

✅ All collapsible sections across all tabs have been verified to follow this exact standard.
✅ Consistent icon container size: `w-10 h-10` (40px × 40px)
✅ Consistent icon size: `h-5 w-5` (20px × 20px)
✅ Consistent padding: `px-6 py-4` (24px × 16px)
✅ Consistent typography: `font-semibold` titles, `text-xs` subtitles
✅ Consistent chevron: `h-5 w-5` with rotation animation

---

**Last Updated**: November 2025  
**Status**: ✅ Standardized and Verified
