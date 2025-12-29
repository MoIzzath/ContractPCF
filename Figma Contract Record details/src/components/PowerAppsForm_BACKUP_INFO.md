# PowerAppsForm.tsx Backup Information

## Date: Current Version (Before Collapsible Restructure)

**IMPORTANT**: To revert PowerAppsForm.tsx to the tab-based layout:

```bash
git checkout HEAD -- components/PowerAppsForm.tsx
```

OR use your editor's Undo (Ctrl+Z / Cmd+Z) functionality.

## Changes Being Made:
- Converting tab navigation (Investment, Ongoing Costs, Quantified Benefits, Non-Financial Benefits)
- To collapsible accordion sections like Factsheet page
- Removing `<Tabs>` wrapper and `<TabsContent>` sections
- Replacing with `<Collapsible>` components

## Original Structure:
- Tab-based navigation with sub-tabs
- TabsContent sections for each view
- Horizontal navigation bar

## New Structure:
- Vertical collapsible accordion sections
- Factsheet-style cards with expand/collapse
- Status badges and colored icons
- Similar to Options & Scenarios section in Factsheet
