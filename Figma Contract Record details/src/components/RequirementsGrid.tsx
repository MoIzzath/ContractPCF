import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { BusinessCase, BUSINESS_CASE_TYPES } from '../types/business-case';
import { Requirement } from '../types/requirements';
import { RequirementSidePanel } from './RequirementSidePanel';
import { BulkEditDrawer } from './BulkEditDrawer';
import { FilterSidebar, FilterState } from './FilterSidebar';
import { AIQualityCheckModal } from './AIQualityCheckModal';
import { RiskBadge } from './RiskBadge';
import { BusinessCaseBoardView } from './BusinessCaseBoardView';
import { ColumnsModal, ColumnConfig } from './ColumnsModal';
import { SavedViewsManager, SavedView } from './SavedViewsManager';
import { PeekDrawer } from './PeekDrawer';
import { RowActionsMenu } from './RowActionsMenu';
import { InlineTagsEditor } from './InlineTagsEditor';
import { SortGroupMenu, SortConfig } from './SortGroupMenu';
import { DecisionDueCell } from './DecisionDueCell';
import { BenefitsProgressBar } from './BenefitsProgressBar';
import { RiskCell } from './RiskCell';
import { QCIssuesCell } from './QCIssuesCell';
import { Search, Download, Plus, Edit2, X, SlidersHorizontal, Sparkles, LayoutGrid, Columns3, Table, ArrowUp, ArrowDown, ArrowUpDown, AlignJustify, AlignCenter, Lock, Command } from 'lucide-react';
import { cn } from './ui/utils';
import { Avatar, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './ui/sonner';

interface RequirementsGridProps {
  requirements: (Requirement | BusinessCase)[];
  onUpdateRequirement: (requirement: Requirement | BusinessCase) => void;
  onAddRequirement: () => void;
  onOpenFullScreen?: (businessCase: BusinessCase) => void;
  onQuickView?: (businessCase: BusinessCase) => void;
}

type ViewMode = 'grid' | 'board';

const statusColors: Record<string, string> = {
  'Draft': 'bg-slate-100 text-slate-700 border-slate-300',
  'In Review': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Approved': 'bg-green-100 text-green-700 border-green-300',
  'On Hold': 'bg-orange-100 text-orange-700 border-orange-300',
  'Rejected': 'bg-red-100 text-red-700 border-red-300',
  'Closed': 'bg-blue-100 text-blue-700 border-blue-300',
};

const stageColors: Record<string, string> = {
  'Idea': 'bg-purple-100 text-purple-700 border-purple-300',
  'Initiate': 'bg-blue-100 text-blue-700 border-blue-300',
  'Assess': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Decide': 'bg-orange-100 text-orange-700 border-orange-300',
  'Post-Review': 'bg-green-100 text-green-700 border-green-300',
};

const priorityColors: Record<string, string> = {
  'Must': '#dc2626',
  'Should': '#f97316',
  'Could': '#3b82f6',
  "Won't": '#64748b',
};

const confidenceColors: Record<string, string> = {
  'Low': 'bg-red-100 text-red-700 border-red-300',
  'Medium': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'High': 'bg-green-100 text-green-700 border-green-300',
};

const typeColors: Record<string, string> = {
  'Infrastructure': 'bg-purple-100 text-purple-700 border-purple-300',
  'Platform': 'bg-blue-100 text-blue-700 border-blue-300',
  'Application': 'bg-green-100 text-green-700 border-green-300',
  'Process': 'bg-orange-100 text-orange-700 border-orange-300',
  'Service': 'bg-cyan-100 text-cyan-700 border-cyan-300',
};

const categoryColors: Record<string, string> = {
  'Standard': 'bg-green-100 text-green-700 border-green-300',
  'Substantial': 'bg-orange-100 text-orange-700 border-orange-300',
  'Major': 'bg-red-100 text-red-700 border-red-300',
};

const riskRatingColors: Record<string, string> = {
  'Low': 'bg-green-100 text-green-700 border-green-300',
  'Medium': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'High': 'bg-orange-100 text-orange-700 border-orange-300',
  'Critical': 'bg-red-100 text-red-700 border-red-300',
};

const defaultColumns: ColumnConfig[] = [
  { id: 'selection', label: 'Selection', required: true, visible: true },
  { id: 'id', label: 'BC-ID', required: true, visible: true },
  { id: 'title', label: 'Title', required: true, visible: true },
  { id: 'stageStatus', label: 'Stage / Status', required: false, visible: true },
  { id: 'decisionDue', label: 'Decision Due', required: false, visible: true },
  { id: 'lead', label: 'Owner', required: false, visible: true },
  { id: 'sponsor', label: 'Sponsor', required: false, visible: true },
  { id: 'totalInvestment', label: 'Investment', required: false, visible: true },
  { id: 'npv', label: 'NPV', required: false, visible: true },
  { id: 'roiPercent', label: 'ROI %', required: false, visible: true },
  { id: 'paybackMonths', label: 'Payback', required: false, visible: true },
  { id: 'benefitsProgress', label: 'Benefits (Plan/Actual)', required: false, visible: true },
  { id: 'riskSummary', label: 'Risk', required: false, visible: true },
  { id: 'qcIssues', label: 'QC Issues', required: false, visible: true },
  { id: 'actions', label: 'Actions', required: true, visible: true },
  
  // Hidden by default
  { id: 'estimatedEffort', label: 'Effort (Days)', required: false, visible: false },
  { id: 'capexTotal', label: 'Capital', required: false, visible: false },
  { id: 'opexTotal', label: 'Operating', required: false, visible: false },
  { id: 'benefitPlannedTotal', label: 'Benefit Plan', required: false, visible: false },
  { id: 'npv', label: 'NPV', required: false, visible: false },
  { id: 'roiPercent', label: 'ROI %', required: false, visible: false },
  { id: 'paybackMonths', label: 'Payback', required: false, visible: false },
  
  // Strategic Context (hidden by default)
  { id: 'background', label: 'Background', required: false, visible: false },
  { id: 'purpose', label: 'Purpose', required: false, visible: false },
  { id: 'keyChallenges', label: 'Key Challenges', required: false, visible: false },
  { id: 'recommendedOptionSummary', label: 'Recommended Option', required: false, visible: false },
  { id: 'expectedOutcomes', label: 'Expected Outcomes', required: false, visible: false },
  { id: 'benefitActualTotal', label: 'Benefit Actual', required: false, visible: false },
  { id: 'notes', label: 'Notes', required: false, visible: false },
  
  // Legacy fields (hidden by default for compatibility)
  { id: 'sponsor', label: 'Sponsor', required: false, visible: false },
  { id: 'lead', label: 'Lead', required: false, visible: false },
  { id: 'orgScope', label: 'Org Scope', required: false, visible: false },
  { id: 'category', label: 'Category', required: false, visible: false },
  { id: 'type', label: 'Type', required: false, visible: false },
  { id: 'riskRating', label: 'Risk Rating', required: false, visible: false },
];

export function RequirementsGrid({
  requirements,
  onUpdateRequirement,
  onAddRequirement,
  onOpenFullScreen,
  onQuickView
}: RequirementsGridProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    modules: [],
    types: [],
    statuses: [],
    stages: [],
    categories: [],
    riskRatings: [],
    confidence: [],
    priorities: [],
    regulatory: [],
    portfolios: [],
    programs: [],
    sponsors: [],
    leads: [],
    releases: [],
    owners: []
  });
  const [selectedReq, setSelectedReq] = useState<Requirement | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [peekDrawerOpen, setPeekDrawerOpen] = useState(false);
  const [peekCase, setPeekCase] = useState<BusinessCase | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkEditOpen, setBulkEditOpen] = useState(false);
  const [qualityCheckOpen, setQualityCheckOpen] = useState(false);
  const [columnsModalOpen, setColumnsModalOpen] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState<ColumnConfig[]>(defaultColumns);
  const [sortFields, setSortFields] = useState<SortConfig[]>([]);
  const [groupBy, setGroupBy] = useState<string | null>(null);
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');
  const [focusedRowIndex, setFocusedRowIndex] = useState<number>(-1);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({
    selection: 50,
    id: 180,
    title: 320,
    status: 140,
    stage: 160,
    priority: 140,
    confidenceLevel: 140,
    sponsor: 220,
    portfolioProgram: 240,
    plannedStartDate: 140,
    plannedEndDate: 140,
    totalInvestment: 180,
    financialMetrics: 220,
    actions: 80,
    estimatedEffort: 140,
    capexTotal: 160,
    opexTotal: 160,
    benefitPlannedTotal: 180,
    npv: 160,
    roiPercent: 120,
    paybackMonths: 140,
    background: 400,
    purpose: 400,
    keyChallenges: 400,
    recommendedOptionSummary: 400,
    expectedOutcomes: 400,
    benefitActualTotal: 180,
    notes: 380,
    lead: 220,
    orgScope: 180,
    category: 140,
    type: 150,
    riskRating: 130,
    tags: 200,
  });
  const [resizing, setResizing] = useState<{ columnId: string; startX: number; startWidth: number } | null>(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [infiniteScroll, setInfiniteScroll] = useState(false);

  // Extract unique values for filters
  const orgScopes = useMemo(() => {
    return Array.from(new Set(requirements.map(r => (r as BusinessCase).orgScope || '').filter(Boolean))).sort();
  }, [requirements]);

  const portfolios = useMemo(() => {
    return Array.from(new Set(requirements.map(r => (r as BusinessCase).portfolio || '').filter(Boolean))).sort();
  }, [requirements]);

  const programs = useMemo(() => {
    return Array.from(new Set(requirements.map(r => (r as BusinessCase).program || '').filter(Boolean))).sort();
  }, [requirements]);

  const sponsors = useMemo(() => {
    return Array.from(new Set(requirements.map(r => (r as BusinessCase).sponsor || '').filter(Boolean))).sort();
  }, [requirements]);

  const leads = useMemo(() => {
    return Array.from(new Set(requirements.map(r => (r as BusinessCase).lead || '').filter(Boolean))).sort();
  }, [requirements]);

  // Filtered requirements
  const filteredRequirements = useMemo(() => {
    return requirements.filter((req) => {
      const bc = req as BusinessCase;
      const matchesSearch =
        bc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (bc.sponsor || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (bc.lead || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesOrgScope = filters.modules.length === 0 || filters.modules.includes(bc.orgScope || '');
      const matchesType = filters.types.length === 0 || filters.types.includes(bc.type);
      const matchesStatus = filters.statuses.length === 0 || filters.statuses.includes(bc.status);
      const matchesStage = filters.stages.length === 0 || filters.stages.includes(bc.stage);
      const matchesCategory = filters.categories.length === 0 || filters.categories.includes(bc.category || '');
      const matchesRiskRating = filters.riskRatings.length === 0 || filters.riskRatings.includes(bc.riskRating || '');
      const matchesConfidence = filters.confidence.length === 0 || filters.confidence.includes(bc.confidenceLevel);
      const matchesPriority = filters.priorities.length === 0 || filters.priorities.includes(bc.priority);
      const matchesRegulatory = filters.regulatory.length === 0 || 
        filters.regulatory.includes(bc.regulatory ? 'Yes' : 'No');
      const matchesPortfolio = filters.portfolios.length === 0 || filters.portfolios.includes(bc.portfolio || '');
      const matchesProgram = filters.programs.length === 0 || filters.programs.includes(bc.program || '');
      const matchesSponsor = filters.sponsors.length === 0 || filters.sponsors.includes(bc.sponsor || '');
      const matchesLead = filters.leads.length === 0 || filters.leads.includes(bc.lead || '');

      return matchesSearch && matchesOrgScope && matchesType && matchesStatus && 
        matchesStage && matchesCategory && matchesRiskRating && matchesConfidence && matchesPriority && matchesRegulatory && matchesPortfolio && matchesProgram &&
        matchesSponsor && matchesLead;
    });
  }, [requirements, searchTerm, filters]);

  // Apply multi-column sorting
  const sortedRequirements = useMemo(() => {
    if (sortFields.length === 0) return filteredRequirements;

    return [...filteredRequirements].sort((a, b) => {
      for (const { field, direction } of sortFields) {
        let aValue: any = a[field as keyof Requirement];
        let bValue: any = b[field as keyof Requirement];

        // Handle null/undefined values
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        // Convert to appropriate types for comparison
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          const comparison = aValue - bValue;
          if (comparison !== 0) {
            return direction === 'asc' ? comparison : -comparison;
          }
        } else {
          aValue = String(aValue).toLowerCase();
          bValue = String(bValue).toLowerCase();
          const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
          if (comparison !== 0) {
            return direction === 'asc' ? comparison : -comparison;
          }
        }
      }
      return 0;
    });
  }, [filteredRequirements, sortFields]);

  // Apply pagination
  const paginatedRequirements = useMemo(() => {
    if (infiniteScroll) return sortedRequirements;
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedRequirements.slice(startIndex, endIndex);
  }, [sortedRequirements, currentPage, pageSize, infiniteScroll]);

  const totalPages = Math.ceil(sortedRequirements.length / pageSize);

  // Apply grouping
  const groupedRequirements = useMemo(() => {
    if (!groupBy) return null;

    const groups = new Map<string, BusinessCase[]>();
    sortedRequirements.forEach((req) => {
      const bc = req as BusinessCase;
      const groupValue = bc[groupBy as keyof BusinessCase]?.toString() || 'Unassigned';
      if (!groups.has(groupValue)) {
        groups.set(groupValue, []);
      }
      groups.get(groupValue)!.push(bc);
    });
    return groups;
  }, [sortedRequirements, groupBy]);

  // Reset to page 1 when filters or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K to focus search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      // Don't handle navigation if focused on input
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      // Arrow navigation
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedRowIndex((prev) => Math.min(paginatedRequirements.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedRowIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter' && focusedRowIndex >= 0) {
        e.preventDefault();
        const req = paginatedRequirements[focusedRowIndex];
        if (req) {
          handleRowClick(req);
        }
      } else if (e.key === 'Escape') {
        setPanelOpen(false);
        setPeekDrawerOpen(false);
        setFocusedRowIndex(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paginatedRequirements, focusedRowIndex]);

  const handleSort = (field: string) => {
    const existing = sortFields.find(s => s.field === field);
    if (existing) {
      // Toggle direction of existing sort
      setSortFields(sortFields.map(s =>
        s.field === field ? { ...s, direction: s.direction === 'asc' ? 'desc' : 'asc' } : s
      ));
    } else {
      // Add as primary sort (clear others for single-column click)
      setSortFields([{ field, direction: 'asc' }]);
    }
  };

  const handlePeekBusinessCase = useCallback((businessCase: BusinessCase) => {
    setPeekCase(businessCase);
    setPeekDrawerOpen(true);
    setPanelOpen(false);
  }, []);

  const handleDuplicateBusinessCase = useCallback((businessCase: BusinessCase) => {
    const newCase: BusinessCase = {
      ...businessCase,
      id: `BC-COPY-${Date.now()}-v1.0.0`,
      title: `${businessCase.title} (Copy)`,
      status: 'Draft',
    };
    onUpdateRequirement(newCase);
  }, [onUpdateRequirement]);

  const handleLoadSavedView = useCallback((view: SavedView) => {
    setVisibleColumns(view.columns);
    setFilters(view.filters);
    setSortFields(view.sortField ? [{ field: view.sortField, direction: view.sortDirection }] : []);
    setGroupBy(view.groupBy);
    toast.success(`Loaded view: ${view.name}`);
  }, []);

  const handleTagsUpdate = useCallback((businessCase: BusinessCase, newTags: string[]) => {
    onUpdateRequirement({ ...businessCase, tags: newTags });
  }, [onUpdateRequirement]);

  const handleResizeStart = (e: React.MouseEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setResizing({
      columnId,
      startX: e.clientX,
      startWidth: columnWidths[columnId] || 120,
    });
  };

  const handleResizeMove = (e: MouseEvent) => {
    if (!resizing) return;
    const delta = e.clientX - resizing.startX;
    const newWidth = Math.max(120, resizing.startWidth + delta);
    setColumnWidths(prev => ({
      ...prev,
      [resizing.columnId]: newWidth,
    }));
  };

  const handleResizeEnd = () => {
    setResizing(null);
  };

  // Add event listeners for resize
  useEffect(() => {
    if (resizing) {
      document.addEventListener('mousemove', handleResizeMove);
      document.addEventListener('mouseup', handleResizeEnd);
      return () => {
        document.removeEventListener('mousemove', handleResizeMove);
        document.removeEventListener('mouseup', handleResizeEnd);
      };
    }
  }, [resizing]);

  const handleRowClick = (req: Requirement) => {
    // Use quick view if available, otherwise fall back to old panel
    if (onQuickView) {
      onQuickView(req as BusinessCase);
    } else {
      setSelectedReq(req);
      setPanelOpen(true);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(paginatedRequirements.map(r => r.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedIds(newSelected);
  };

  const handleBulkEdit = () => {
    setBulkEditOpen(true);
  };

  const handleApplyBulkEdit = (updates: Partial<Requirement>) => {
    selectedIds.forEach(id => {
      const req = requirements.find(r => r.id === id);
      if (req) {
        const updated = { ...req };
        
        // Apply updates
        if (updates.status) updated.status = updates.status;
        if (updates.type) updated.type = updates.type;
        if (updates.complexity) updated.complexity = updates.complexity;
        if (updates.module) updated.module = updates.module;
        if (updates.source) updated.source = updates.source;
        if (updates.owner) updated.owner = updates.owner;
        if (updates.release) updated.release = updates.release;
        
        onUpdateRequirement(updated);
      }
    });
    setSelectedIds(new Set());
  };

  const handleExport = () => {
    const csv = [
      ['ID', 'Title', 'Description', 'Type', 'Status', 'Owner', 'Release', 'Source', 'Complexity', 'Risk Score'],
      ...sortedRequirements.map(req => [
        req.id,
        req.title,
        req.description || req.rationale || '',
        req.type,
        req.status,
        req.owner,
        req.release,
        req.source,
        req.complexity || '',
        req.riskScore?.toString() || ''
      ])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `requirements-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const totalActiveFilters = 
    filters.modules.length +
    filters.types.length +
    filters.statuses.length +
    filters.stages.length +
    filters.categories.length +
    filters.riskRatings.length +
    filters.confidence.length +
    filters.priorities.length +
    filters.regulatory.length +
    filters.portfolios.length +
    filters.programs.length +
    filters.sponsors.length +
    filters.leads.length +
    filters.releases.length +
    filters.owners.length;

  const selectedRequirements = requirements.filter(r => selectedIds.has(r.id));
  const allSelected = paginatedRequirements.length > 0 && selectedIds.size === paginatedRequirements.length;

  // Sample quality issues
  const qualityIssues = [
    {
      id: '1',
      requirementId: 'FR-CORE-M-001-v1.0.0',
      type: 'warning' as const,
      category: 'Clarity',
      issue: 'Title contains passive voice',
      suggestion: 'Change "Create user accounts with unique ID and profile" to "User can create accounts with unique ID and profile"'
    },
    {
      id: '2',
      requirementId: 'FR-CORE-M-002-v1.0.0',
      type: 'warning' as const,
      category: 'Testability',
      issue: 'Acceptance criteria lacks measurable thresholds',
      suggestion: 'Add specific validation rules (e.g., "Field validates within 200ms")'
    },
    {
      id: '3',
      requirementId: 'FR-CORE-M-003-v1.0.0',
      type: 'suggestion' as const,
      category: 'Best Practice',
      issue: 'Missing error handling specification',
      suggestion: 'Add acceptance criteria for error scenarios and edge cases'
    }
  ];

  const handleApplyFix = (issueId: string) => {
    console.log('Apply fix for issue:', issueId);
  };

  const handleViewRequirement = (reqId: string) => {
    const req = requirements.find(r => r.id === reqId);
    if (req) {
      setSelectedReq(req);
      setPanelOpen(true);
      setQualityCheckOpen(false);
    }
  };

  const handleDismissIssue = (issueId: string) => {
    console.log('Dismiss issue:', issueId);
  };

  return (
    <div className="flex h-[calc(100vh-96px)]" style={{ cursor: resizing ? 'col-resize' : 'default' }}>
      {/* Left Sidebar */}
      {showFilters && (
        <div style={{ width: '320px', flexShrink: 0 }}>
          <FilterSidebar
            modules={orgScopes}
            portfolios={portfolios}
            programs={programs}
            sponsors={sponsors}
            leads={leads}
            releases={[]}
            owners={[]}
            onFilterChange={setFilters}
            activeFilters={filters}
          />
        </div>
      )}

      {/* Main Content */}
      <div className={cn("flex-1 overflow-auto transition-all duration-300", panelOpen && "mr-[520px]")} style={{ minWidth: '1120px' }}>
        <div className="px-6 py-6 space-y-4">
          <div className="text-sm text-slate-600 mb-4">Enterprise Business Case & Requirements Management Grid</div>
          
          {/* Top Controls */}
          <div className="flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-lg px-5 py-4 shadow-sm">
            <div className="flex items-center gap-3 flex-1 max-w-3xl">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowFilters(!showFilters)}
                className={cn("h-10 w-10", showFilters && "bg-slate-100 border-slate-300")}
              >
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  ref={searchInputRef}
                  placeholder="Search by ID, title, sponsor, or lead... (⌘K)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-10 pl-10 border-slate-200 focus-visible:ring-slate-400"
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
            </div>

            <div className="flex items-center gap-2">
              <SavedViewsManager
                currentView={{
                  columns: visibleColumns,
                  filters,
                  sortField: sortFields[0]?.field || null,
                  sortDirection: sortFields[0]?.direction || 'asc',
                  groupBy,
                }}
                onLoadView={handleLoadSavedView}
              />
              {selectedIds.size > 0 && viewMode === 'grid' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBulkEdit}
                  className="gap-2 h-9"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  Bulk Edit ({selectedIds.size})
                </Button>
              )}
              {viewMode === 'grid' && (
                <>
                  <SortGroupMenu
                    sortFields={sortFields}
                    groupBy={groupBy}
                    onSortChange={setSortFields}
                    onGroupChange={setGroupBy}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDensity(density === 'comfortable' ? 'compact' : 'comfortable')}
                    className="gap-2 h-9"
                    title={density === 'comfortable' ? 'Switch to compact view' : 'Switch to comfortable view'}
                  >
                    {density === 'comfortable' ? (
                      <AlignJustify className="h-3.5 w-3.5" />
                    ) : (
                      <AlignCenter className="h-3.5 w-3.5" />
                    )}
                    {density === 'comfortable' ? 'Comfortable' : 'Compact'}
                  </Button>
                </>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQualityCheckOpen(true)}
                className="gap-2 h-9"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Quality Check
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setColumnsModalOpen(true)}
                className="gap-2 h-9"
              >
                <Columns3 className="h-3.5 w-3.5" />
                Columns
              </Button>
              <Button variant="outline" size="sm" onClick={handleExport} className="gap-2 h-9">
                <Download className="h-3.5 w-3.5" />
                Export
              </Button>
              <Button onClick={onAddRequirement} className="gap-2 h-9" style={{ backgroundColor: '#742774' }}>
                <Plus className="h-4 w-4" />
                New Case
              </Button>
            </div>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="gap-2"
                style={viewMode === 'grid' ? { backgroundColor: '#742774' } : {}}
              >
                <Table className="h-4 w-4" />
                Grid
              </Button>
              <Button
                variant={viewMode === 'board' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('board')}
                className="gap-2"
                style={viewMode === 'board' ? { backgroundColor: '#742774' } : {}}
              >
                <LayoutGrid className="h-4 w-4" />
                Board
              </Button>
            </div>

            {/* Quick Filters & Keyboard Shortcuts */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="h-8 rounded-full text-slate-600 bg-slate-50">
                  <span className="h-2 w-2 rounded-full bg-slate-400 mr-2" />
                  All ({sortedRequirements.length})
                </Button>
                <Button variant="ghost" size="sm" className="h-8 rounded-full" style={{ color: '#742774', backgroundColor: '#F3E5F3' }}>
                  <span className="h-2 w-2 rounded-full mr-2" style={{ backgroundColor: '#742774' }} />
                  Unlinked
                </Button>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <kbd className="px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">⌘K</kbd>
                  Search
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">↑↓</kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">Enter</kbd>
                  Open
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">Esc</kbd>
                  Close
                </span>
              </div>
            </div>
          </div>



          {/* View Content */}
          {viewMode === 'grid' && (
            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto" style={{ maxHeight: 'calc(100vh - 340px)', overflowY: 'auto' }}>
                <div style={{ minWidth: 'max-content', position: 'relative' }}>
                  {/* Grid Header */}
                  <div className="grid gap-5 px-6 bg-slate-50 border-b border-slate-200 sticky top-0 z-20" style={{ 
                    height: '56px',
                    gridTemplateColumns: visibleColumns.filter(c => c.visible).map(c => {
                      return `${columnWidths[c.id] || 140}px`;
                    }).join(' ') 
                  }}>
                {visibleColumns.filter(c => c.visible).map((col, index) => {
                  const isFrozen = index < 2; // First 2 columns are frozen
                  const frozenStyle = isFrozen ? {
                    position: 'sticky' as const,
                    left: index === 0 ? 0 : columnWidths['selection'] + 20, // 20px is the gap
                    zIndex: 30,
                    backgroundColor: '#f8fafc',
                  } : {};

                  if (col.id === 'selection') {
                    return (
                      <div key={col.id} className="flex items-center relative" style={frozenStyle}>
                        <Checkbox
                          checked={allSelected}
                          onCheckedChange={handleSelectAll}
                        />
                        {index < visibleColumns.filter(c => c.visible).length - 1 && (
                          <div
                            className="absolute right-[-8px] top-0 h-full w-1 cursor-col-resize hover:bg-[#742774] transition-colors z-10"
                            onMouseDown={(e) => handleResizeStart(e, col.id)}
                          />
                        )}
                      </div>
                    );
                  }
                  const sortConfig = sortFields.find(s => s.field === col.id);
                  const sortIndex = sortConfig ? sortFields.indexOf(sortConfig) : -1;
                  
                  return (
                    <div key={col.id} className="relative flex items-center" style={frozenStyle}>
                      <button
                        onClick={() => handleSort(col.id)}
                        className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 transition-colors group font-medium text-sm"
                      >
                        {col.label}
                        {sortConfig ? (
                          <span className="flex items-center gap-0.5" style={{ color: '#742774' }}>
                            {sortConfig.direction === 'asc' ? (
                              <ArrowUp className="h-3.5 w-3.5" />
                            ) : (
                              <ArrowDown className="h-3.5 w-3.5" />
                            )}
                            {sortFields.length > 1 && (
                              <span className="text-xs">{sortIndex + 1}</span>
                            )}
                          </span>
                        ) : (
                          <ArrowUpDown className="h-3.5 w-3.5 opacity-0 group-hover:opacity-50" />
                        )}
                      </button>
                      {index < visibleColumns.filter(c => c.visible).length - 1 && (
                        <div
                          className="absolute right-[-8px] top-0 h-full w-1 cursor-col-resize hover:bg-[#742774] transition-colors z-10"
                          onMouseDown={(e) => handleResizeStart(e, col.id)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Grid Body */}
              <div className="divide-y divide-slate-100">
                {paginatedRequirements.length === 0 ? (
                  <div className="px-6 py-16 text-center text-slate-500">
                    No business cases found
                  </div>
                ) : paginatedRequirements.map((req, index) => {
                  const bc = req as BusinessCase;
                  const priorityColor = priorityColors[bc.priority] || '#64748b';
                  
                  return (
                  <div
                    key={req.id}
                    className={cn(
                      'grid gap-5 pl-3 pr-6 cursor-pointer transition-all duration-150 items-center hover:shadow-sm hover:bg-slate-50/50 relative',
                      selectedIds.has(req.id) && 'ring-2 ring-offset-2',
                      focusedRowIndex === index && 'ring-2 ring-blue-500 ring-offset-2'
                    )}
                    style={{
                      height: '64px',
                      gridTemplateColumns: visibleColumns.filter(c => c.visible).map(c => {
                        return `${columnWidths[c.id] || 140}px`;
                      }).join(' '),
                      ...(selectedIds.has(req.id) && { '--tw-ring-color': '#742774' } as any)
                    }}
                    title="Click to view details"
                  >
                    {/* Priority Color Bar */}
                    <div 
                      className="absolute left-0 top-0 bottom-0 w-1 rounded-r" 
                      style={{ backgroundColor: priorityColor }}
                    />
                    
                    {visibleColumns.filter(c => c.visible).map((col, colIndex) => {
                      const isFrozen = colIndex < 2; // First 2 columns are frozen
                      const frozenStyle = isFrozen ? {
                        position: 'sticky' as const,
                        left: colIndex === 0 ? 0 : columnWidths['selection'] + 20,
                        zIndex: 10,
                        backgroundColor: selectedIds.has(req.id) ? '#fefce8' : '#ffffff',
                      } : {};

                      if (col.id === 'selection') {
                        return (
                          <div key={col.id} className="flex items-center" onClick={(e) => e.stopPropagation()} style={frozenStyle}>
                            <Checkbox
                              checked={selectedIds.has(req.id)}
                              onCheckedChange={(checked) => handleSelectRow(req.id, checked as boolean)}
                            />
                          </div>
                        );
                      }
                      if (col.id === 'id') {
                        return (
                          <div key={col.id} onClick={() => handleRowClick(req)} style={frozenStyle}>
                            <Badge variant="outline" className="font-mono text-xs border-slate-300 bg-slate-50 text-slate-700">
                              {req.id}
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'title') {
                        // Highlight search term
                        const highlightText = (text: string) => {
                          if (!searchTerm) return text;
                          const regex = new RegExp(`(${searchTerm})`, 'gi');
                          const parts = text.split(regex);
                          return parts.map((part, i) =>
                            regex.test(part) ? (
                              <mark key={i} className="bg-yellow-200 px-0.5 rounded">{part}</mark>
                            ) : (
                              part
                            )
                          );
                        };

                        return (
                          <div 
                            key={col.id} 
                            className="min-w-0" 
                            onClick={() => handleRowClick(req)}
                          >
                            <div className="line-clamp-1 text-slate-900" style={{ fontWeight: 500, fontSize: '0.9375rem', lineHeight: '1.5' }} title={req.title}>
                              {highlightText(req.title || 'No title')}
                            </div>
                          </div>
                        );
                      }
                      if (col.id === 'stage') {
                        const bc = req as BusinessCase;
                        return (
                          <div key={col.id} className="flex items-center" onClick={() => handleRowClick(req)}>
                            <Badge variant="outline" className={cn('text-xs font-medium', stageColors[bc.stage])}>
                              {bc.stage}
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'priority') {
                        const bc = req as BusinessCase;
                        const priorityColor = priorityColors[bc.priority];
                        return (
                          <div key={col.id} className="flex items-center" onClick={() => handleRowClick(req)}>
                            <Badge 
                              variant="outline" 
                              className="text-xs font-medium border-current"
                              style={{ color: priorityColor, borderColor: priorityColor }}
                            >
                              {bc.priority}
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'sponsor') {
                        const bc = req as BusinessCase;
                        const initials = bc.sponsor
                          .split('(')[0]
                          .trim()
                          .split(' ')
                          .map(n => n[0])
                          .join('')
                          .toUpperCase()
                          .slice(0, 2);
                        return (
                          <div key={col.id} className="flex items-center gap-2" onClick={() => handleRowClick(req)}>
                            <Avatar className="h-7 w-7">
                              <AvatarFallback className="text-xs" style={{ backgroundColor: '#F3E5F3', color: '#742774' }}>
                                {initials}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-slate-700 truncate">{bc.sponsor}</span>
                          </div>
                        );
                      }
                      if (col.id === 'stageStatus') {
                        const bc = req as BusinessCase;
                        return (
                          <div key={col.id} className="flex flex-col gap-1" onClick={() => handleRowClick(req)}>
                            <Badge variant="outline" className={cn('text-xs font-medium w-fit', stageColors[bc.stage])}>
                              {bc.stage}
                            </Badge>
                            <Badge variant="outline" className={cn('text-xs font-medium w-fit', statusColors[bc.status])}>
                              {bc.status}
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'decisionDue') {
                        const bc = req as BusinessCase;
                        return (
                          <div key={col.id} onClick={() => handleRowClick(req)}>
                            <DecisionDueCell dueDate={bc.decisionDueDate} />
                          </div>
                        );
                      }
                      if (col.id === 'benefitsProgress') {
                        const bc = req as BusinessCase;
                        return (
                          <div key={col.id} onClick={() => handleRowClick(req)}>
                            <BenefitsProgressBar 
                              planned={bc.benefitPlannedTotal}
                              actual={bc.benefitActualTotal}
                            />
                          </div>
                        );
                      }
                      if (col.id === 'riskSummary') {
                        const bc = req as BusinessCase;
                        return (
                          <div key={col.id} onClick={() => handleRowClick(req)}>
                            <RiskCell 
                              count={bc.riskCount}
                              maxSeverity={bc.highestRiskSeverity}
                            />
                          </div>
                        );
                      }
                      if (col.id === 'qcIssues') {
                        const bc = req as BusinessCase;
                        return (
                          <div key={col.id} onClick={() => handleRowClick(req)}>
                            <QCIssuesCell 
                              errors={bc.qcErrors}
                              warnings={bc.qcWarnings}
                            />
                          </div>
                        );
                      }
                      if (col.id === 'portfolioProgram') {
                        const bc = req as BusinessCase;
                        return (
                          <div key={col.id} className="flex flex-col gap-0.5 min-w-0" onClick={() => handleRowClick(req)}>
                            {bc.portfolio && (
                              <div className="text-sm text-slate-900 truncate" title={bc.portfolio}>
                                {bc.portfolio}
                              </div>
                            )}
                            {bc.program && (
                              <div className="text-xs text-slate-500 truncate" title={bc.program}>
                                {bc.program}
                              </div>
                            )}
                            {!bc.portfolio && !bc.program && (
                              <div className="text-sm text-slate-400">—</div>
                            )}
                          </div>
                        );
                      }
                      if (col.id === 'totalInvestment') {
                        const bc = req as BusinessCase;
                        const total = bc.capexTotal + bc.opexTotal;
                        const formatCurrency = (amount: number) => {
                          if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                          return `${(amount / 1000).toFixed(0)}k`;
                        };
                        return (
                          <div key={col.id} className="text-slate-900 text-right font-medium" onClick={() => handleRowClick(req)}>
                            {formatCurrency(total)}
                          </div>
                        );
                      }
                      if (col.id === 'financialMetrics') {
                        const bc = req as BusinessCase;
                        const formatCurrency = (amount: number) => {
                          if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                          if (amount < 0) return `-${(Math.abs(amount) / 1000).toFixed(0)}k`;
                          return `${(amount / 1000).toFixed(0)}k`;
                        };
                        return (
                          <div key={col.id} className="flex flex-wrap gap-1" onClick={() => handleRowClick(req)}>
                            <Badge 
                              variant="secondary" 
                              className={cn("text-xs px-1.5 py-0", bc.npv > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}
                            >
                              NPV {formatCurrency(bc.npv)}
                            </Badge>
                            <Badge 
                              variant="secondary" 
                              className={cn("text-xs px-1.5 py-0", bc.roiPercent > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}
                            >
                              ROI {bc.roiPercent.toFixed(0)}%
                            </Badge>
                            <Badge variant="secondary" className="text-xs px-1.5 py-0 bg-blue-50 text-blue-700">
                              PB {bc.paybackMonths}m
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'description') {
                        return (
                          <div 
                            key={col.id} 
                            className="line-clamp-2 text-slate-600 min-w-0" 
                            onClick={() => handleRowClick(req)}
                            style={{ fontSize: '0.875rem', lineHeight: '1.5' }}
                            title={req.description || ''}
                          >
                            {req.description || req.rationale || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'type') {
                        return (
                          <div key={col.id} className="flex items-center" onClick={() => handleRowClick(req)}>
                            <Badge variant="outline" className={cn('text-xs font-medium', typeColors[req.type])}>
                              {req.type}
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'status') {
                        return (
                          <div key={col.id} className="flex items-center" onClick={() => handleRowClick(req)}>
                            <Badge variant="outline" className={cn('text-xs font-medium', statusColors[req.status])}>
                              {req.status}
                            </Badge>
                          </div>
                        );
                      }

                      // Business Case columns
                      const bc = req as BusinessCase;
                      
                      // Core Financial Metrics
                      if (col.id === 'capexTotal') {
                        const formatCurrency = (amount: number) => {
                          if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                          return `${(amount / 1000).toFixed(0)}k`;
                        };
                        return (
                          <div key={col.id} className="text-slate-900 text-right" onClick={() => handleRowClick(req)}>
                            {formatCurrency(bc.capexTotal)}
                          </div>
                        );
                      }
                      if (col.id === 'opexTotal') {
                        const formatCurrency = (amount: number) => {
                          if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                          return `${(amount / 1000).toFixed(0)}k`;
                        };
                        return (
                          <div key={col.id} className="text-slate-900 text-right" onClick={() => handleRowClick(req)}>
                            {formatCurrency(bc.opexTotal)}
                          </div>
                        );
                      }
                      if (col.id === 'benefitPlannedTotal') {
                        const formatCurrency = (amount: number) => {
                          if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                          return `${(amount / 1000).toFixed(0)}k`;
                        };
                        return (
                          <div key={col.id} className="text-green-700 text-right" onClick={() => handleRowClick(req)}>
                            {formatCurrency(bc.benefitPlannedTotal)}
                          </div>
                        );
                      }
                      if (col.id === 'benefitActualTotal') {
                        const formatCurrency = (amount: number) => {
                          if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                          return `${(amount / 1000).toFixed(0)}k`;
                        };
                        return (
                          <div key={col.id} className="text-green-700 text-right" onClick={() => handleRowClick(req)}>
                            {bc.benefitActualTotal > 0 ? formatCurrency(bc.benefitActualTotal) : '—'}
                          </div>
                        );
                      }
                      if (col.id === 'npv') {
                        const formatCurrency = (amount: number) => {
                          if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                          if (amount < 0) return `-${(Math.abs(amount) / 1000).toFixed(0)}k`;
                          return `${(amount / 1000).toFixed(0)}k`;
                        };
                        return (
                          <div 
                            key={col.id} 
                            className={cn("text-right", bc.npv > 0 ? "text-green-700" : "text-red-700")} 
                            onClick={() => handleRowClick(req)}
                          >
                            {formatCurrency(bc.npv)}
                          </div>
                        );
                      }
                      if (col.id === 'roiPercent') {
                        return (
                          <div 
                            key={col.id} 
                            className={cn("text-right", bc.roiPercent > 0 ? "text-green-700" : "text-red-700")} 
                            onClick={() => handleRowClick(req)}
                          >
                            {bc.roiPercent.toFixed(1)}%
                          </div>
                        );
                      }
                      if (col.id === 'paybackMonths') {
                        return (
                          <div key={col.id} className="text-slate-900 text-center" onClick={() => handleRowClick(req)}>
                            {bc.paybackMonths}m
                          </div>
                        );
                      }
                      
                      // Timeline & Effort
                      if (col.id === 'plannedStartDate') {
                        return (
                          <div key={col.id} className="text-slate-600" onClick={() => handleRowClick(req)}>
                            {bc.plannedStartDate || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'plannedEndDate') {
                        return (
                          <div key={col.id} className="text-slate-600" onClick={() => handleRowClick(req)}>
                            {bc.plannedEndDate || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'estimatedEffort') {
                        return (
                          <div key={col.id} className="text-slate-900 text-center" onClick={() => handleRowClick(req)}>
                            {bc.estimatedEffort}d
                          </div>
                        );
                      }
                      
                      // Confidence Level
                      if (col.id === 'confidenceLevel') {
                        return (
                          <div key={col.id} className="flex items-center" onClick={() => handleRowClick(req)}>
                            <Badge variant="outline" className={cn('text-xs', confidenceColors[bc.confidenceLevel])}>
                              {bc.confidenceLevel}
                            </Badge>
                          </div>
                        );
                      }
                      
                      // Strategic Context (multi-line text fields)
                      if (col.id === 'background') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.background}>
                            {bc.background || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'purpose') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.purpose}>
                            {bc.purpose || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'keyChallenges') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.keyChallenges}>
                            {bc.keyChallenges || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'recommendedOptionSummary') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.recommendedOptionSummary}>
                            {bc.recommendedOptionSummary || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'expectedOutcomes') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.expectedOutcomes}>
                            {bc.expectedOutcomes || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'notes') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.notes}>
                            {bc.notes || '—'}
                          </div>
                        );
                      }
                      
                      // Legacy fields
                      if (col.id === 'submittedOn') {
                        return (
                          <div key={col.id} className="text-slate-600" onClick={() => handleRowClick(req)}>
                            {bc.submittedOn || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'sponsor') {
                        return (
                          <div key={col.id} className="text-slate-600 truncate" onClick={() => handleRowClick(req)} title={bc.sponsor}>
                            {bc.sponsor || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'lead') {
                        return (
                          <div key={col.id} className="text-slate-600 truncate" onClick={() => handleRowClick(req)} title={bc.lead}>
                            {bc.lead || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'orgScope') {
                        return (
                          <div key={col.id} className="text-slate-600" onClick={() => handleRowClick(req)}>
                            {bc.orgScope || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'category') {
                        return (
                          <div key={col.id} className="flex items-center" onClick={() => handleRowClick(req)}>
                            <Badge variant="outline" className={cn('text-xs', categoryColors[bc.category])}>
                              {bc.category}
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'strategicLinks') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.strategicLinks}>
                            {bc.strategicLinks || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'preferredOption') {
                        return (
                          <div key={col.id} className="text-slate-600 truncate" onClick={() => handleRowClick(req)} title={bc.preferredOption}>
                            {bc.preferredOption || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'estBudget') {
                        return (
                          <div key={col.id} className="text-slate-900 text-right" onClick={() => handleRowClick(req)}>
                            ${(bc.estBudget / 1000).toFixed(0)}k
                          </div>
                        );
                      }
                      if (col.id === 'duration') {
                        return (
                          <div key={col.id} className="text-slate-600 text-center" onClick={() => handleRowClick(req)}>
                            {bc.duration}m
                          </div>
                        );
                      }
                      if (col.id === 'benefitsSummary') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.benefitsSummary}>
                            {bc.benefitsSummary || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'riskRating') {
                        return (
                          <div key={col.id} className="flex items-center" onClick={() => handleRowClick(req)}>
                            <Badge variant="outline" className={cn('text-xs', riskRatingColors[bc.riskRating])}>
                              {bc.riskRating}
                            </Badge>
                          </div>
                        );
                      }
                      if (col.id === 'objectivesCount') {
                        return (
                          <div key={col.id} className="text-slate-600 text-center" onClick={() => handleRowClick(req)}>
                            {bc.objectivesCount}
                          </div>
                        );
                      }
                      if (col.id === 'risksCount') {
                        return (
                          <div key={col.id} className="text-slate-600 text-center" onClick={() => handleRowClick(req)}>
                            {bc.risksCount}
                          </div>
                        );
                      }
                      if (col.id === 'stakeholdersCount') {
                        return (
                          <div key={col.id} className="text-slate-600 text-center" onClick={() => handleRowClick(req)}>
                            {bc.stakeholdersCount}
                          </div>
                        );
                      }
                      if (col.id === 'scopeInTop3') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.scopeInTop3}>
                            {bc.scopeInTop3 || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'scopeOutTop2') {
                        return (
                          <div key={col.id} className="line-clamp-2 text-slate-600 text-sm min-w-0" onClick={() => handleRowClick(req)} title={bc.scopeOutTop2}>
                            {bc.scopeOutTop2 || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'approvalsStage') {
                        return (
                          <div key={col.id} className="text-slate-600 truncate" onClick={() => handleRowClick(req)} title={bc.approvalsStage}>
                            {bc.approvalsStage || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'nextMilestone') {
                        return (
                          <div key={col.id} className="text-slate-600 truncate" onClick={() => handleRowClick(req)} title={bc.nextMilestone}>
                            {bc.nextMilestone || '—'}
                          </div>
                        );
                      }
                      if (col.id === 'tags') {
                        return (
                          <div 
                            key={col.id} 
                            className="min-w-0" 
                            onClick={(e) => {
                              if (!(e.target as HTMLElement).closest('.inline-tags-editor')) {
                                handleRowClick(req);
                              }
                            }}
                          >
                            <div className="inline-tags-editor" onClick={(e) => e.stopPropagation()}>
                              <InlineTagsEditor
                                tags={bc.tags || []}
                                onUpdate={(newTags) => handleTagsUpdate(bc, newTags)}
                                maxDisplay={3}
                              />
                            </div>
                          </div>
                        );
                      }
                      if (col.id === 'actions') {
                        // Simulate permissions - mark some cases as read-only
                        const isReadOnly = bc.status === 'Approved' || bc.status === 'Closed';
                        return (
                          <div key={col.id} className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            {isReadOnly && (
                              <Lock className="h-3.5 w-3.5 text-slate-400" title="Read-only" />
                            )}
                            <RowActionsMenu
                              businessCase={bc}
                              onPeek={handlePeekBusinessCase}
                              onOpen={(bc) => {
                                if (onOpenFullScreen) {
                                  onOpenFullScreen(bc);
                                }
                              }}
                              onQuickView={onQuickView ? (bc) => onQuickView(bc) : undefined}
                              onDuplicate={handleDuplicateBusinessCase}
                              isReadOnly={isReadOnly}
                            />
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                  );
                })}
              </div>

              {/* Summary Footer */}
              <div className="grid gap-5 px-6 bg-slate-50 border-t-2 border-slate-300 sticky bottom-0 z-20" style={{ 
                height: '56px',
                gridTemplateColumns: visibleColumns.filter(c => c.visible).map(c => {
                  return `${columnWidths[c.id] || 140}px`;
                }).join(' ') 
              }}>
                {visibleColumns.filter(c => c.visible).map((col, index) => {
                  const isFrozen = index < 2;
                  const frozenStyle = isFrozen ? {
                    position: 'sticky' as const,
                    left: index === 0 ? 0 : columnWidths['selection'] + 20,
                    zIndex: 30,
                    backgroundColor: '#f8fafc',
                  } : {};

                  // Calculate totals and averages for financial columns
                  const totalCapex = sortedRequirements.reduce((sum, req) => sum + ((req as BusinessCase).capexTotal || 0), 0);
                  const totalOpex = sortedRequirements.reduce((sum, req) => sum + ((req as BusinessCase).opexTotal || 0), 0);
                  const totalBenefitPlanned = sortedRequirements.reduce((sum, req) => sum + ((req as BusinessCase).benefitPlannedTotal || 0), 0);
                  const totalBenefitActual = sortedRequirements.reduce((sum, req) => sum + ((req as BusinessCase).benefitActualTotal || 0), 0);
                  const totalNpv = sortedRequirements.reduce((sum, req) => sum + ((req as BusinessCase).npv || 0), 0);
                  const totalInvestment = totalCapex + totalOpex;
                  
                  // Calculate averages
                  const avgRoi = sortedRequirements.length > 0 
                    ? sortedRequirements.reduce((sum, req) => sum + ((req as BusinessCase).roiPercent || 0), 0) / sortedRequirements.length
                    : 0;
                  const avgPayback = sortedRequirements.length > 0
                    ? sortedRequirements.reduce((sum, req) => sum + ((req as BusinessCase).paybackMonths || 0), 0) / sortedRequirements.length
                    : 0;

                  const formatCurrency = (amount: number) => {
                    if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
                    return `${(amount / 1000).toFixed(0)}k`;
                  };

                  if (col.id === 'selection') {
                    return (
                      <div key={col.id} className="flex items-center font-medium text-slate-700" style={frozenStyle}>
                        Total
                      </div>
                    );
                  }
                  if (col.id === 'id') {
                    return (
                      <div key={col.id} className="flex items-center font-medium text-slate-700" style={frozenStyle}>
                        {sortedRequirements.length} cases
                      </div>
                    );
                  }
                  if (col.id === 'capexTotal') {
                    return (
                      <div key={col.id} className="flex items-center justify-end font-medium text-slate-900">
                        {formatCurrency(totalCapex)}
                      </div>
                    );
                  }
                  if (col.id === 'opexTotal') {
                    return (
                      <div key={col.id} className="flex items-center justify-end font-medium text-slate-900">
                        {formatCurrency(totalOpex)}
                      </div>
                    );
                  }
                  if (col.id === 'totalInvestment') {
                    return (
                      <div key={col.id} className="flex items-center justify-end font-medium text-slate-900">
                        {formatCurrency(totalInvestment)}
                      </div>
                    );
                  }
                  if (col.id === 'benefitPlannedTotal') {
                    return (
                      <div key={col.id} className="flex items-center justify-end font-medium text-green-700">
                        {formatCurrency(totalBenefitPlanned)}
                      </div>
                    );
                  }
                  if (col.id === 'benefitActualTotal') {
                    return (
                      <div key={col.id} className="flex items-center justify-end font-medium text-green-700">
                        {totalBenefitActual > 0 ? formatCurrency(totalBenefitActual) : '—'}
                      </div>
                    );
                  }
                  if (col.id === 'npv') {
                    return (
                      <div key={col.id} className={cn("flex items-center justify-end font-medium", totalNpv > 0 ? "text-green-700" : "text-red-700")}>
                        {formatCurrency(totalNpv)}
                      </div>
                    );
                  }
                  if (col.id === 'roiPercent') {
                    return (
                      <div key={col.id} className={cn("flex items-center justify-end font-medium", avgRoi > 0 ? "text-green-700" : "text-red-700")}>
                        Avg {avgRoi.toFixed(1)}%
                      </div>
                    );
                  }
                  if (col.id === 'paybackMonths') {
                    return (
                      <div key={col.id} className="flex items-center justify-center font-medium text-slate-900">
                        Avg {avgPayback.toFixed(0)}m
                      </div>
                    );
                  }
                  if (col.id === 'financialMetrics') {
                    return (
                      <div key={col.id} className="flex flex-wrap gap-1">
                        <Badge 
                          variant="secondary" 
                          className={cn("text-xs px-1.5 py-0 font-medium", totalNpv > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}
                        >
                          Σ NPV {formatCurrency(totalNpv)}
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={cn("text-xs px-1.5 py-0 font-medium", avgRoi > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")}
                        >
                          Ø ROI {avgRoi.toFixed(0)}%
                        </Badge>
                        <Badge variant="secondary" className="text-xs px-1.5 py-0 bg-blue-50 text-blue-700 font-medium">
                          Ø PB {avgPayback.toFixed(0)}m
                        </Badge>
                      </div>
                    );
                  }
                  if (col.id === 'benefitsProgress') {
                    return (
                      <div key={col.id} className="flex flex-col gap-0.5">
                        <span className="text-xs text-slate-600 font-medium">Plan: {formatCurrency(totalBenefitPlanned)}</span>
                        <span className="text-xs text-slate-600 font-medium">Actual: {formatCurrency(totalBenefitActual)}</span>
                      </div>
                    );
                  }
                  // Empty cells for other columns
                  return <div key={col.id} />;
                })}
              </div>
                </div>
              </div>

              {/* Pagination Controls */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-white">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">Rows per page:</span>
                    <select
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="h-9 px-3 py-1 border border-slate-200 rounded-md text-sm bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2"
                      style={{ '--tw-ring-color': '#742774' } as any}
                    >
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={infiniteScroll}
                        onChange={(e) => setInfiniteScroll(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 cursor-pointer"
                        style={{ accentColor: '#742774' }}
                      />
                      <span>Infinite Scroll</span>
                      <Badge variant="secondary" className="text-xs">Prototype</Badge>
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-sm text-slate-600">
                    {infiniteScroll ? (
                      `Showing all ${sortedRequirements.length} of ${sortedRequirements.length}`
                    ) : (
                      `Showing ${Math.min((currentPage - 1) * pageSize + 1, sortedRequirements.length)}-${Math.min(currentPage * pageSize, sortedRequirements.length)} of ${sortedRequirements.length}`
                    )}
                  </div>
                  
                  {!infiniteScroll && (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="h-9 px-3"
                      >
                        Previous
                      </Button>
                      
                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          let pageNum;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = currentPage - 2 + i;
                          }
                          
                          return (
                            <button
                              key={pageNum}
                              onClick={() => setCurrentPage(pageNum)}
                              className={cn(
                                "h-9 w-9 rounded-md text-sm transition-colors",
                                currentPage === pageNum
                                  ? "text-white font-medium"
                                  : "text-slate-700 hover:bg-slate-100"
                              )}
                              style={currentPage === pageNum ? { backgroundColor: '#742774' } : {}}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                      </div>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="h-9 px-3"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {viewMode === 'board' && (
            <BusinessCaseBoardView
              businessCases={filteredRequirements as BusinessCase[]}
              onSelectBusinessCase={(bc) => handleRowClick(bc)}
              selectedBusinessCase={selectedReq as BusinessCase | null}
            />
          )}
        </div>
      </div>

      {/* Right Side Panel */}
      <RequirementSidePanel
        requirement={selectedReq}
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
        onUpdate={onUpdateRequirement}
      />

      {/* Bulk Edit Drawer */}
      <BulkEditDrawer
        open={bulkEditOpen}
        onClose={() => setBulkEditOpen(false)}
        selectedRequirements={selectedRequirements}
        onApply={handleApplyBulkEdit}
      />

      {/* AI Quality Check Modal */}
      <AIQualityCheckModal
        open={qualityCheckOpen}
        onClose={() => setQualityCheckOpen(false)}
        issues={qualityIssues}
        onApplyFix={handleApplyFix}
        onViewRequirement={handleViewRequirement}
        onDismiss={handleDismissIssue}
      />

      {/* Columns Modal */}
      <ColumnsModal
        open={columnsModalOpen}
        onClose={() => setColumnsModalOpen(false)}
        columns={visibleColumns}
        onApply={setVisibleColumns}
      />

      {/* Peek Drawer */}
      <PeekDrawer
        businessCase={peekCase}
        isOpen={peekDrawerOpen}
        onClose={() => setPeekDrawerOpen(false)}
        onOpenFullScreen={(bc) => {
          setPeekDrawerOpen(false);
          if (onOpenFullScreen) {
            onOpenFullScreen(bc);
          }
        }}
      />

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
