import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ChevronDown, ChevronRight, Bookmark } from 'lucide-react';
import { useState } from 'react';
import { OptionItem } from '../types/business-case';

interface OptionsFilterSidebarProps {
  options: OptionItem[];
  onFilterChange: (filters: OptionsFilterState) => void;
  activeFilters: OptionsFilterState;
}

export interface OptionsFilterState {
  risks: string[];
  confidence: string[];
  preferred: string[];
  timeToValueRanges: string[];
  npvRanges: string[];
  roiRanges: string[];
  paybackRanges: string[];
  investmentRanges: string[];
  benefitRanges: string[];
}

const RISK_LEVELS = ['Low', 'Medium', 'High', 'Critical'];
const CONFIDENCE_LEVELS = ['Low', 'Medium', 'High'];
const PREFERRED_OPTIONS = ['Preferred', 'Not Preferred'];
const TIME_TO_VALUE_RANGES = [
  '0-3 months',
  '3-6 months',
  '6-12 months',
  '12-24 months',
  '24+ months'
];

const NPV_RANGES = [
  'Negative NPV',
  '$0 - $100K',
  '$100K - $500K',
  '$500K - $1M',
  '$1M - $5M',
  '$5M+'
];

const ROI_RANGES = [
  'Negative ROI',
  '0% - 10%',
  '10% - 25%',
  '25% - 50%',
  '50% - 100%',
  '100%+'
];

const PAYBACK_RANGES = [
  '0-6 months',
  '6-12 months',
  '12-24 months',
  '24-36 months',
  '36+ months'
];

const INVESTMENT_RANGES = [
  '$0 - $100K',
  '$100K - $500K',
  '$500K - $1M',
  '$1M - $5M',
  '$5M+'
];

const BENEFIT_RANGES = [
  '$0 - $100K',
  '$100K - $500K',
  '$500K - $1M',
  '$1M - $5M',
  '$5M+'
];

export function OptionsFilterSidebar({
  options,
  onFilterChange,
  activeFilters
}: OptionsFilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    risk: true,
    confidence: true,
    preferred: false,
    timeToValue: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleRiskToggle = (risk: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.risks, risk]
      : activeFilters.risks.filter(r => r !== risk);
    onFilterChange({ ...activeFilters, risks: updated });
  };

  const handleConfidenceToggle = (confidence: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.confidence, confidence]
      : activeFilters.confidence.filter(c => c !== confidence);
    onFilterChange({ ...activeFilters, confidence: updated });
  };

  const handlePreferredToggle = (preferred: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.preferred, preferred]
      : activeFilters.preferred.filter(p => p !== preferred);
    onFilterChange({ ...activeFilters, preferred: updated });
  };

  const handleTimeToValueToggle = (range: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.timeToValueRanges, range]
      : activeFilters.timeToValueRanges.filter(t => t !== range);
    onFilterChange({ ...activeFilters, timeToValueRanges: updated });
  };

  const handleNpvToggle = (range: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.npvRanges, range]
      : activeFilters.npvRanges.filter(n => n !== range);
    onFilterChange({ ...activeFilters, npvRanges: updated });
  };

  const handleRoiToggle = (range: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.roiRanges, range]
      : activeFilters.roiRanges.filter(r => r !== range);
    onFilterChange({ ...activeFilters, roiRanges: updated });
  };

  const handlePaybackToggle = (range: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.paybackRanges, range]
      : activeFilters.paybackRanges.filter(p => p !== range);
    onFilterChange({ ...activeFilters, paybackRanges: updated });
  };

  const handleInvestmentToggle = (range: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.investmentRanges, range]
      : activeFilters.investmentRanges.filter(i => i !== range);
    onFilterChange({ ...activeFilters, investmentRanges: updated });
  };

  const handleBenefitToggle = (range: string, checked: boolean) => {
    const updated = checked
      ? [...activeFilters.benefitRanges, range]
      : activeFilters.benefitRanges.filter(b => b !== range);
    onFilterChange({ ...activeFilters, benefitRanges: updated });
  };

  const clearAllFilters = () => {
    onFilterChange({
      risks: [],
      confidence: [],
      preferred: [],
      timeToValueRanges: [],
      npvRanges: [],
      roiRanges: [],
      paybackRanges: [],
      investmentRanges: [],
      benefitRanges: []
    });
  };

  const totalActiveFilters = 
    activeFilters.risks.length +
    activeFilters.confidence.length +
    activeFilters.preferred.length +
    activeFilters.timeToValueRanges.length +
    activeFilters.npvRanges.length +
    activeFilters.roiRanges.length +
    activeFilters.paybackRanges.length +
    activeFilters.investmentRanges.length +
    activeFilters.benefitRanges.length;

  const FilterSection = ({ 
    id, 
    label, 
    items, 
    activeItems, 
    onToggle
  }: { 
    id: string; 
    label: string; 
    items: string[]; 
    activeItems: string[]; 
    onToggle: (item: string, checked: boolean) => void;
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
          {items.map((item) => (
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
          ))}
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

      {/* OPTION CHARACTERISTICS */}
      <div className="px-4 py-2 bg-slate-50">
        <h4 className="text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1">
          <Bookmark className="h-3 w-3" />
          Option Characteristics
        </h4>
      </div>

      <FilterSection
        id="risk"
        label="Risk Level"
        items={RISK_LEVELS}
        activeItems={activeFilters.risks}
        onToggle={handleRiskToggle}
      />

      <FilterSection
        id="confidence"
        label="Confidence Level"
        items={CONFIDENCE_LEVELS}
        activeItems={activeFilters.confidence}
        onToggle={handleConfidenceToggle}
      />

      <FilterSection
        id="preferred"
        label="Preferred Status"
        items={PREFERRED_OPTIONS}
        activeItems={activeFilters.preferred}
        onToggle={handlePreferredToggle}
      />

      <FilterSection
        id="timeToValue"
        label="Time to Value"
        items={TIME_TO_VALUE_RANGES}
        activeItems={activeFilters.timeToValueRanges}
        onToggle={handleTimeToValueToggle}
      />

      {/* FINANCIAL PERFORMANCE */}
      <div className="px-4 py-2 bg-slate-50 mt-2">
        <h4 className="text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1">
          <Bookmark className="h-3 w-3" />
          Financial Performance
        </h4>
      </div>

      <FilterSection
        id="npv"
        label="Net Present Value (NPV)"
        items={NPV_RANGES}
        activeItems={activeFilters.npvRanges}
        onToggle={handleNpvToggle}
      />

      <FilterSection
        id="roi"
        label="Return on Investment (ROI)"
        items={ROI_RANGES}
        activeItems={activeFilters.roiRanges}
        onToggle={handleRoiToggle}
      />

      <FilterSection
        id="payback"
        label="Payback Period"
        items={PAYBACK_RANGES}
        activeItems={activeFilters.paybackRanges}
        onToggle={handlePaybackToggle}
      />

      {/* INVESTMENT & BENEFITS */}
      <div className="px-4 py-2 bg-slate-50 mt-2">
        <h4 className="text-xs uppercase tracking-wider text-slate-500">Investment & Benefits</h4>
      </div>

      <FilterSection
        id="investment"
        label="Total Investment"
        items={INVESTMENT_RANGES}
        activeItems={activeFilters.investmentRanges}
        onToggle={handleInvestmentToggle}
      />

      <FilterSection
        id="benefits"
        label="Planned Benefits"
        items={BENEFIT_RANGES}
        activeItems={activeFilters.benefitRanges}
        onToggle={handleBenefitToggle}
      />

      {/* Bottom padding for scrolling */}
      <div className="h-8" />
    </div>
  );
}
