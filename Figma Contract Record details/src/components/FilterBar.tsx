import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Bookmark, Settings2, Filter, Download, ChevronDown } from 'lucide-react';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { BUSINESS_CASE_TYPES, STATUSES, STAGES, PRIORITIES, CONFIDENCE_LEVELS, CATEGORIES, RISK_RATINGS } from '../types/business-case';

interface FilterBarProps {
  modules: string[];
  portfolios: string[];
  programs: string[];
  sponsors: string[];
  leads: string[];
  onFilterChange: (filters: FilterState) => void;
  activeFilters: FilterState;
  onExport?: () => void;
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

export function FilterBar({
  modules,
  portfolios,
  programs,
  sponsors,
  leads,
  onFilterChange,
  activeFilters,
  onExport
}: FilterBarProps) {
  const handleFilterChange = (filterKey: keyof FilterState, value: string) => {
    if (value === 'all') {
      onFilterChange({ ...activeFilters, [filterKey]: [] });
    } else {
      onFilterChange({ ...activeFilters, [filterKey]: [value] });
    }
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
    activeFilters.leads.length;

  // Get all active filter chips
  const getActiveFilterChips = () => {
    const chips: { key: string; label: string; value: string; filterKey: keyof FilterState }[] = [];
    
    activeFilters.statuses.forEach(v => chips.push({ key: `status-${v}`, label: 'Status', value: v, filterKey: 'statuses' }));
    activeFilters.portfolios.forEach(v => chips.push({ key: `portfolio-${v}`, label: 'Portfolio', value: v, filterKey: 'portfolios' }));
    activeFilters.programs.forEach(v => chips.push({ key: `program-${v}`, label: 'Program', value: v, filterKey: 'programs' }));
    activeFilters.stages.forEach(v => chips.push({ key: `stage-${v}`, label: 'Stage', value: v, filterKey: 'stages' }));
    activeFilters.types.forEach(v => chips.push({ key: `type-${v}`, label: 'Type', value: v, filterKey: 'types' }));
    activeFilters.priorities.forEach(v => chips.push({ key: `priority-${v}`, label: 'Priority', value: v, filterKey: 'priorities' }));
    activeFilters.confidence.forEach(v => chips.push({ key: `confidence-${v}`, label: 'Confidence', value: v, filterKey: 'confidence' }));
    activeFilters.riskRatings.forEach(v => chips.push({ key: `risk-${v}`, label: 'Risk', value: v, filterKey: 'riskRatings' }));
    
    return chips;
  };

  const removeFilter = (filterKey: keyof FilterState, value: string) => {
    onFilterChange({
      ...activeFilters,
      [filterKey]: activeFilters[filterKey].filter((v: string) => v !== value)
    });
  };

  const activeChips = getActiveFilterChips();

  return (
    <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
      {/* Single Row: Filter Dropdowns + Actions */}
      <div className="flex items-center justify-between gap-4 px-6 py-3">
        {/* Left: Filter Dropdowns */}
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-wide text-slate-500 font-medium">Filters</span>
          
          {/* Status Filter */}
          <Select
            value={activeFilters.statuses[0] || 'all'}
            onValueChange={(value) => handleFilterChange('statuses', value)}
          >
            <SelectTrigger className="w-[160px] h-9 text-sm border-slate-300 hover:border-[#742774] hover:shadow-sm transition-all">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Portfolio Filter */}
          <Select
            value={activeFilters.portfolios[0] || 'all'}
            onValueChange={(value) => handleFilterChange('portfolios', value)}
          >
            <SelectTrigger className="w-[160px] h-9 text-sm border-slate-300 hover:border-[#742774] hover:shadow-sm transition-all">
              <SelectValue placeholder="Portfolio" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Portfolios</SelectItem>
              {portfolios.map((portfolio) => (
                <SelectItem key={portfolio} value={portfolio}>
                  {portfolio}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Program Filter */}
          <Select
            value={activeFilters.programs[0] || 'all'}
            onValueChange={(value) => handleFilterChange('programs', value)}
          >
            <SelectTrigger className="w-[160px] h-9 text-sm border-slate-300 hover:border-[#742774] hover:shadow-sm transition-all">
              <SelectValue placeholder="Program" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Programs</SelectItem>
              {programs.map((program) => (
                <SelectItem key={program} value={program}>
                  {program}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Risk Rating Filter */}
          <Select
            value={activeFilters.riskRatings[0] || 'all'}
            onValueChange={(value) => handleFilterChange('riskRatings', value)}
          >
            <SelectTrigger className="w-[160px] h-9 text-sm border-slate-300 hover:border-[#742774] hover:shadow-sm transition-all">
              <SelectValue placeholder="Risk" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              {RISK_RATINGS.map((risk) => (
                <SelectItem key={risk} value={risk}>
                  {risk}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Active Filters Badge */}
          {totalActiveFilters > 0 && (
            <Badge 
              className="text-xs px-2.5 py-1 shadow-sm" 
              style={{ backgroundColor: '#742774', color: 'white' }}
            >
              {totalActiveFilters} active
            </Badge>
          )}

          {/* Clear All Button */}
          {totalActiveFilters > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="h-9 px-3 text-xs gap-1.5 hover:bg-[#742774]/10 transition-all"
              style={{ color: '#742774' }}
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </Button>
          )}

          <div className="w-px h-6 bg-slate-300 mx-1" />

          {/* Saved Filters */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-3 text-xs gap-1.5 border-slate-300 hover:bg-white hover:border-[#742774] transition-all"
              >
                <Bookmark className="h-3.5 w-3.5" />
                Saved Filters
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>
                <Filter className="h-4 w-4 mr-2" />
                My Active Projects
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Filter className="h-4 w-4 mr-2" />
                At Risk Projects
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Bookmark className="h-4 w-4 mr-2" />
                Save Current Filter
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Columns */}
          <Button
            variant="outline"
            size="sm"
            className="h-9 px-3 text-xs gap-1.5 border-slate-300 hover:bg-white hover:border-[#742774] transition-all"
          >
            <Settings2 className="h-3.5 w-3.5" />
            Columns
          </Button>

          {onExport && (
            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 text-xs gap-1.5 border-slate-300 hover:bg-white hover:border-[#742774] transition-all"
              onClick={onExport}
            >
              <Download className="h-3.5 w-3.5" />
              Export
            </Button>
          )}
        </div>
      </div>

      {/* Bottom Row: Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="px-6 py-2.5 bg-slate-50/50 border-t border-slate-100">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-500">Active:</span>
            {activeChips.map((chip) => (
              <Badge
                key={chip.key}
                variant="secondary"
                className="pl-2 pr-1.5 py-1 gap-1.5 bg-white border border-slate-200 text-slate-700 hover:border-[#742774] transition-all group"
              >
                <span className="text-xs">
                  <span className="text-slate-500">{chip.label}:</span> {chip.value}
                </span>
                <button
                  onClick={() => removeFilter(chip.filterKey, chip.value)}
                  className="h-3.5 w-3.5 rounded-full hover:bg-slate-200 flex items-center justify-center transition-all"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}