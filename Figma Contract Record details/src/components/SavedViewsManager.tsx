import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { BookmarkPlus, Bookmark, Share2, Trash2, Eye } from 'lucide-react';
import { ColumnConfig } from './ColumnsModal';
import { FilterState } from './FilterSidebar';
import { cn } from './ui/utils';

export interface SavedView {
  id: string;
  name: string;
  description?: string;
  columns: ColumnConfig[];
  filters: FilterState;
  sortField: string | null;
  sortDirection: 'asc' | 'desc';
  groupBy: string | null;
  isShared: boolean;
  createdBy: string;
  createdAt: string;
}

interface SavedViewsManagerProps {
  currentView: {
    columns: ColumnConfig[];
    filters: FilterState;
    sortField: string | null;
    sortDirection: 'asc' | 'desc';
    groupBy: string | null;
  };
  onLoadView: (view: SavedView) => void;
}

export function SavedViewsManager({ currentView, onLoadView }: SavedViewsManagerProps) {
  const [open, setOpen] = useState(false);
  const [savedViews, setSavedViews] = useState<SavedView[]>([]);
  const [newViewName, setNewViewName] = useState('');
  const [newViewDescription, setNewViewDescription] = useState('');

  // Load saved views from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('alignx-saved-views');
    if (stored) {
      setSavedViews(JSON.parse(stored));
    } else {
      // Create default views
      const defaultViews: SavedView[] = [
        {
          id: 'default-1',
          name: 'All Business Cases',
          description: 'Default view with all columns',
          ...currentView,
          isShared: false,
          createdBy: 'System',
          createdAt: new Date().toISOString(),
        },
        {
          id: 'default-2',
          name: 'Financial Overview',
          description: 'Focus on financial metrics',
          ...currentView,
          columns: currentView.columns.map(col => ({
            ...col,
            visible: ['selection', 'id', 'title', 'status', 'capexTotal', 'opexTotal', 'npv', 'roiPercent', 'paybackMonths', 'financialMetrics'].includes(col.id)
          })),
          isShared: true,
          createdBy: 'System',
          createdAt: new Date().toISOString(),
        },
        {
          id: 'default-3',
          name: 'Portfolio Planning',
          description: 'Portfolio and program view',
          ...currentView,
          columns: currentView.columns.map(col => ({
            ...col,
            visible: ['selection', 'id', 'title', 'status', 'stage', 'portfolioProgram', 'sponsor', 'plannedStartDate', 'plannedEndDate'].includes(col.id)
          })),
          isShared: true,
          createdBy: 'System',
          createdAt: new Date().toISOString(),
        },
      ];
      setSavedViews(defaultViews);
      localStorage.setItem('alignx-saved-views', JSON.stringify(defaultViews));
    }
  }, []);

  const handleSaveCurrentView = () => {
    if (!newViewName.trim()) return;

    const newView: SavedView = {
      id: `view-${Date.now()}`,
      name: newViewName.trim(),
      description: newViewDescription.trim() || undefined,
      ...currentView,
      isShared: false,
      createdBy: 'Current User',
      createdAt: new Date().toISOString(),
    };

    const updated = [...savedViews, newView];
    setSavedViews(updated);
    localStorage.setItem('alignx-saved-views', JSON.stringify(updated));
    setNewViewName('');
    setNewViewDescription('');
  };

  const handleDeleteView = (viewId: string) => {
    const updated = savedViews.filter(v => v.id !== viewId && !v.id.startsWith('default-'));
    setSavedViews(updated);
    localStorage.setItem('alignx-saved-views', JSON.stringify(updated));
  };

  const handleShareView = (viewId: string) => {
    const updated = savedViews.map(v => 
      v.id === viewId ? { ...v, isShared: !v.isShared } : v
    );
    setSavedViews(updated);
    localStorage.setItem('alignx-saved-views', JSON.stringify(updated));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 h-9">
          <Bookmark className="h-3.5 w-3.5" />
          Views
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Saved Views</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-6">
          {/* Save Current View */}
          <div className="space-y-3">
            <h4 className="text-sm">Save Current View</h4>
            <div className="space-y-3">
              <div>
                <Label htmlFor="view-name">View Name</Label>
                <Input
                  id="view-name"
                  placeholder="e.g., Q1 Portfolio Review"
                  value={newViewName}
                  onChange={(e) => setNewViewName(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="view-description">Description (Optional)</Label>
                <Input
                  id="view-description"
                  placeholder="Brief description of this view..."
                  value={newViewDescription}
                  onChange={(e) => setNewViewDescription(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <Button
                onClick={handleSaveCurrentView}
                disabled={!newViewName.trim()}
                className="w-full"
                style={{ backgroundColor: '#742774' }}
              >
                <BookmarkPlus className="h-4 w-4 mr-2" />
                Save Current View
              </Button>
            </div>
          </div>

          <Separator />

          {/* Saved Views List */}
          <div className="space-y-3">
            <h4 className="text-sm">Your Saved Views ({savedViews.length})</h4>
            <div className="space-y-2">
              {savedViews.map((view) => (
                <div
                  key={view.id}
                  className="border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h5 className="font-medium">{view.name}</h5>
                        {view.isShared && (
                          <Badge variant="secondary" className="text-xs">
                            <Share2 className="h-3 w-3 mr-1" />
                            Shared
                          </Badge>
                        )}
                        {view.id.startsWith('default-') && (
                          <Badge variant="outline" className="text-xs">System</Badge>
                        )}
                      </div>
                      {view.description && (
                        <p className="text-sm text-slate-600 mb-2">{view.description}</p>
                      )}
                      <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                        <span>{view.columns.filter(c => c.visible).length} columns</span>
                        <span>•</span>
                        <span>
                          {Object.values(view.filters).reduce((sum, arr) => sum + arr.length, 0)} filters
                        </span>
                        {view.sortField && (
                          <>
                            <span>•</span>
                            <span>Sorted by {view.sortField}</span>
                          </>
                        )}
                        {view.groupBy && (
                          <>
                            <span>•</span>
                            <span>Grouped by {view.groupBy}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          onLoadView(view);
                          setOpen(false);
                        }}
                        className="h-8"
                      >
                        <Eye className="h-3.5 w-3.5 mr-1" />
                        Load
                      </Button>
                      {!view.id.startsWith('default-') && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleShareView(view.id)}
                            className="h-8"
                          >
                            <Share2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteView(view.id)}
                            className="h-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
