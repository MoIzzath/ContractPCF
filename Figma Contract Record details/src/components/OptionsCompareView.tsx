import { useState } from 'react';
import { OptionItem } from '../types/business-case';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AlertTriangle, CheckCircle2, XCircle, TrendingUp, DollarSign, Calendar, Star } from 'lucide-react';
import { cn } from './ui/utils';

interface OptionsCompareViewProps {
  options: OptionItem[];
}

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export function OptionsCompareView({ options }: OptionsCompareViewProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleOption = (id: string) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const selectedOptions = options.filter(opt => selectedIds.includes(opt.id));
  const canCompare = selectedIds.length >= 3;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getConfidenceBadgeColor = (confidence: string) => {
    switch (confidence) {
      case 'High': return 'bg-green-100 text-green-800 border-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getOptionLabel = (id: string) => {
    const index = options.findIndex(opt => opt.id === id);
    return OPTION_LABELS[index] || '?';
  };

  const ScenarioBar = ({ option }: { option: OptionItem }) => {
    const best = option.netCashFlowBest || 0;
    const base = option.netCashFlowBase || 0;
    const worst = option.netCashFlowWorst || 0;
    
    const maxAbs = Math.max(Math.abs(best), Math.abs(base), Math.abs(worst));
    
    const getBarWidth = (value: number) => {
      if (maxAbs === 0) return 0;
      return (Math.abs(value) / maxAbs) * 100;
    };
    
    const BarRow = ({ label, value, color }: { label: string; value: number; color: string }) => {
      const width = getBarWidth(value);
      const isNegative = value < 0;
      
      return (
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600 w-14">{label}</span>
          <div className="flex-1 flex items-center gap-1">
            {isNegative ? (
              <>
                <div className="flex-1 flex justify-end">
                  <div
                    className="h-5 rounded"
                    style={{ 
                      width: `${width}%`,
                      backgroundColor: color,
                      opacity: 0.8
                    }}
                  />
                </div>
                <div className="w-0.5 h-6 bg-slate-300" />
                <div className="flex-1" />
              </>
            ) : (
              <>
                <div className="flex-1" />
                <div className="w-0.5 h-6 bg-slate-300" />
                <div className="flex-1">
                  <div
                    className="h-5 rounded"
                    style={{ 
                      width: `${width}%`,
                      backgroundColor: color,
                      opacity: 0.8
                    }}
                  />
                </div>
              </>
            )}
          </div>
          <span className="text-xs font-medium text-slate-900 w-20 text-right">
            {formatCurrency(value)}
          </span>
        </div>
      );
    };
    
    return (
      <div className="bg-slate-50 px-4 py-3 border-t border-slate-200">
        <div className="mb-2">
          <span className="text-xs font-medium text-slate-700">Net Cash Flow Scenarios</span>
        </div>
        <div className="space-y-1.5">
          <BarRow label="Best" value={best} color="#10b981" />
          <BarRow label="Base" value={base} color="#742774" />
          <BarRow label="Worst" value={worst} color="#ef4444" />
        </div>
      </div>
    );
  };

  const OptionCard = ({ option }: { option: OptionItem }) => {
    const label = getOptionLabel(option.id);
    
    return (
      <div className="flex-1 min-w-[280px] max-w-[360px]">
        <div className="bg-white border-2 border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-all">
          {/* Card Header */}
          <div 
            className="px-5 py-4 border-b border-slate-200"
            style={{ backgroundColor: option.isPreferred ? '#742774' : '#f8f9fa' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className={cn(
                      'flex items-center justify-center h-7 w-7 rounded-full text-xs font-medium',
                      option.isPreferred ? 'bg-white/20 text-white' : 'bg-[#742774] text-white'
                    )}
                  >
                    {label}
                  </div>
                  {option.isPreferred && (
                    <Star className="h-4 w-4 fill-white text-white" />
                  )}
                </div>
                <h3 className={cn(
                  "font-medium",
                  option.isPreferred ? "text-white" : "text-slate-900"
                )}>
                  {option.name}
                </h3>
                <p className={cn(
                  "text-xs mt-0.5",
                  option.isPreferred ? "text-purple-100" : "text-slate-600"
                )}>
                  {option.optionId}
                </p>
              </div>
            </div>
          </div>

          {/* Card Body - Metrics */}
          <div className="p-5 space-y-4">
            {/* Financial Metrics */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-slate-500" />
                  <span className="text-xs text-slate-600 font-medium">Total Investment</span>
                </div>
                <span className="text-slate-900 font-medium">
                  {formatCurrency(option.totalInvestment)}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-xs text-slate-600 font-medium">Benefits Planned</span>
                </div>
                <span className="text-green-700 font-medium">
                  {formatCurrency(option.benefitsPlanned)}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-slate-500" />
                  <span className="text-xs text-slate-600 font-medium">NPV</span>
                </div>
                <span className={cn(
                  "font-medium",
                  option.npv > 0 ? "text-green-700" : "text-red-700"
                )}>
                  {formatCurrency(option.npv)}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-slate-500" />
                  <span className="text-xs text-slate-600 font-medium">ROI</span>
                </div>
                <span className="text-slate-900 font-medium">
                  {option.roiPercent.toFixed(1)}%
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-500" />
                  <span className="text-xs text-slate-600 font-medium">Payback Period</span>
                </div>
                <span className="text-slate-900 font-medium">
                  {option.paybackMonths} months
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-500" />
                  <span className="text-xs text-slate-600 font-medium">Time to Value</span>
                </div>
                <span className="text-slate-900 font-medium">
                  {option.timeToValueMonths} months
                </span>
              </div>
            </div>

            {/* Risk & Confidence */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-600" />
                  <span className="text-xs text-slate-600 font-medium">Risk Level</span>
                </div>
                <Badge className={cn('text-xs border', getRiskBadgeColor(option.risk))}>
                  {option.risk}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-xs text-slate-600 font-medium">Confidence</span>
                </div>
                <Badge className={cn('text-xs border', getConfidenceBadgeColor(option.confidence))}>
                  {option.confidence}
                </Badge>
              </div>
            </div>
          </div>

          {/* Scenario Mini-Bars */}
          <ScenarioBar option={option} />
        </div>
      </div>
    );
  };

  if (options.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-slate-600">No options available to compare</p>
          <p className="text-xs text-slate-500 mt-2">Create options in the List tab first</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto p-6">
      {/* Card Container */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden" style={{ borderLeft: '4px solid #742774' }}>
        {/* Card Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-white">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              {/* Icon Badge */}
              <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              {/* Title & Description */}
              <div>
                <h3 className="text-slate-900 font-semibold">Options Comparison</h3>
                <p className="text-xs text-slate-600 mt-0.5">Compare multiple options side-by-side with scenario analysis</p>
              </div>
            </div>
            {/* Count Badge */}
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs border-purple-200 bg-purple-50 text-purple-700">
                {options.length} option{options.length !== 1 ? 's' : ''}
              </Badge>
            </div>
          </div>
        </div>

        {/* Selection Area */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-slate-700 font-medium text-sm">Select Options to Compare</h4>
                <p className="text-xs text-slate-600 mt-0.5">Choose at least 3 options for comparison</p>
              </div>
            {selectedIds.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedIds([])}
                className="h-8 text-xs"
              >
                Clear Selection
              </Button>
            )}
          </div>

          {/* Option Chips */}
          <div className="flex flex-wrap gap-2">
            {options.map((option, index) => {
              const isSelected = selectedIds.includes(option.id);
              const label = OPTION_LABELS[index];
              
              return (
                <button
                  key={option.id}
                  onClick={() => toggleOption(option.id)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all',
                    isSelected
                      ? 'border-[#742774] bg-purple-50'
                      : 'border-slate-300 bg-white hover:border-slate-400'
                  )}
                >
                  <div
                    className={cn(
                      'flex items-center justify-center h-6 w-6 rounded-full text-xs font-medium',
                      isSelected
                        ? 'bg-[#742774] text-white'
                        : 'bg-slate-200 text-slate-700'
                    )}
                  >
                    {label}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'text-sm font-medium',
                      isSelected ? 'text-slate-900' : 'text-slate-700'
                    )}>
                      {option.name}
                    </span>
                    {option.isPreferred && (
                      <Star className="h-3.5 w-3.5 fill-[#742774] text-[#742774]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selection Status */}
          <div className="flex items-center gap-2">
            {selectedIds.length < 3 ? (
              <div className="flex items-center gap-1.5 text-xs text-amber-700">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Select at least {3 - selectedIds.length} more option{3 - selectedIds.length !== 1 ? 's' : ''} to enable comparison</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-green-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{selectedIds.length} options selected for comparison</span>
              </div>
            )}
            </div>
          </div>
        </div>

        {/* Comparison Cards */}
        {canCompare ? (
          <div className="bg-white">
            <div className="p-6">
              <div className="flex gap-4 overflow-x-auto pb-4">
                {selectedOptions.map((option) => (
                  <OptionCard key={option.id} option={option} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-20 bg-white">
            <div className="text-center">
              <AlertTriangle className="h-12 w-12 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-600">Select at least 3 options to view comparison</p>
              <p className="text-xs text-slate-500 mt-2">Choose options using the chips above</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
