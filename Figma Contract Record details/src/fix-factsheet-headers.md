# Factsheet Tab Updates

## Pattern to Apply:

For each section header, change from:
```tsx
<CollapsibleTrigger className="w-full">
  <div className="flex items-center justify-between...">
    <div className="flex items-center gap-3">...</div>
    <div className="flex items-center gap-4">
      {getStatusBadge(...)}
      <ChevronRight .../>
    </div>
  </div>
</CollapsibleTrigger>
```

To:
```tsx
<div className="flex items-center justify-between...">
  <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
    <div>...</div>
    <div>...</div>
  </CollapsibleTrigger>
  <div className="flex items-center gap-3">
    {getStatusBadge(...)}
    {!isEditing('section') ? (
      <Button onClick={(e) => { e.stopPropagation(); startEditing('section'); }} ...>Edit</Button>
    ) : (
      <div className="flex items-center gap-2">
        <Button onClick={(e) => { e.stopPropagation(); saveSection(); }} ...>Save</Button>
        <Button onClick={(e) => { e.stopPropagation(); cancelEditing(); }} ...>Cancel</Button>
      </div>
    )}
    <CollapsibleTrigger>
      <ChevronRight .../>
    </CollapsibleTrigger>
  </div>
</div>
```

Sections to update:
- Scope Definition (line ~476)
- Strategic Alignment (line ~580)
- Planning Details (line ~820)
- Status & Classification (line ~960)

Also remove all "Edit Section" buttons from view mode content.
