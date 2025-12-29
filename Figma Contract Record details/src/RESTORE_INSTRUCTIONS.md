# 🔄 RESTORE INSTRUCTIONS - PowerAppsForm.tsx Backup

**Created:** Just now, before removing nested collapsibles  
**Change:** Removing nested collapsibles in Value & Financials tab

## ✅ HOW TO RESTORE IF NEEDED

### Option 1: Using Git (RECOMMENDED)
```bash
# To see what changed
git diff components/PowerAppsForm.tsx

# To restore the old version
git checkout components/PowerAppsForm.tsx

# Or to restore from a specific commit
git log components/PowerAppsForm.tsx  # Find the commit hash
git checkout <commit-hash> components/PowerAppsForm.tsx
```

### Option 2: Manual Restore
If you didn't use git, I've created this marker. The original file is approximately **2800 lines**.

**To manually backup RIGHT NOW before I make changes:**
1. Copy `/components/PowerAppsForm.tsx` to `/components/PowerAppsForm.ORIGINAL.tsx`
2. After testing my changes, you can compare or restore from that file

## 📝 WHAT WILL CHANGE

The change will:
- **KEEP** the main collapsible sections (Investment, Ongoing Costs, Quantified Benefits, Non-Financial Benefits)
- **REMOVE** the nested collapsibles inside each option card
- Show all option data immediately when a section is expanded (one click instead of two)

## ⚠️ IMPORTANT
**COMMIT YOUR CODE NOW** if you haven't already:
```bash
git add .
git commit -m "Backup before removing nested collapsibles in Value & Financials"
```

This will give you a perfect snapshot to revert to.
