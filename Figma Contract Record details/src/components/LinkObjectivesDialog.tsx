import { useState } from 'react';
import { ObjectiveItem } from '../types/business-case';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { ScrollArea } from './ui/scroll-area';
import { Search, Link2, Target } from 'lucide-react';

interface LinkObjectivesDialogProps {
  isOpen: boolean;
  onClose: () => void;
  masterObjectives: ObjectiveItem[];
  currentObjectiveIds: string[]; // IDs of objectives already linked to this BC
  onLinkObjectives: (objectives: ObjectiveItem[]) => void;
}

export function LinkObjectivesDialog({
  isOpen,
  onClose,
  masterObjectives,
  currentObjectiveIds,
  onLinkObjectives
}: LinkObjectivesDialogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredObjectives = masterObjectives.filter(obj => {
    const searchLower = searchQuery.toLowerCase();
    return (
      obj.name.toLowerCase().includes(searchLower) ||
      obj.statement.toLowerCase().includes(searchLower) ||
      obj.objectiveIdentifier.toLowerCase().includes(searchLower) ||
      (obj.notes && obj.notes.toLowerCase().includes(searchLower))
    );
  });

  const handleToggleObjective = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(objId => objId !== id)
        : [...prev, id]
    );
  };

  const handleLinkSelected = () => {
    const objectivesToLink = masterObjectives
      .filter(obj => selectedIds.includes(obj.id))
      .map(obj => ({
        ...obj,
        isLinked: true,
        masterObjectiveId: obj.id,
        id: `linked-${obj.id}-${Date.now()}` // Create a unique instance ID
      }));
    
    onLinkObjectives(objectivesToLink);
    setSelectedIds([]);
    setSearchQuery('');
    onClose();
  };

  const handleCancel = () => {
    setSelectedIds([]);
    setSearchQuery('');
    onClose();
  };

  // Check if objective is already linked
  const isAlreadyLinked = (masterObjId: string) => {
    return currentObjectiveIds.some(id => id.includes(masterObjId));
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Link2 className="h-5 w-5" style={{ color: '#742774' }} />
            Link Strategic Objectives
          </DialogTitle>
          <DialogDescription>
            Select organization-wide objectives to link to this business case
          </DialogDescription>
        </DialogHeader>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search objectives by name, statement, ID, or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-slate-50 border-slate-300"
          />
        </div>

        {/* Objectives List */}
        <ScrollArea className="flex-1 -mx-6 px-6">
          <div className="space-y-3 pr-4">
            {filteredObjectives.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <Target className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>No objectives found matching your search</p>
              </div>
            ) : (
              filteredObjectives.map(objective => {
                const alreadyLinked = isAlreadyLinked(objective.id);
                const isSelected = selectedIds.includes(objective.id);
                
                return (
                  <div
                    key={objective.id}
                    className={`border rounded-lg p-4 transition-all ${
                      isSelected
                        ? 'border-[#742774] bg-purple-50'
                        : alreadyLinked
                        ? 'border-slate-200 bg-slate-50 opacity-60'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={isSelected}
                        disabled={alreadyLinked}
                        onCheckedChange={() => handleToggleObjective(objective.id)}
                        className="mt-1"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-xs font-mono bg-slate-50">
                                {objective.objectiveIdentifier}
                              </Badge>
                              {alreadyLinked && (
                                <Badge variant="outline" className="text-xs">
                                  Already Linked
                                </Badge>
                              )}
                            </div>
                            <h4 className="font-medium text-slate-900">
                              {objective.name}
                            </h4>
                            <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                              {objective.statement}
                            </p>
                          </div>
                          
                          <Badge
                            variant="outline"
                            className={
                              objective.status === 'Active'
                                ? 'bg-green-50 text-green-700 border-green-200'
                                : objective.status === 'Done'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : objective.status === 'Paused'
                                ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                                : objective.status === 'Archived'
                                ? 'bg-slate-50 text-slate-700 border-slate-200'
                                : 'bg-purple-50 text-purple-700 border-purple-200'
                            }
                          >
                            {objective.status}
                          </Badge>
                        </div>
                        
                        {objective.notes && (
                          <div className="text-xs text-slate-600 mt-2">
                            <span className="font-medium text-slate-700">Notes:</span>{' '}
                            {objective.notes.substring(0, 120)}
                            {objective.notes.length > 120 && '...'}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>

        <DialogFooter className="border-t pt-4 mt-4">
          <div className="flex items-center justify-between w-full">
            <p className="text-sm text-slate-600">
              {selectedIds.length} objective{selectedIds.length !== 1 ? 's' : ''} selected
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleLinkSelected}
                disabled={selectedIds.length === 0}
                style={{ backgroundColor: '#742774' }}
              >
                <Link2 className="h-4 w-4 mr-1.5" />
                Link Selected ({selectedIds.length})
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
