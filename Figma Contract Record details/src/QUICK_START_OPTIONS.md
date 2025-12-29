# Quick Start: Options & Scenarios Module

## What's New? 🎉

The Options & Scenarios module has been completely redesigned with three powerful views:

### ⭐ 1. Preferred Option Summary
See your recommended option at a glance with key metrics and rationale.

### 📊 2. Enhanced Options List
All options with inline badges showing:
- **Option Score** (0-100 weighted assessment)
- **Complexity** (Low/Medium/High)
- **Strategic Fit** (Poor/Fair/Good/Excellent)
- **Assumptions & Risks Count**

### 📄 3. Option Detail Page
Full-page view with comprehensive sections:
- Financial Summary
- Assumptions & Risks
- Pros & Cons
- Strategic Alignment
- Conclusion & Recommendation

## Quick Actions

### Mark an Option as Preferred
1. Click the **star icon** (★) next to any option in the list
2. The Preferred Option Summary updates automatically
3. Only one option can be preferred at a time

### View Option Details
1. Click the **View** button on any option
2. Review all sections in the detail page
3. Edit assumptions, risks, pros, cons as needed
4. Click **Save Changes** to persist edits
5. Click **Back to Options** to return to list

### Understanding the Score
Each option receives a score from 0-100 based on:
- **NPV** (30%) - Higher is better
- **ROI** (25%) - Higher is better  
- **Risk** (20%) - Lower is better
- **Time-to-Value** (15%) - Faster is better
- **Confidence** (10%) - Higher is better

**Score Colors:**
- 🟢 Green (80-100): Excellent option
- 🔵 Blue (60-79): Good option
- 🟡 Yellow (40-59): Fair option
- 🟠 Orange (0-39): Weak option

### Reading Inline Badges

**Complexity Badge** (auto-calculated):
- Based on total investment and time-to-value
- High: >$5M or >24 months
- Medium: >$1M or >12 months
- Low: Everything else

**Risk Badge**:
- Critical (Red): Highest risk
- High (Orange): High risk
- Medium (Yellow): Moderate risk
- Low (Green): Minimal risk

**Strategic Fit Badge** (auto-calculated):
- Excellent: NPV >$5M & ROI >50%
- Good: NPV >$1M & ROI >25%
- Fair: NPV >$0 & ROI >10%
- Poor: Everything else

## Tips & Tricks

💡 **Use assumptions wisely**: Enter one assumption per line for best formatting

💡 **Document risks thoroughly**: Include both risk description and mitigation strategy

💡 **Keep pros/cons balanced**: Help reviewers see both sides clearly

💡 **Update the preferred option**: As analysis progresses, don't hesitate to change your recommendation

## Example Data

The sample business case includes 4 well-documented options:
- **Option 1**: Do Nothing (baseline)
- **Option 2**: Tactical Fix (quick win)
- **Option 3**: Strategic IGA Platform (preferred, highest score)
- **Option 4**: Best-of-Breed Suite (highest cost)

Review these to see how comprehensive option documentation looks.

## Common Questions

**Q: Can I have multiple preferred options?**
A: No, only one option can be marked as preferred. This forces clear decision-making.

**Q: How do I add a new option?**
A: Click "Add Option" button at the top of the Options List.

**Q: Can I customize the scoring weights?**
A: Not currently, but this is planned for a future release.

**Q: Where do assumptions come from?**
A: You enter them manually in the Option Detail Page. Enter one per line.

**Q: Can I export option details?**
A: Export functionality is planned for a future release.

## Getting Help

For more detailed information, see:
- `/OPTIONS_SCENARIOS_MODULE.md` - Complete technical documentation
- `/types/business-case.ts` - Data structure definitions
- Sample data in `/data/business-case-data.ts`
