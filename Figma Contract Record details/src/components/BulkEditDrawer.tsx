import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from './ui/sheet';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { BusinessCase, STATUSES, STAGES, PRIORITIES, BUSINESS_CASE_TYPES, CATEGORIES, RISK_RATINGS } from '../types/business-case';
import { useState } from 'react';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Users, Tag, AlertTriangle, FileText } from 'lucide-react';

interface BulkEditDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedRequirements: BusinessCase[];
  onApplyBulkEdit: (updates: Partial<BusinessCase>) => void;
}

export function BulkEditDrawer({
  open,
  onOpenChange,
  selectedRequirements,
  onApplyBulkEdit
}: BulkEditDrawerProps) {
  const [bulkUpdates, setBulkUpdates] = useState<Partial<BusinessCase>>({});

  const handleApply = () => {
    onApplyBulkEdit(bulkUpdates);
    setBulkUpdates({});
    onOpenChange(false);
  };

  const handleCancel = () => {
    setBulkUpdates({});
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[500px] sm:w-[540px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Bulk Edit Business Cases</SheetTitle>
          <SheetDescription>
            Editing {selectedRequirements.length} selected business case{selectedRequirements.length !== 1 ? 's' : ''}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 py-6">
          {/* Selected Business Cases */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Selected Business Cases
            </Label>
            <div className="p-4 border rounded-lg bg-muted/50 max-h-32 overflow-y-auto">
              <div className="flex flex-wrap gap-2">
                {selectedRequirements.map((req) => (
                  <Badge key={req.id} variant="secondary">
                    {req.id}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <Separator />

          {/* Status Update */}
          <div className="space-y-2">
            <Label>Update Status</Label>
            <Select
              value={bulkUpdates.status || ''}
              onValueChange={(value: any) =>
                setBulkUpdates({ ...bulkUpdates, status: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select new status..." />
              </SelectTrigger>
              <SelectContent>
                {STATUSES.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Type Update */}
          <div className="space-y-2">
            <Label>Update Type</Label>
            <Select
              value={bulkUpdates.type || ''}
              onValueChange={(value: any) =>
                setBulkUpdates({ ...bulkUpdates, type: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type..." />
              </SelectTrigger>
              <SelectContent>
                {BUSINESS_CASE_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category Update */}
          <div className="space-y-2">
            <Label>Update Category</Label>
            <Select
              value={bulkUpdates.category || ''}
              onValueChange={(value: any) =>
                setBulkUpdates({ ...bulkUpdates, category: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category..." />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Risk Rating Update */}
          <div className="space-y-2">
            <Label>Update Risk Rating</Label>
            <Select
              value={bulkUpdates.riskRating || ''}
              onValueChange={(value: any) =>
                setBulkUpdates({ ...bulkUpdates, riskRating: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select risk rating..." />
              </SelectTrigger>
              <SelectContent>
                {RISK_RATINGS.map((rating) => (
                  <SelectItem key={rating} value={rating}>
                    {rating}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Sponsor Update */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Update Sponsor
            </Label>
            <Input
              placeholder="Enter sponsor name..."
              value={bulkUpdates.sponsor || ''}
              onChange={(e) =>
                setBulkUpdates({ ...bulkUpdates, sponsor: e.target.value })
              }
            />
          </div>

          {/* Lead Update */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Update Lead
            </Label>
            <Input
              placeholder="Enter lead name..."
              value={bulkUpdates.lead || ''}
              onChange={(e) =>
                setBulkUpdates({ ...bulkUpdates, lead: e.target.value })
              }
            />
          </div>

          {/* Org Scope Update */}
          <div className="space-y-2">
            <Label>Update Org Scope</Label>
            <Input
              placeholder="Enter org scope..."
              value={bulkUpdates.orgScope || ''}
              onChange={(e) =>
                setBulkUpdates({ ...bulkUpdates, orgScope: e.target.value })
              }
            />
          </div>

          {/* Summary */}
          {Object.keys(bulkUpdates).length > 0 && (
            <div className="p-4 border rounded-lg border-purple-200" style={{ backgroundColor: '#f3e8f7' }}>
              <p className="text-sm">
                <strong>Changes to apply:</strong>
              </p>
              <ul className="text-sm mt-2 space-y-1">
                {bulkUpdates.status && <li>• Status → {bulkUpdates.status}</li>}
                {bulkUpdates.type && <li>• Type → {bulkUpdates.type}</li>}
                {bulkUpdates.category && <li>• Category → {bulkUpdates.category}</li>}
                {bulkUpdates.riskRating && <li>• Risk Rating → {bulkUpdates.riskRating}</li>}
                {bulkUpdates.sponsor && <li>• Sponsor → {bulkUpdates.sponsor}</li>}
                {bulkUpdates.lead && <li>• Lead → {bulkUpdates.lead}</li>}
                {bulkUpdates.orgScope && <li>• Org Scope → {bulkUpdates.orgScope}</li>}
              </ul>
            </div>
          )}
        </div>

        <SheetFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleApply}
            disabled={Object.keys(bulkUpdates).length === 0}
            style={{ backgroundColor: '#742774' }}
          >
            Apply to {selectedRequirements.length} Business Cases
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
