import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';

export interface ColumnConfig {
  id: string;
  label: string;
  required: boolean;
  visible: boolean;
}

interface ColumnsModalProps {
  open: boolean;
  onClose: () => void;
  columns: ColumnConfig[];
  onApply: (columns: ColumnConfig[]) => void;
}

export function ColumnsModal({ open, onClose, columns, onApply }: ColumnsModalProps) {
  const [localColumns, setLocalColumns] = useState<ColumnConfig[]>(columns);

  const handleToggle = (columnId: string) => {
    setLocalColumns(prev =>
      prev.map(col =>
        col.id === columnId && !col.required
          ? { ...col, visible: !col.visible }
          : col
      )
    );
  };

  const handleReset = () => {
    const defaultColumns = columns.map(col => ({
      ...col,
      visible: col.required || ['id', 'title', 'type', 'status', 'priority', 'module'].includes(col.id)
    }));
    setLocalColumns(defaultColumns);
  };

  const handleApply = () => {
    onApply(localColumns);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Choose Columns</DialogTitle>
          <p className="text-sm text-slate-500">
            Select which columns to display in the grid. Drag to reorder.
          </p>
        </DialogHeader>

        <div className="py-4">
          <h4 className="text-sm mb-3 text-slate-700">Default Columns</h4>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {localColumns.map((column) => (
              <div
                key={column.id}
                className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    id={column.id}
                    checked={column.visible}
                    disabled={column.required}
                    onCheckedChange={() => handleToggle(column.id)}
                  />
                  <Label
                    htmlFor={column.id}
                    className="text-sm cursor-pointer"
                  >
                    {column.label}
                  </Label>
                </div>
                {column.required && (
                  <span className="text-xs text-slate-400">Required</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="ghost"
            onClick={handleReset}
          >
            Reset to Default
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleApply}
            style={{ backgroundColor: '#742774' }}
          >
            Apply Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
