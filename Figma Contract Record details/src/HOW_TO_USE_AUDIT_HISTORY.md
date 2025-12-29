# 📖 How to Use the Audit History Feature

## Quick Access Guide

### Where to Find It

The Audit History feature is available when **editing any business case**.

```
Dashboard → Click any Business Case Row → Command Bar → "History" Button
```

---

## Step-by-Step Instructions

### 1️⃣ Open a Business Case for Editing
- From the main **Dashboard**, click on any business case in the grid
- This opens the **PowerAppsForm** in full-screen edit mode

### 2️⃣ Locate the History Button
Look at the **Command Bar** (the toolbar just below the purple Power Apps header):

```
┌─────────────────────────────────────────────────────────────┐
│  Power Apps | AlignX™ Business Case Management              │
├─────────────────────────────────────────────────────────────┤
│  [Back] | [Save] [Save & Close] [New] | [History] [Refresh] │  ← HERE!
└─────────────────────────────────────────────────────────────┘
```

The **History** button is located:
- After the "New" button
- Before the "Refresh" button
- Has a clock/history icon

### 3️⃣ Click the History Button
- A side panel will slide in from the **right side** of the screen
- You'll see a timeline of all changes made to this business case

### 4️⃣ Explore the Timeline
Each entry shows:
- **User avatar** with initials
- **User name** who made the change
- **Time** when it was made (e.g., "5 minutes ago", "2 days ago")
- **Action badge** (Created, Updated, Restored)
- **Change summary** (what was changed)
- **Section tags** (which parts were affected)

### 5️⃣ View Detailed Changes
- Click the **chevron icon** (>) on any entry to expand it
- See field-by-field comparison:
  - **Left side (red)**: Previous value
  - **Right side (green)**: New value

### 6️⃣ Restore a Previous Version
- Click the **"Restore"** button on any historical entry
- Confirm the restoration in the dialog
- The form will update to that previous state
- Don't forget to **Save** after restoring!

---

## Current State

### ✅ What's Working

1. **Automatic Tracking**: Every save creates an audit entry
2. **Complete Snapshots**: Full business case state is preserved
3. **Smart Detection**: Automatically identifies what changed
4. **Beautiful UI**: Purple-themed panel matching your app
5. **Restore Function**: One-click restoration with confirmation
6. **User Attribution**: Shows who made each change (currently "Current User")

### 🎯 What Gets Tracked

The system automatically tracks changes to:

**General Information**:
- Title
- Status
- Stage  
- Project Categorisation (Priority)
- Sponsor
- Lead

**Financial Data**:
- Total CAPEX
- Total OPEX
- Total Benefits

**Related Items**:
- Options count
- Benefits count
- Objectives count

**And more** - any field that changes gets tracked!

---

## Example Workflow

### Scenario: You accidentally changed the wrong status

1. Click **"History"** button
2. Find the entry from before you made the change
3. Click **"Restore"** on that entry
4. Confirm the restoration
5. Click **"Save"** to persist the change
6. A new audit entry is created showing the restoration

---

## Testing the Feature

### Try it out:

1. **Open any business case** from the dashboard
2. **Make a change** (e.g., change the Status from "Draft" to "In Review")
3. Click **"Save"**
4. Click **"History"** button
5. You should see:
   - Your original state (if this is the first edit)
   - Your new change with "Status changed from 'Draft' to 'In Review'"

6. **Expand the entry** to see detailed field comparison
7. Try **restoring** to the previous version
8. The Status should change back to "Draft"
9. **Save** again to persist

---

## Visual Indicators

### In the History Panel:

- **Purple gradient header** with History icon
- **Current badge** on the latest version (purple)
- **Action badges**:
  - 🟢 Green = Created
  - 🔵 Blue = Updated  
  - 🟣 Purple = Restored
  - 🔴 Red = Deleted

- **User avatars** with colored backgrounds
- **Section tags** showing affected areas

### When Expanded:

- **Red background** = Previous value (what it was)
- **Green background** = Current value (what it is now)
- **Section labels** (General, Financials, Options, Benefits)

---

## Tips & Tricks

### 💡 Best Practices

1. **Save frequently** - Each save creates a restore point
2. **Review before major changes** - Check history to understand previous decisions
3. **Use restore carefully** - Always review what you're restoring to
4. **Save after restoring** - Restoring only changes the form; you must save to persist

### 🚀 Power User Features

- **Relative timestamps**: See "5 minutes ago" instead of exact times
- **Smart summaries**: Automatically generated change descriptions
- **Expandable details**: Click to see exactly what changed
- **Non-destructive restore**: Current version is preserved when restoring
- **Multiple restores**: Can restore back and forth between versions

---

## Troubleshooting

### "I don't see the History button"
- Make sure you've **opened a business case for editing** (not just viewing)
- The button only appears in the PowerAppsForm edit view

### "The history panel is empty"
- If this is a **new business case**, there's no history yet
- Try **making a change and saving** first

### "I restored but nothing happened"
- After restoring, you must click **"Save"** to persist the changes
- Restoring only updates the form data

### "The timestamps seem off"
- Timestamps show **relative time** (e.g., "5 minutes ago")
- Hover or check the full date for exact timing

---

## What's Next?

The audit feature provides a solid foundation. Future enhancements could include:

- **Real user integration** (connect to auth system)
- **Export audit logs** (PDF/CSV downloads)
- **Advanced filtering** (by date, user, action type)
- **Comments on changes** (explain why changes were made)
- **Version tagging** (mark important versions)
- **Notifications** (alert when certain fields change)

---

**Need help?** The audit history feature is always available when editing business cases. Just look for the History button in the command bar! 🎉
