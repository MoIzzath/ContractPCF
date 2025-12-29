import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ChevronDown, ChevronRight, X, Bookmark } from 'lucide-react';
import { useState } from 'react';
import { cn } from './ui/utils';
import { BUSINESS_CASE_TYPES, STATUSES, STAGES, PRIORITIES, CONFIDENCE_LEVELS, CATEGORIES, RISK_RATINGS } from '../types/business-case';

interface FilterSidebarProps {
  modules: string[];
  releases: string[];
  owners: string[];
  portfolios: string[];
  programs: string[];
  sponsors: string[];
  leads: string[];
  onFilterChange: (filters: FilterState) => void;
  activeFilters: FilterState;
}

export interface FilterState {
  modules: string[];
  types: string[];
  statuses: string[];
  stages: string[];
  categories: string[];
  riskRatings: string[];
  confidence: string[];
  priorities: string[];
  regulatory: string[];
  portfolios: string[];
  programs: string[];
  sponsors: string[];
  leads: string[];
  releases: string[];
  owners: string[];
}

export function FilterSidebar({
  modules,
  releases,
  owners,
  portfolios,
  programs,
  sponsors,
  leads,
  onFilterChange,
  activeFilters
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    // Core - expanded by default
    status: true,
    stage: true,
    confidence: false,
    priority: false,
    sponsor: false,
    lead: false,
    portfolio: false,
    program: false,
    regulatory: false,
    
    // Scope & Type
    module: false,
    type: false,
    category: false,
    
    // Risk
    riskRating: false,
    
    // Legacy
    release: false,
    owner: false
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleModuleToggle = (module: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.modules, module]
      : activeFilters.modules.filter(c => c !== module);
    onFilterChange({ ...activeFilters, modules: updated });
  };

  const handleTypeToggle = (type: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.types, type]
      : activeFilters.types.filter(t => t !== type);
    onFilterChange({ ...activeFilters, types: updated });
  };

  const handleStatusToggle = (status: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.statuses, status]
      : activeFilters.statuses.filter(s => s !== status);
    onFilterChange({ ...activeFilters, statuses: updated });
  };

  const handleReleaseToggle = (release: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.releases, release]
      : activeFilters.releases.filter(r => r !== release);
    onFilterChange({ ...activeFilters, releases: updated });
  };

  const handleOwnerToggle = (owner: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.owners, owner]
      : activeFilters.owners.filter(o => o !== owner);
    onFilterChange({ ...activeFilters, owners: updated });
  };

  const handleStageToggle = (stage: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.stages, stage]
      : activeFilters.stages.filter(s => s !== stage);
    onFilterChange({ ...activeFilters, stages: updated });
  };

  const handleCategoryToggle = (category: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.categories, category]
      : activeFilters.categories.filter(c => c !== category);
    onFilterChange({ ...activeFilters, categories: updated });
  };

  const handleRiskRatingToggle = (riskRating: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.riskRatings, riskRating]
      : activeFilters.riskRatings.filter(r => r !== riskRating);
    onFilterChange({ ...activeFilters, riskRatings: updated });
  };

  const handleSponsorToggle = (sponsor: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.sponsors, sponsor]
      : activeFilters.sponsors.filter(s => s !== sponsor);
    onFilterChange({ ...activeFilters, sponsors: updated });
  };

  const handleLeadToggle = (lead: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.leads, lead]
      : activeFilters.leads.filter(l => l !== lead);
    onFilterChange({ ...activeFilters, leads: updated });
  };

  const handleConfidenceToggle = (confidence: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.confidence, confidence]
      : activeFilters.confidence.filter(c => c !== confidence);
    onFilterChange({ ...activeFilters, confidence: updated });
  };

  const handlePriorityToggle = (priority: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.priorities, priority]
      : activeFilters.priorities.filter(p => p !== priority);
    onFilterChange({ ...activeFilters, priorities: updated });
  };

  const handleRegulatoryToggle = (value: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.regulatory, value]
      : activeFilters.regulatory.filter(r => r !== value);
    onFilterChange({ ...activeFilters, regulatory: updated });
  };

  const handlePortfolioToggle = (portfolio: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.portfolios, portfolio]
      : activeFilters.portfolios.filter(p => p !== portfolio);
    onFilterChange({ ...activeFilters, portfolios: updated });
  };

  const handleProgramToggle = (program: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.programs, program]
      : activeFilters.programs.filter(p => p !== program);
    onFilterChange({ ...activeFilters, programs: updated });
  };

  const clearAllFilters = () => {
    onFilterChange({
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
  };

  const totalActiveFilters = 
    activeFilters.modules.length +
    activeFilters.types.length +
    activeFilters.statuses.length +
    activeFilters.stages.length +
    activeFilters.categories.length +
    activeFilters.riskRatings.length +
    activeFilters.confidence.length +
    activeFilters.priorities.length +
    activeFilters.regulatory.length +
    activeFilters.portfolios.length +
    activeFilters.programs.length +
    activeFilters.sponsors.length +
    activeFilters.leads.length +
    activeFilters.releases.length +
    activeFilters.owners.length;

  const FilterSection = ({ 
    id, 
    label, 
    items, 
    activeItems, 
    onToggle,
    badge 
  }: { 
    id: string; 
    label: string; 
    items: string[]; 
    activeItems: string[]; 
    onToggle: (item: string, checked: boolean) => void;
    badge?: string;
  }) => (
    <div className="border-b border-slate-100">
      <button
        onClick={() => toggleSection(id)}
        className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-700">{label}</span>
          {activeItems.length > 0 && (
            <Badge className="text-xs h-5 px-1.5" style={{ backgroundColor: '#F3E5F3', color: '#742774', borderColor: '#D4A5D4' }}>
              {activeItems.length}
            </Badge>
          )}
        </div>
        {expandedSections[id] ? (
          <ChevronDown className="h-4 w-4 text-slate-500" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-500" />
        )}
      </button>
      {expandedSections[id] && (
        <div className="px-4 pb-4 space-y-2">
          {items.length === 0 ? (
            <p className="text-xs text-slate-400 italic py-2">No options available</p>
          ) : (
            items.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Checkbox
                  id={`${id}-${item}`}
                  checked={activeItems.includes(item)}
                  onCheckedChange={(checked) => onToggle(item, checked as boolean)}
                />
                <Label
                  htmlFor={`${id}-${item}`}
                  className="text-sm cursor-pointer flex-1"
                >
                  {item}
                </Label>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="w-80 border-r border-slate-200 bg-white h-[calc(100vh-96px)] overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium" style={{ color: '#742774' }}>Filters</h3>
          {totalActiveFilters > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="h-auto p-1 text-xs hover:bg-slate-200"
              style={{ color: '#742774' }}
            >
              Clear all
            </Button>
          )}
        </div>
        {totalActiveFilters > 0 && (
          <Badge className="text-xs" style={{ backgroundColor: '#742774', color: 'white' }}>
            {totalActiveFilters} active filter{totalActiveFilters !== 1 ? 's' : ''}
          </Badge>
        )}
      </div>

      {/* CORE FILTERS */}
      <div className="px-4 py-2 bg-slate-50">
        <h4 className="text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1">
          <Bookmark className="h-3 w-3" />
          Core Filters
        </h4>
      </div>

      <FilterSection
        id="status"
        label="Status"
        items={STATUSES}
        activeItems={activeFilters.statuses}
        onToggle={handleStatusToggle}
      />

      <FilterSection
        id="stage"
        label="Gate / Stage"
        items={STAGES}
        activeItems={activeFilters.stages}
        onToggle={handleStageToggle}
      />

      <FilterSection
        id="confidence"
        label="Confidence Level"
        items={CONFIDENCE_LEVELS}
        activeItems={activeFilters.confidence}
        onToggle={handleConfidenceToggle}
      />

      <FilterSection
        id="priority"
        label="Project Categorisation"
        items={PRIORITIES}
        activeItems={activeFilters.priorities}
        onToggle={handlePriorityToggle}
      />

      <FilterSection
        id="sponsor"
        label="Sponsor"
        items={sponsors.filter(s => s && s !== 'TBD')}
        activeItems={activeFilters.sponsors}
        onToggle={handleSponsorToggle}
      />

      <FilterSection
        id="lead"
        label="Business Lead / Owner"
        items={leads.filter(l => l && l !== 'TBD')}
        activeItems={activeFilters.leads}
        onToggle={handleLeadToggle}
      />

      <FilterSection
        id="portfolio"
        label="Portfolio"
        items={portfolios}
        activeItems={activeFilters.portfolios}
        onToggle={handlePortfolioToggle}
      />

      <FilterSection
        id="program"
        label="Program"
        items={programs}
        activeItems={activeFilters.programs}
        onToggle={handleProgramToggle}
      />

      <FilterSection
        id="regulatory"
        label="Regulatory / Mandate"
        items={['Yes', 'No']}
        activeItems={activeFilters.regulatory}
        onToggle={handleRegulatoryToggle}
      />

      {/* SCOPE & TYPE */}
      <div className="px-4 py-2 bg-slate-50 mt-2">
        <h4 className="text-xs uppercase tracking-wider text-slate-500">Scope & Type</h4>
      </div>

      <FilterSection
        id="module"
        label="Organisation / Unit"
        items={modules}
        activeItems={activeFilters.modules}
        onToggle={handleModuleToggle}
      />

      <FilterSection
        id="type"
        label="Business Case Type"
        items={BUSINESS_CASE_TYPES}
        activeItems={activeFilters.types}
        onToggle={handleTypeToggle}
      />

      <FilterSection
        id="category"
        label="Category (Size)"
        items={CATEGORIES}
        activeItems={activeFilters.categories}
        onToggle={handleCategoryToggle}
      />

      {/* RISK & GOVERNANCE */}
      <div className="px-4 py-2 bg-slate-50 mt-2">
        <h4 className="text-xs uppercase tracking-wider text-slate-500">Risk & Governance</h4>
      </div>

      <FilterSection
        id="riskRating"
        label="Risk Rating"
        items={RISK_RATINGS}
        activeItems={activeFilters.riskRatings}
        onToggle={handleRiskRatingToggle}
      />

      {/* LEGACY / OTHER (hidden by default) */}
      {(releases.length > 0 || owners.length > 0) && (
        <>
          <div className="px-4 py-2 bg-slate-50 mt-2">
            <h4 className="text-xs uppercase tracking-wider text-slate-500">Other</h4>
          </div>

          {releases.length > 0 && (
            <FilterSection
              id="release"
              label="Release"
              items={releases}
              activeItems={activeFilters.releases}
              onToggle={handleReleaseToggle}
            />
          )}

          {owners.length > 0 && (
            <FilterSection
              id="owner"
              label="Owner (Legacy)"
              items={owners}
              activeItems={activeFilters.owners}
              onToggle={handleOwnerToggle}
            />
          )}
        </>
      )}

      {/* Bottom padding for scrolling */}
      <div className="h-8" />
    </div>
  );
}
