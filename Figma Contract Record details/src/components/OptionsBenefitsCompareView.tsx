import { useState } from 'react';
import { OptionItem, BenefitLineItem } from '../types/business-case';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { TrendingUp, DollarSign, Target, Calendar, CheckCircle2, AlertTriangle } from 'lucide-react';
import { cn } from './ui/utils';

interface OptionsBenefitsCompareViewProps {
  options: OptionItem[];
  benefitLineItems?: BenefitLineItem[];
}

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export function OptionsBenefitsCompareView({ options, benefitLineItems = [] }: OptionsBenefitsCompareViewProps) {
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
  const canCompare = selectedIds.length >= 2;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getOptionLabel = (id: string) => {
    const index = options.findIndex(opt => opt.id === id);
    return OPTION_LABELS[index] || '?';
  };

  // Get benefits for a specific option
  const getBenefitsForOption = (optionName: string) => {
    return benefitLineItems.filter(b => b.option === optionName);
  };

  // Calculate total benefits by category for an option
  const getBenefitsByCategory = (optionName: string) => {
    const benefits = getBenefitsForOption(optionName);
    const topLine = benefits.filter(b => b.tier1Category === 'Top Line').reduce((sum, b) => sum + b.totalBenefitForecast, 0);
    const bottomLine = benefits.filter(b => b.tier1Category === 'Bottom Line').reduce((sum, b) => sum + b.totalBenefitForecast, 0);
    return { topLine, bottomLine };
  };

  // Calculate 5-year timeline for an option
  const getYearlyBenefits = (optionName: string) => {
    const benefits = getBenefitsForOption(optionName);
    return {
      y1: benefits.reduce((sum, b) => sum + b.y1, 0),
      y2: benefits.reduce((sum, b) => sum + b.y2, 0),
      y3: benefits.reduce((sum, b) => sum + b.y3, 0),
      y4: benefits.reduce((sum, b) => sum + b.y4, 0),
      y5: benefits.reduce((sum, b) => sum + b.y5, 0),
    };
  };

  const getConfidenceBadgeColor = (confidence: string) => {
    switch (confidence) {
      case 'High': return 'bg-green-100 text-green-800 border-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  if (!canCompare) {
    return (
      <div className="flex-1 overflow-auto p-6">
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
                  <h3 className="text-slate-900 font-semibold">Benefits Comparison</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Compare benefits realization across different options</p>
                </div>
              </div>
              {/* Count Badge */}
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs border-purple-200 bg-purple-50 text-purple-700">
                  {selectedIds.length} of {options.length} selected
                </Badge>
              </div>
            </div>
          </div>

          {/* Selection Grid */}
          <div className="p-6 bg-white">
            <div className="max-w-5xl mx-auto">
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-8 text-center">
                <TrendingUp className="h-16 w-16 mx-auto mb-4 text-purple-400" />
                <h3 className="text-slate-900 mb-2">Select Options to Compare Benefits</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Choose at least 2 options to view side-by-side benefit comparison
                </p>

              <div className="grid grid-cols-2 gap-3 max-w-2xl mx-auto">
                {options.map((option, index) => {
                  const isSelected = selectedIds.includes(option.id);
                  const benefits = getBenefitsForOption(option.name);
                  const totalBenefits = benefits.reduce((sum, b) => sum + b.totalBenefitForecast, 0);

                  return (
                    <button
                      key={option.id}
                      onClick={() => toggleOption(option.id)}
                      className={cn(
                        'relative p-4 rounded-lg border-2 text-left transition-all',
                        isSelected
                          ? 'bg-white border-purple-500 shadow-md'
                          : 'bg-white border-slate-200 hover:border-purple-300 hover:shadow'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                            isSelected ? 'bg-purple-100' : 'bg-slate-100'
                          )}
                        >
                          <span className={cn(
                            'text-sm',
                            isSelected ? 'text-purple-700' : 'text-slate-600'
                          )}>
                            {OPTION_LABELS[index]}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="text-sm text-slate-900 truncate">
                              {option.name}
                            </div>
                            {option.isPreferred && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-green-600 flex-shrink-0" />
                            )}
                          </div>
                          <div className="text-xs text-slate-600">
                            Benefits: {formatCurrency(totalBenefits)}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {benefits.length} benefit{benefits.length !== 1 ? 's' : ''}
                          </div>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2">
                          <div className="h-5 w-5 rounded-full bg-purple-600 flex items-center justify-center">
                            <CheckCircle2 className="h-3 w-3 text-white" />
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6">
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
                <h3 className="text-slate-900 font-semibold">Benefits Comparison</h3>
                <p className="text-xs text-slate-600 mt-0.5">Comparing {selectedOptions.length} options side-by-side</p>
              </div>
            </div>
            {/* Actions */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedIds([])}
              className="h-8 text-xs"
            >
              Clear Selection
            </Button>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="p-6 bg-white">
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${selectedOptions.length}, minmax(280px, 1fr))` }}>
            {selectedOptions.map((option, index) => {
              const benefits = getBenefitsForOption(option.name);
              // Use sample data if no benefits defined
              const hasBenefits = benefits.length > 0;
              const totalBenefits = hasBenefits ? benefits.reduce((sum, b) => sum + b.totalBenefitForecast, 0) : 50000;
              const { topLine, bottomLine } = hasBenefits ? getBenefitsByCategory(option.name) : { topLine: 10000, bottomLine: 40000 };

              return (
                <div
                  key={option.id}
                  className={cn(
                    'rounded-lg border-2 bg-white overflow-hidden',
                    option.isPreferred ? 'border-green-500' : 'border-slate-200'
                  )}
                >
                  {/* Option Header */}
                  <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-purple-700">
                          {getOptionLabel(option.id)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-slate-900 mb-1">
                          {option.name}
                        </div>
                        {option.isPreferred && (
                          <Badge className="bg-green-100 text-green-800 border-green-300 text-xs">
                            Preferred
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Total Benefits */}
                  <div className="px-4 py-3 bg-gradient-to-br from-green-50 to-emerald-50 border-b border-slate-200">
                    <div className="text-xs text-slate-600 mb-1">Total Benefits (5yr)</div>
                    <div className="text-xl text-green-700">
                      {formatCurrency(totalBenefits)}
                    </div>
                  </div>

                  {/* Benefits Breakdown */}
                  <div className="px-4 py-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Top Line</span>
                      <span className="text-slate-900">{formatCurrency(topLine)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Bottom Line</span>
                      <span className="text-slate-900">{formatCurrency(bottomLine)}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">Benefit Items</span>
                        <span className="text-slate-900">{hasBenefits ? benefits.length : 3}</span>
                      </div>
                    </div>
                  </div>

                  {/* 5-Year Timeline */}
                  <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
                    <div className="text-xs text-slate-600 mb-2">5-Year Realization</div>
                    {(() => {
                      const yearly = hasBenefits ? getYearlyBenefits(option.name) : { y1: 5000, y2: 10000, y3: 12000, y4: 13000, y5: 10000 };
                      const maxYear = Math.max(yearly.y1, yearly.y2, yearly.y3, yearly.y4, yearly.y5);
                      
                      return (
                        <div className="space-y-1.5">
                          {(['y1', 'y2', 'y3', 'y4', 'y5'] as const).map((year, idx) => {
                            const value = yearly[year];
                            const percentage = maxYear > 0 ? (value / maxYear) * 100 : 0;
                            
                            return (
                              <div key={year} className="flex items-center gap-2">
                                <span className="text-xs text-slate-500 w-8">Y{idx + 1}</span>
                                <div className="flex-1 bg-slate-200 rounded-full h-4 overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                                <span className="text-xs text-slate-700 w-20 text-right">
                                  {formatCurrency(value)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Benefit Items Comparison */}
          <div className="bg-white rounded-lg border border-slate-200">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
              <h3 className="text-sm text-slate-900">Benefit Items Detail</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-2 text-left text-slate-700">Option</th>
                    <th className="px-4 py-2 text-left text-slate-700">Benefit Item</th>
                    <th className="px-4 py-2 text-left text-slate-700">Category</th>
                    <th className="px-4 py-2 text-right text-slate-700">Total Forecast</th>
                    <th className="px-4 py-2 text-left text-slate-700">Owner</th>
                    <th className="px-4 py-2 text-left text-slate-700">KPI</th>
                    <th className="px-4 py-2 text-left text-slate-700">Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {selectedOptions.map((option) => {
                    const benefits = getBenefitsForOption(option.name);
                    
                    if (benefits.length === 0) {
                      return (
                        <tr key={option.id}>
                          <td className="px-4 py-3" colSpan={7}>
                            <div className="flex items-center gap-2 text-slate-500">
                              <AlertTriangle className="h-4 w-4" />
                              <span>No benefits defined for {option.name}</span>
                            </div>
                          </td>
                        </tr>
                      );
                    }

                    return benefits.map((benefit, idx) => (
                      <tr key={benefit.id} className="hover:bg-slate-50">
                        {idx === 0 && (
                          <td
                            className="px-4 py-3 align-top border-r border-slate-200 bg-slate-50"
                            rowSpan={benefits.length}
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                                <span className="text-xs text-purple-700">
                                  {getOptionLabel(option.id)}
                                </span>
                              </div>
                              <span className="text-slate-900">{option.name}</span>
                            </div>
                          </td>
                        )}
                        <td className="px-4 py-3 text-slate-900">{benefit.benefitItem}</td>
                        <td className="px-4 py-3">
                          <div className="space-y-0.5">
                            <div className="text-slate-700">{benefit.tier1Category}</div>
                            <div className="text-slate-500">{benefit.tier2Category}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right text-slate-900">
                          {formatCurrency(benefit.totalBenefitForecast)}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{benefit.owner}</td>
                        <td className="px-4 py-3">
                          <div className="space-y-0.5">
                            <div className="text-slate-700">{benefit.kpiName}</div>
                            <div className="text-slate-500">
                              {benefit.baseline} → {benefit.target}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={getConfidenceBadgeColor(benefit.confidence)}>
                            {benefit.confidence}
                          </Badge>
                        </td>
                      </tr>
                    ));
                  })}
                </tbody>
              </table>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
