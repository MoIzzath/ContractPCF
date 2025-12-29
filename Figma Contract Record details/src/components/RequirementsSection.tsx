import { useState, useMemo } from 'react';
import { BusinessCase } from '../types/business-case';
import { Requirement, REQUIREMENT_TYPES, PRIORITIES, STATUSES } from '../types/requirements';
import { requirementsData } from '../data/requirements-data';
import { RequirementsEditPanel } from './RequirementsEditPanel';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Plus, Search, Filter, ArrowUpDown, Sparkles, X, FileCheck, ExternalLink, TrendingUp } from 'lucide-react';
import { cn } from './ui/utils';

interface RequirementsSectionProps {
  businessCase: BusinessCase;
  onUpdateBusinessCase: (businessCase: BusinessCase) => void;
}

// Priority colors matching MoSCoW priority styling
const priorityColors = {
  'Must': {
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-300',
    dot: 'bg-red-500'
  },
  'Should': {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-300',
    dot: 'bg-amber-500'
  },
  'Could': {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-300',
    dot: 'bg-green-500'
  },
  "Won't": {
    bg: 'bg-slate-50',
    text: 'text-slate-700',
    border: 'border-slate-300',
    dot: 'bg-slate-500'
  }
};

const statusColors = {
  'Draft': 'bg-slate-100 text-slate-700 border-slate-300',
  'In Review': 'bg-blue-100 text-blue-700 border-blue-300',
  'Approved': 'bg-green-100 text-green-700 border-green-300',
  'Deprecated': 'bg-red-100 text-red-700 border-red-300'
};

const typeColors = {
  'Stakeholder': 'bg-purple-100 text-purple-700 border-purple-300',
  'Functional': 'bg-blue-100 text-blue-700 border-blue-300',
  'Non-Functional': 'bg-teal-100 text-teal-700 border-teal-300',
  'Interface': 'bg-orange-100 text-orange-700 border-orange-300',
  'Regulatory': 'bg-red-100 text-red-700 border-red-300',
  'Constraint': 'bg-amber-100 text-amber-700 border-amber-300',
  'Business': 'bg-indigo-100 text-indigo-700 border-indigo-300'
};

export function RequirementsSection({ businessCase, onUpdateBusinessCase }: RequirementsSectionProps) {
  // For demo purposes, use sample requirements data
  const [requirements, setRequirements] = useState<Requirement[]>(requirementsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [sortField, setSortField] = useState<string>('id');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [selectedRequirement, setSelectedRequirement] = useState<Requirement | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Filter and sort requirements
  const filteredRequirements = useMemo(() => {
    let filtered = requirements.filter(req => {
      const matchesSearch = 
        req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (req.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.owner.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = filterType === 'all' || req.type === filterType;
      const matchesStatus = filterStatus === 'all' || req.status === filterStatus;
      const matchesPriority = filterPriority === 'all' || req.priority === filterPriority;

      return matchesSearch && matchesType && matchesStatus && matchesPriority;
    });

    // Apply sorting
    filtered.sort((a, b) => {
      let aVal: any = a[sortField as keyof Requirement];
      let bVal: any = b[sortField as keyof Requirement];

      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [requirements, searchTerm, filterType, filterStatus, filterPriority, sortField, sortDirection]);

  // Calculate summary stats
  const summaryStats = useMemo(() => {
    const byPriority = {
      'Must': requirements.filter(r => r.priority === 'Must').length,
      'Should': requirements.filter(r => r.priority === 'Should').length,
      'Could': requirements.filter(r => r.priority === 'Could').length,
      "Won't": requirements.filter(r => r.priority === "Won't").length,
    };
    const byStatus = {
      'Draft': requirements.filter(r => r.status === 'Draft').length,
      'In Review': requirements.filter(r => r.status === 'In Review').length,
      'Approved': requirements.filter(r => r.status === 'Approved').length,
      'Deprecated': requirements.filter(r => r.status === 'Deprecated').length,
    };
    return { byPriority, byStatus };
  }, [requirements]);

  // Get top 5 priority requirements
  const topRequirements = useMemo(() => {
    return requirements
      .filter(r => r.priority === 'Must')
      .slice(0, 5);
  }, [requirements]);

  const handleAddRequirement = () => {
    const newReq: Requirement = {
      id: `REQ-${Date.now()}`,
      title: '',
      type: 'Functional',
      status: 'Draft',
      priority: 'Must',
      module: businessCase.portfolio || 'General',
      owner: '',
      rationale: '',
      acceptanceCriteria: '',
      source: '',
      release: 'Q1 2025',
      description: '',
      complexity: 'Medium',
      tags: []
    };
    setSelectedRequirement(newReq);
    setIsPanelOpen(true);
  };

  const handleEditRequirement = (req: Requirement) => {
    setSelectedRequirement(req);
    setIsPanelOpen(true);
  };

  const handleSaveRequirement = (req: Requirement) => {
    setRequirements(prev => {
      const existing = prev.find(r => r.id === req.id);
      if (existing) {
        return prev.map(r => r.id === req.id ? req : r);
      } else {
        return [...prev, req];
      }
    });
    setIsPanelOpen(false);
    setSelectedRequirement(null);
  };

  const handleDeleteRequirement = (reqId: string) => {
    setRequirements(prev => prev.filter(r => r.id !== reqId));
    setIsPanelOpen(false);
    setSelectedRequirement(null);
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const activeFilterCount = [filterType, filterStatus, filterPriority].filter(f => f !== 'all').length;

  return (
    <>
      {/* Summary View */}
      <div className="border-t border-slate-200">
        <div className="px-6 py-4 space-y-3">
          {/* Header with summary text */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <div>
              <p className="text-xs text-slate-600">
                <span className="font-semibold text-slate-900">{requirements.length}</span> total • 
                <span className="font-semibold text-red-700 ml-1">{summaryStats.byPriority.Must}</span> Must Have • 
                <span className="font-semibold text-green-700 ml-1">{summaryStats.byStatus.Approved}</span> Approved • 
                <span className="font-semibold text-blue-700 ml-1">{summaryStats.byStatus['In Review']}</span> In Review
              </p>
            </div>
            <Button
              onClick={handleAddRequirement}
              size="sm"
              className="gap-2 text-white h-7 text-xs"
              style={{ backgroundColor: '#742774' }}
            >
              <Plus className="h-3 w-3" />
              Add Requirement
            </Button>
          </div>

          {/* Requirements List */}
          {requirements.length > 0 ? (
            <div className="space-y-1.5">
              {requirements.map((req) => (
                <div
                  key={req.id}
                  onClick={() => handleEditRequirement(req)}
                  className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 hover:border-teal-300 hover:bg-teal-50/30 cursor-pointer transition-all group"
                >
                  <code className="text-[11px] font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded shrink-0">
                    {req.id}
                  </code>
                  <Badge variant="outline" className={cn("text-[10px] shrink-0", typeColors[req.type])}>
                    {req.type}
                  </Badge>
                  <p className="text-xs font-medium text-slate-900 group-hover:text-teal-900 flex-1 min-w-0 truncate">
                    {req.title}
                  </p>
                  {req.owner && (
                    <span className="text-[11px] text-slate-500 shrink-0">
                      {req.owner}
                    </span>
                  )}
                  <Badge variant="outline" className={cn("text-[10px] shrink-0", statusColors[req.status])}>
                    {req.status}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={cn(
                      "text-[10px] shrink-0",
                      priorityColors[req.priority].bg,
                      priorityColors[req.priority].text,
                      priorityColors[req.priority].border
                    )}
                  >
                    {req.priority}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200">
              <FileCheck className="h-8 w-8 mx-auto mb-2 text-slate-300" />
              <p className="text-sm text-slate-600">No requirements defined yet</p>
              <Button
                onClick={handleAddRequirement}
                size="sm"
                className="mt-3 gap-2 text-white"
                style={{ backgroundColor: '#742774' }}
              >
                <Plus className="h-4 w-4" />
                Add First Requirement
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Full Requirements Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-[95vw] w-[1400px] h-[90vh] p-0 gap-0">
          <DialogHeader className="px-6 py-4 border-b border-slate-200">
            <DialogTitle className="text-xl">Requirements Register</DialogTitle>
            <DialogDescription className="text-sm text-slate-500">
              Manage and track all requirements for your project.
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col h-[calc(90vh-80px)] overflow-hidden">
            {/* Control Bar */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 flex-shrink-0">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3 flex-1">
                  {/* Search */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search requirements by ID, title, owner..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-10 bg-[#F3F3F5] border-slate-300"
                    />
                    {searchTerm && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSearchTerm('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>

                  {/* Filters */}
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-slate-500" />
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-[140px] h-9 bg-white border-slate-300">
                        <SelectValue placeholder="All Types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {REQUIREMENT_TYPES.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-[130px] h-9 bg-white border-slate-300">
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        {STATUSES.map(status => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select value={filterPriority} onValueChange={setFilterPriority}>
                      <SelectTrigger className="w-[130px] h-9 bg-white border-slate-300">
                        <SelectValue placeholder="All Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Priority</SelectItem>
                        {PRIORITIES.map(priority => (
                          <SelectItem key={priority} value={priority}>{priority}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {activeFilterCount > 0 && (
                      <Badge variant="outline" className="bg-[#742774] text-white border-[#742774]">
                        {activeFilterCount} active
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 h-9"
                    style={{ borderColor: '#742774', color: '#742774' }}
                  >
                    <Sparkles className="h-4 w-4" />
                    Form Assist
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleAddRequirement}
                    className="gap-2 h-9 text-white"
                    style={{ backgroundColor: '#742774' }}
                  >
                    <Plus className="h-4 w-4" />
                    Add Requirement
                  </Button>
                </div>
              </div>

              {/* Results Summary */}
              <div className="text-sm text-slate-600">
                Showing <span className="font-semibold text-slate-900">{filteredRequirements.length}</span> of{' '}
                <span className="font-semibold text-slate-900">{requirements.length}</span> requirements
              </div>
            </div>

            {/* Requirements Grid */}
            <div className="flex-1 overflow-auto px-6 py-4 bg-[#FAFBFC]">
              <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="sticky top-0 z-10">
                      <tr className="border-b border-slate-200 bg-slate-50">
                        <th 
                          className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                          onClick={() => handleSort('id')}
                        >
                          <div className="flex items-center gap-2">
                            ID
                            {sortField === 'id' && (
                              <ArrowUpDown className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                          onClick={() => handleSort('title')}
                        >
                          <div className="flex items-center gap-2">
                            Title
                            {sortField === 'title' && (
                              <ArrowUpDown className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                          onClick={() => handleSort('type')}
                        >
                          <div className="flex items-center gap-2">
                            Type
                            {sortField === 'type' && (
                              <ArrowUpDown className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                          onClick={() => handleSort('priority')}
                        >
                          <div className="flex items-center gap-2">
                            Priority
                            {sortField === 'priority' && (
                              <ArrowUpDown className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                          onClick={() => handleSort('status')}
                        >
                          <div className="flex items-center gap-2">
                            Status
                            {sortField === 'status' && (
                              <ArrowUpDown className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors"
                          onClick={() => handleSort('owner')}
                        >
                          <div className="flex items-center gap-2">
                            Owner
                            {sortField === 'owner' && (
                              <ArrowUpDown className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-100">
                      {filteredRequirements.map((req) => (
                        <tr
                          key={req.id}
                          onClick={() => handleEditRequirement(req)}
                          className="hover:bg-slate-50 cursor-pointer transition-colors group"
                        >
                          <td className="px-4 py-3 whitespace-nowrap">
                            <code className="text-xs font-mono text-slate-900 bg-slate-100 px-2 py-1 rounded group-hover:bg-slate-200">
                              {req.id}
                            </code>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm text-slate-900 font-medium max-w-md">
                              {req.title}
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <Badge variant="outline" className={cn("text-xs", typeColors[req.type])}>
                              {req.type.charAt(0) + req.type.slice(1).toLowerCase()}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <div 
                                className={cn("h-2 w-2 rounded-full", priorityColors[req.priority].dot)}
                              />
                              <Badge 
                                variant="outline" 
                                className={cn(
                                  "text-xs",
                                  priorityColors[req.priority].bg,
                                  priorityColors[req.priority].text,
                                  priorityColors[req.priority].border
                                )}
                              >
                                {req.priority}
                              </Badge>
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <Badge variant="outline" className={cn("text-xs", statusColors[req.status])}>
                              {req.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm text-slate-700 truncate max-w-[160px]">
                              {req.owner}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredRequirements.length === 0 && (
                    <div className="text-center py-12 text-slate-500">
                      <Search className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                      <p className="font-medium">No requirements found</p>
                      <p className="text-sm mt-1">Try adjusting your search or filters</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Requirements Edit Panel */}
      <RequirementsEditPanel
        requirement={selectedRequirement}
        isOpen={isPanelOpen}
        onClose={() => {
          setIsPanelOpen(false);
          setSelectedRequirement(null);
        }}
        onSave={handleSaveRequirement}
        onDelete={handleDeleteRequirement}
      />
    </>
  );
}