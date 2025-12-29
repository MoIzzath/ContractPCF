import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowUpDown, X, Layers } from 'lucide-react';

export interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}

interface SortGroupMenuProps {
  sortFields: SortConfig[];
  groupBy: string | null;
  onSortChange: (sorts: SortConfig[]) => void;
  onGroupChange: (groupBy: string | null) => void;
}

const sortableFields = [
  { id: 'id', label: 'BC-ID' },
  { id: 'title', label: 'Title' },
  { id: 'status', label: 'Status' },
  { id: 'stage', label: 'Stage' },
  { id: 'priority', label: 'Priority' },
  { id: 'sponsor', label: 'Sponsor' },
  { id: 'plannedStartDate', label: 'Start Date' },
  { id: 'plannedEndDate', label: 'End Date' },
  { id: 'capexTotal', label: 'Capital' },
  { id: 'opexTotal', label: 'Operating' },
  { id: 'npv', label: 'NPV' },
  { id: 'roiPercent', label: 'ROI' },
  { id: 'paybackMonths', label: 'Payback' },
];

const groupableFields = [
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'program', label: 'Program' },
  { id: 'stage', label: 'Stage' },
  { id: 'status', label: 'Status' },
  { id: 'type', label: 'Type' },
  { id: 'priority', label: 'Priority' },
];

export function SortGroupMenu({ sortFields, groupBy, onSortChange, onGroupChange }: SortGroupMenuProps) {
  const [open, setOpen] = useState(false);

  const handleAddSort = (fieldId: string) => {
    const existing = sortFields.find(s => s.field === fieldId);
    if (existing) {
      // Toggle direction
      const updated = sortFields.map(s =>
        s.field === fieldId ? { ...s, direction: s.direction === 'asc' ? 'desc' : 'asc' } as SortConfig : s
      );
      onSortChange(updated);
    } else {
      // Add new sort
      onSortChange([...sortFields, { field: fieldId, direction: 'asc' }]);
    }
  };

  const handleRemoveSort = (fieldId: string) => {
    onSortChange(sortFields.filter(s => s.field !== fieldId));
  };

  const handleClearAllSorts = () => {
    onSortChange([]);
  };

  const handleToggleGroup = (fieldId: string) => {
    onGroupChange(groupBy === fieldId ? null : fieldId);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 h-9">
          <ArrowUpDown className="h-3.5 w-3.5" />
          Sort & Group
          {(sortFields.length > 0 || groupBy) && (
            <Badge variant="secondary" className="ml-1 text-xs h-5 px-1.5">
              {sortFields.length + (groupBy ? 1 : 0)}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Multi-Column Sort</span>
          {sortFields.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAllSorts}
              className="h-6 text-xs"
            >
              Clear
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="max-h-64 overflow-y-auto">
          {sortableFields.map((field) => {
            const sortConfig = sortFields.find(s => s.field === field.id);
            const sortIndex = sortConfig ? sortFields.indexOf(sortConfig) : -1;
            
            return (
              <DropdownMenuItem
                key={field.id}
                onClick={() => handleAddSort(field.id)}
                className="flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  {field.label}
                  {sortConfig && (
                    <Badge variant="secondary" className="text-xs h-5 px-1.5">
                      #{sortIndex + 1} {sortConfig.direction === 'asc' ? '↑' : '↓'}
                    </Badge>
                  )}
                </span>
                {sortConfig && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveSort(field.id);
                    }}
                    className="h-5 w-5 p-0"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </DropdownMenuItem>
            );
          })}
        </div>
        
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="flex items-center gap-2">
          <Layers className="h-4 w-4" />
          Group By
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {groupableFields.map((field) => (
          <DropdownMenuCheckboxItem
            key={field.id}
            checked={groupBy === field.id}
            onCheckedChange={() => handleToggleGroup(field.id)}
          >
            {field.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
