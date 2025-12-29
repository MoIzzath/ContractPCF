# Collaborative Feedback & Commenting System

## Overview
The AlignX Business Case Management system now includes a comprehensive collaborative feedback and commenting feature that allows team members to add contextual feedback as they review business cases.

## Key Features

### 1. **Feedback Button (Top Header)**
- Located next to the Save buttons in the business case detail page header
- Shows a badge with the count of unresolved comments
- Click to open the Feedback Panel

### 2. **Comment on Sections**
When hovering over commentable sections, you'll see:
- **Floating "Comment" button** - Appears on hover in the top-right of sections
- **Comment count badge** - Shows number of comments on that section
- **Color-coded indicators**:
  - 🟡 Amber = Unresolved comments
  - 🟢 Green = All comments resolved

### 3. **Feedback Panel** (Right Side)
The side panel includes:
- **Search** - Find comments by content, section, or author
- **Filters**:
  - All - Show all comments
  - Open - Only unresolved comments
  - Resolved - Only resolved comments
  - My Comments - Only your comments
- **Add Comment** button - Create new feedback on any section

### 4. **Comment Thread Features**
Each comment supports:
- **Reactions** - ❤️ Heart, 👍 Thumbs Up, 👎 Thumbs Down
- **Replies** - Thread conversations
- **@Mentions** - Tag team members (coming soon)
- **Resolve** - Mark as resolved when addressed
- **Timestamps** - "2 hours ago", "yesterday", etc.
- **Section Context** - Shows which section the comment is about

## How to Use

### Adding Feedback While Reviewing

1. **Navigate to a Business Case**
   - Click on any business case from the dashboard

2. **Go to a Section**
   - Navigate to Investment, Financial Benefits, or any tab
   - You'll see option cards/sections

3. **Add a Comment**
   - **Method 1**: Hover over a section → Click "Comment" button
   - **Method 2**: Click "Feedback" in header → Click "Add Comment" → Select section
   
4. **Write Your Feedback**
   ```
   Example: "2nd option is not feasible given our current infrastructure constraints"
   ```

5. **Post the Comment**
   - Click "Post" or "Post Comment"
   - Comment appears in the Feedback Panel

### Collaborating on Comments

1. **React to Comments**
   - Click ❤️, 👍, or 👎 on any comment
   - See who else reacted

2. **Reply to Comments**
   - Click "Reply" button
   - Add your thoughts
   - Supports @mentions (type @ to tag someone)

3. **Resolve Comments**
   - Click "Resolve" when the issue is addressed
   - Resolved comments show with a ✓ badge
   - Filter to hide/show resolved comments

### Viewing All Feedback

1. **Open Feedback Panel**
   - Click "Feedback" button in top header
   - Badge shows count of unresolved comments

2. **Filter and Search**
   - Use search to find specific topics
   - Filter by Open/Resolved/Mine
   - Comments grouped by section

3. **Navigate to Section**
   - Each comment shows the section name
   - Click section name to jump to that part (coming soon)

## Currently Active Sections

The following sections are commentable (hover to see Comment button):

### Investment Tab
- ✅ Each Option's Investment section
  - Section ID: `option-{id}`
  - Example: "Option 2: Cloud Migration - Investment"

### Financial Benefits Tab
- ✅ Each Option's Financial Benefits section
  - Section ID: `option-benefits-{id}`
  - Example: "Option 1: Status Quo - Financial Benefits"

## Sample Data

The system includes demo comments:
- Comment on "Option 2: Cloud Migration" by Sarah Chen
- Comment on "Financial Analysis - Costs" by Emily Watson
- Comment on "Benefits - Efficiency" by James Kim (Resolved)
- Comment on "Risks - Security" by Michael Rodriguez

## Use Cases

### 1. **Review & Approval**
"The CAPEX numbers for Year 1 seem conservative. Based on vendor quotes, we should add at least $250K buffer."
- Add comment → Assign to finance team → Resolve when updated

### 2. **Feasibility Feedback**
"2nd option is not feasible given our current infrastructure constraints and timeline."
- Team discusses in replies → Thumbs up agreement → Update business case

### 3. **Quality Improvement**
"Great analysis on efficiency gains! The 25% improvement metric is well-supported."
- ❤️ Heart reaction → Mark as resolved → Positive reinforcement

### 4. **Risk Identification**
"We need to add data sovereignty risks for the EU region. @Sarah-Chen escalate to compliance."
- @Mention stakeholder → Track as open → Resolve when mitigated

## Technical Notes

### Data Structure
```typescript
{
  id: 'comment-1',
  businessCaseId: 'BC-FIN-2024-001',
  sectionId: 'option-2',
  sectionName: 'Option 2: Cloud Migration',
  content: 'Your feedback here...',
  author: 'Sarah Chen',
  timestamp: Date,
  resolved: false,
  reactions: [{ type: 'thumbsUp', users: ['Michael', 'Emily'] }],
  replies: [...],
  mentions: ['@David-Miller']
}
```

### Integration Points
- `/components/FeedbackCommentPanel.tsx` - Main panel
- `/components/FeedbackCommentThread.tsx` - Individual comments
- `/components/FeedbackCommentButton.tsx` - Quick add button
- `/components/CommentableSection.tsx` - Section wrapper
- `/types/feedback-comment.ts` - Type definitions
- `/data/feedback-comments-data.ts` - Sample data

## Future Enhancements

- [ ] Real-time notifications
- [ ] Email notifications for @mentions
- [ ] Export comments to PDF
- [ ] Comment attachments
- [ ] Comment versioning/edit history
- [ ] Link comments to specific fields
- [ ] Auto-resolve on business case approval
- [ ] Analytics dashboard for feedback trends
