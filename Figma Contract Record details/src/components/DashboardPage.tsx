import { useState, useMemo, useEffect } from 'react';
import { ExcelLikeGrid } from './ExcelLikeGrid';
import { TriageStrip } from './TriageStrip';
import { FilterBar, FilterState } from './FilterBar';
import { ModernPageHeader } from './ModernPageHeader';
import { ModernKPICards } from './ModernKPICards';
import { SmartSearchCommand, SearchFilter } from './SmartSearchCommand';
import { PipelineView } from './PipelineView';
import { RoadmapView } from './RoadmapView';
import { BusinessCase } from '../types/business-case';
import { LayoutGrid, Kanban, Map, ChevronDown, Search, Sparkles, Command as CommandIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface DashboardPageProps {
  businessCases: BusinessCase[];
  onUpdateBusinessCase: (updatedCase: BusinessCase) => void;
  onAddBusinessCase: () => void;
  onOpenFullScreen: (businessCase: BusinessCase) => void;
  onQuickView: (businessCase: BusinessCase) => void;
  onOpenHistory: () => void;
}

type DashboardView = 'grid' | 'pipeline' | 'roadmap';

export function DashboardPage({
  businessCases,
  onUpdateBusinessCase,
  onAddBusinessCase,
  onOpenFullScreen,
  onQuickView,
  onOpenHistory
}: DashboardPageProps) {
  const [currentView, setCurrentView] = useState<DashboardView>('grid');
  const [activeTriageFilter, setActiveTriageFilter] = useState<string | null>(null);
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSmartSearchOpen, setIsSmartSearchOpen] = useState(false);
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

  // Keyboard shortcuts for smart search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSmartSearchOpen(true);
      }
      // Forward slash
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setIsSmartSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Extract unique values for filter options
  const filterOptions = useMemo(() => {
    const modules = Array.from(new Set(businessCases.map(bc => bc.orgScope).filter(Boolean)));
    const releases = Array.from(new Set(businessCases.map(bc => bc.release).filter(Boolean)));
    const owners = Array.from(new Set(businessCases.map(bc => bc.owner).filter(Boolean)));
    const portfolios = Array.from(new Set(businessCases.map(bc => bc.portfolio).filter(Boolean)));
    const programs = Array.from(new Set(businessCases.map(bc => bc.program).filter(Boolean)));
    const sponsors = Array.from(new Set(businessCases.map(bc => bc.sponsor).filter(Boolean)));
    const leads = Array.from(new Set(businessCases.map(bc => bc.lead).filter(Boolean)));

    return { modules, releases, owners, portfolios, programs, sponsors, leads };
  }, [businessCases]);

  // Apply filters to business cases
  const filteredBusinessCases = useMemo(() => {
    return businessCases.filter(bc => {
      // Module (Org Scope) filter
      if (filters.modules.length > 0 && !filters.modules.includes(bc.orgScope)) {
        return false;
      }

      // Type filter
      if (filters.types.length > 0 && !filters.types.includes(bc.type)) {
        return false;
      }

      // Status filter
      if (filters.statuses.length > 0 && !filters.statuses.includes(bc.status)) {
        return false;
      }

      // Stage filter
      if (filters.stages.length > 0 && !filters.stages.includes(bc.stage)) {
        return false;
      }

      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(bc.category)) {
        return false;
      }

      // Risk Rating filter
      if (filters.riskRatings.length > 0 && !filters.riskRatings.includes(bc.riskRating)) {
        return false;
      }

      // Confidence filter
      if (filters.confidence.length > 0 && !filters.confidence.includes(bc.confidenceLevel)) {
        return false;
      }

      // Priority filter
      if (filters.priorities.length > 0 && !filters.priorities.includes(bc.priority)) {
        return false;
      }

      // Regulatory filter
      if (filters.regulatory.length > 0) {
        const regulatoryValue = bc.regulatory ? 'Yes' : 'No';
        if (!filters.regulatory.includes(regulatoryValue)) {
          return false;
        }
      }

      // Portfolio filter
      if (filters.portfolios.length > 0 && !filters.portfolios.includes(bc.portfolio)) {
        return false;
      }

      // Program filter
      if (filters.programs.length > 0 && !filters.programs.includes(bc.program)) {
        return false;
      }

      // Sponsor filter
      if (filters.sponsors.length > 0 && !filters.sponsors.includes(bc.sponsor)) {
        return false;
      }

      // Lead filter
      if (filters.leads.length > 0 && !filters.leads.includes(bc.lead)) {
        return false;
      }

      // Release filter
      if (filters.releases.length > 0 && bc.release && !filters.releases.includes(bc.release)) {
        return false;
      }

      // Owner filter
      if (filters.owners.length > 0 && bc.owner && !filters.owners.includes(bc.owner)) {
        return false;
      }

      return true;
    });
  }, [businessCases, filters]);

  const handleTriageClick = (triageType: string) => {
    if (activeTriageFilter === triageType) {
      setActiveTriageFilter(null);
    } else {
      setActiveTriageFilter(triageType);
    }
    // TODO: Pass this filter to ExcelLikeGrid
  };

  const handleExportCSV = () => {
    const casesToExport = filteredBusinessCases;
    const csv = [
      ['BC-ID', 'Title', 'Stage', 'Owner', 'Investment', 'NPV', 'ROI%', 'Payback', 'Benefit Plan', 'Benefit Actual'],
      ...casesToExport.map(bc => [
        bc.id,
        bc.title,
        bc.stage,
        bc.lead || '',
        bc.capexTotal + bc.opexTotal,
        bc.npv,
        bc.roiPercent,
        bc.paybackMonths,
        bc.benefitPlannedTotal,
        bc.benefitActualTotal,
      ])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `business-cases-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const handleSmartFilterApply = (filter: SearchFilter) => {
    // Apply intelligent filters from AI search
    switch (filter.type) {
      case 'status':
        setFilters(prev => ({ ...prev, statuses: [filter.value] }));
        break;
      case 'risk':
        setFilters(prev => ({ ...prev, riskRatings: [filter.value] }));
        break;
      case 'financial':
        // Set search term for financial filtering
        setSearchTerm(`>${filter.value}`);
        break;
      case 'search':
        setSearchTerm(filter.value);
        setFilters({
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
        break;
    }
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

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Smart Search Command Palette */}
      <SmartSearchCommand
        businessCases={businessCases}
        open={isSmartSearchOpen}
        onOpenChange={setIsSmartSearchOpen}
        onSelectCase={onOpenFullScreen}
        onFilterApply={handleSmartFilterApply}
      />

      {/* Page Header */}
      <ModernPageHeader
        title="Business Cases"
        description="Manage and track all business cases across the enterprise"
        onAddNew={onAddBusinessCase}
      />

      {/* Metric Cards with Trend Indicators */}
      <div className="bg-gradient-to-r from-purple-50 via-white to-purple-50 px-8 py-8 border-b border-purple-100 flex-shrink-0 p-[10px]">
        <div className="max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-20 group-hover:opacity-30 blur transition duration-200"></div>
            <div className="relative flex items-center bg-white rounded-xl shadow-lg border border-purple-100 overflow-hidden">
              <div className="pl-6 pr-4 flex items-center gap-3 border-r border-purple-100">
                <Sparkles className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-purple-900 text-sm">AI Search</span>
              </div>
              <input
                type="text"
                placeholder="Ask anything about your business cases... (e.g., 'Show me high-risk projects' or 'Finance portfolio status')"
                className="flex-1 px-6 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                    // AI search functionality would go here
                    console.log('AI Search:', e.currentTarget.value);
                  }
                }}
              />
              <div className="pr-4 flex items-center gap-2">
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 text-xs">
                  <CommandIcon className="h-3 w-3 mr-1" />
                  ⌘K
                </Badge>
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-md"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </div>
          <div className="m-[0px] flex items-center justify-center gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400"></span>
              Natural language queries
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-pink-400"></span>
              Smart filtering
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400"></span>
              Instant insights
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 bg-slate-50 min-h-0 overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-white min-h-0 overflow-hidden">
          {/* Unified Toolbar */}
          <div className="bg-white border-b border-slate-200 px-6 py-3 flex-shrink-0">
            <div className="flex items-center justify-between gap-4">
              {/* Left: View Title */}
              <div className="flex items-center gap-3">
                {currentView === 'pipeline' && (
                  <h2 className="text-slate-900">Stage Pipeline</h2>
                )}
                {currentView === 'roadmap' && (
                  <h2 className="text-slate-900">Timeline Roadmap</h2>
                )}
              </div>

              {/* Right: View Selector */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-500">View</span>
                <div className="flex gap-1 bg-slate-50 p-1 rounded-lg border border-slate-200">
                  <Button
                    variant={currentView === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentView('grid')}
                    className={`gap-2 h-8 transition-all ${
                      currentView === 'grid'
                        ? 'bg-[#742774] hover:bg-[#5a1d5a] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                    Grid
                    <Badge variant="secondary" className="ml-1 bg-white/20 text-[10px] px-1.5 py-0">
                      {businessCases.length}
                    </Badge>
                  </Button>
                  <Button
                    variant={currentView === 'pipeline' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentView('pipeline')}
                    className={`gap-2 h-8 transition-all ${
                      currentView === 'pipeline'
                        ? 'bg-[#742774] hover:bg-[#5a1d5a] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <Kanban className="h-4 w-4" />
                    Pipeline
                  </Button>
                  <Button
                    variant={currentView === 'roadmap' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCurrentView('roadmap')}
                    className={`gap-2 h-8 transition-all ${
                      currentView === 'roadmap'
                        ? 'bg-[#742774] hover:bg-[#5a1d5a] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <Map className="h-4 w-4" />
                    Roadmap
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar - Only show for Grid View */}
          {currentView === 'grid' && (
            <FilterBar
              modules={filterOptions.modules}
              portfolios={filterOptions.portfolios}
              programs={filterOptions.programs}
              sponsors={filterOptions.sponsors}
              leads={filterOptions.leads}
              onFilterChange={setFilters}
              activeFilters={filters}
            />
          )}

          {/* Grid View Content */}
          {currentView === 'grid' && (
            <div className="flex-1 flex flex-col p-4 pt-2 min-h-0 overflow-hidden">
              {totalActiveFilters > 0 && (
                <div className="mb-2 text-sm text-slate-600 flex-shrink-0">
                  Showing {filteredBusinessCases.length} of {businessCases.length} business cases
                </div>
              )}

              <div className="flex-1 border border-slate-200 bg-white min-h-0 overflow-hidden">
                <ExcelLikeGrid
                  businessCases={filteredBusinessCases}
                  onUpdateBusinessCase={onUpdateBusinessCase}
                  onAddBusinessCase={onAddBusinessCase}
                  onOpenFullScreen={onOpenFullScreen}
                  searchTerm={searchTerm}
                  onTriageClick={handleTriageClick}
                  activeTriageFilter={activeTriageFilter}
                />
              </div>
            </div>
          )}

          {/* Pipeline View */}
          {currentView === 'pipeline' && (
            <div className="flex-1 overflow-auto">
              <PipelineView
                businessCases={businessCases}
                onOpenFullScreen={onOpenFullScreen}
              />
            </div>
          )}

          {/* Roadmap View */}
          {currentView === 'roadmap' && (
            <div className="flex-1 overflow-auto">
              <RoadmapView
                businessCases={businessCases}
                onOpenFullScreen={onOpenFullScreen}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}