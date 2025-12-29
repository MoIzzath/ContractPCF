import { useState } from 'react';
import { OptionItem, FinancialLineItem } from '../types/business-case';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DollarSign, Plus, Trash2, ChevronDown, ChevronUp, Star, TrendingUp, MessageSquare } from 'lucide-react';
import { cn } from './ui/utils';

interface OptionInvestmentSectionProps {
  option: OptionItem;
  lineItems: FinancialLineItem[];
  onUpdateLineItems: (lineItems: FinancialLineItem[]) => void;
  discountRate: number;
  inflationRate: number;
  isPreferred?: boolean;
  onAddComment?: (sectionId: string, comment: string) => void;
  onViewComments?: () => void;
  commentCount?: (sectionId: string) => number;
}

// Cost Pool Taxonomy
const COST_POOLS = [
  'Software',
  'Hardware',
  'Services',
  'Personnel',
  'Infrastructure',
  'Facilities',
  'Training',
  'Other'
];

// Sub Category Taxonomy by Cost Pool
const SUB_CATEGORIES: Record<string, string[]> = {
  'Software': ['Licensing', 'Maintenance', 'Development', 'Integration', 'SaaS Subscription'],
  'Hardware': ['Infrastructure', 'End User Devices', 'Networking', 'Storage', 'Security Appliances'],
  'Services': ['Implementation', 'Consulting', 'Support', 'Integration Services', 'Managed Services'],
  'Personnel': ['Permanent Staff', 'Contractors', 'Training', 'Recruitment', 'Benefits'],
  'Infrastructure': ['Cloud Services', 'Data Center', 'Networking', 'Security', 'Backup & DR'],
  'Facilities': ['Office Space', 'Equipment', 'Utilities', 'Furniture', 'Maintenance'],
  'Training': ['End User Training', 'Technical Training', 'Change Management', 'Documentation', 'Workshops'],
  'Other': ['Contingency', 'Travel', 'Marketing', 'Legal', 'Miscellaneous']
};

// Cost Pool color mapping
const COST_POOL_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Software': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-l-blue-500' },
  'Hardware': { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-l-indigo-500' },
  'Services': { bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-l-cyan-500' },
  'Personnel': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-l-purple-500' },
  'Infrastructure': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-l-emerald-500' },
  'Facilities': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-l-orange-500' },
  'Training': { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-l-teal-500' },
  'Other': { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-l-slate-400' }
};

const YEARS = ['y1', 'y2', 'y3', 'y4', 'y5'] as const;
const YEAR_LABELS = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];

export function OptionInvestmentSection({
  option,
  lineItems,
  onUpdateLineItems,
  discountRate,
  inflationRate,
  isPreferred = false,
  onAddComment,
  onViewComments,
  commentCount
}: OptionInvestmentSectionProps) {
  // Removed: const [isExpanded, setIsExpanded] = useState(true);
  // Content now always shown (no nested collapsible)

  // Filter line items for this option
  const optionLineItems = lineItems.filter(item => item.option === option.optionId);

  // Calculate totals for this option
  const calculateTotal = (lineItems: FinancialLineItem[]) => {
    return lineItems.reduce((sum, item) => {
      const yearlyTotal = YEARS.reduce((yearSum, year) => {
        return yearSum + (item[year] || 0);
      }, 0);
      return sum + yearlyTotal;
    }, 0);
  };

  const totalInvestment = calculateTotal(optionLineItems);
  
  // Calculate max year value for progress bar scaling
  const maxYearValue = Math.max(...YEARS.map(year => {
    return optionLineItems.reduce((sum, item) => {
      return sum + (item[year] || 0);
    }, 0);
  }), 1);

  // Helper to get intensity color based on amount
  const getIntensityColor = (amount: number, max: number) => {
    const percentage = (amount / max) * 100;
    if (percentage >= 75) return { bg: 'bg-red-500', label: 'High' };
    if (percentage >= 50) return { bg: 'bg-orange-500', label: 'Medium-High' };
    if (percentage >= 25) return { bg: 'bg-amber-500', label: 'Medium' };
    return { bg: 'bg-green-500', label: 'Low' };
  };

  // Helper to determine if row is high value
  const isHighValueRow = (total: number) => {
    if (totalInvestment === 0) return false;
    return (total / totalInvestment) >= 0.15; // 15% or more of total
  };

  const handleAddLine = () => {
    const newLine: FinancialLineItem = {
      id: crypto.randomUUID(),
      option: option.optionId,
      costPool: 'Software',
      subCategory: 'Licensing',
      item: '',
      expenseType: 'CAPEX',
      fundingClass: '',
      workstream: '',
      ongoing: false,
      depreciationMethod: '',
      usefulLifeYears: 0,
      amount: 0,
      contingencyPercent: 0,
      forecastTotal: 0,
      y1: 0,
      y2: 0,
      y3: 0,
      y4: 0,
      y5: 0,
      riskNotes: '',
    };
    onUpdateLineItems([...lineItems, newLine]);
  };

  const handleUpdateLine = (id: string, field: keyof FinancialLineItem, value: any) => {
    const updated = lineItems.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        // If cost pool changes, reset sub category
        if (field === 'costPool') {
          const newSubCategories = SUB_CATEGORIES[value as string] || [];
          updatedItem.subCategory = newSubCategories[0] || '';
        }
        
        return updatedItem;
      }
      return item;
    });
    onUpdateLineItems(updated);
  };

  const handleDeleteLine = (id: string) => {
    onUpdateLineItems(lineItems.filter(item => item.id !== id));
  };

  // Generate section ID for comments
  const sectionId = `investment-${option.optionId}`;
  const count = commentCount ? commentCount(sectionId) : 0;

  return (
    <Card className="border-2 border-slate-200 overflow-hidden group/card">
      {/* Header - No longer clickable, always expanded */}
      <div 
        className={cn(
          "px-6 py-4 border-b border-slate-200 relative",
          isPreferred ? "bg-gradient-to-r from-purple-50 to-blue-50" : "bg-slate-50"
        )}
      >
        {/* Comment Button - Top Right */}
        {onAddComment && onViewComments && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (onViewComments) {
                onViewComments();
              }
            }}
            className="absolute top-3 right-3 opacity-0 group-hover/card:opacity-100 transition-opacity h-8 w-8 p-0 text-slate-500 hover:text-[#742774] hover:bg-purple-50"
            title={`Comments for ${option.name}`}
          >
            <MessageSquare className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#742774] text-white text-xs rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Button>
        )}

        <div className="flex items-center justify-between pr-10">
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-slate-900">{option.name}</h3>
                {isPreferred && (
                  <Badge className="gap-1.5 bg-[#742774]">
                    <Star className="h-3 w-3" />
                    Preferred
                  </Badge>
                )}
              </div>
              {option.scopeSummary && (
                <p className="text-sm text-slate-600 mt-1">{option.scopeSummary}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Total Investment</div>
              <div className="text-2xl text-slate-900">
                {new Intl.NumberFormat('en-AU', {
                  style: 'currency',
                  currency: 'AUD',
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                }).format(totalInvestment)}
              </div>
            </div>
            <Badge variant="outline" className="text-xs">
              {optionLineItems.length} {optionLineItems.length === 1 ? 'Line' : 'Lines'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Content - Always visible (no conditional rendering) */}
      <div className="px-[22px] py-[10px]">
        {/* Summary Number Blocks - Compact */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
          {YEARS.map((year, idx) => {
            const yearTotal = optionLineItems.reduce((sum, item) => {
              return sum + (item[year] || 0);
            }, 0);
            const intensity = getIntensityColor(yearTotal, maxYearValue);
            const percentage = maxYearValue > 0 ? (yearTotal / maxYearValue) * 100 : 0;
            
            return (
              <div key={year} className="flex-1">
                <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">{YEAR_LABELS[idx]}</div>
                <div className="text-lg text-slate-900">
                  {new Intl.NumberFormat('en-AU', {
                    style: 'currency',
                    currency: 'AUD',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                    notation: 'compact',
                    compactDisplay: 'short'
                  }).format(yearTotal)}
                </div>
                {/* Thin progress bar */}
                <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden mt-1.5">
                  <div 
                    className={cn("h-full transition-all", intensity.bg)}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Investment Table - Full Width */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[140px]">
                    Cost Pool
                  </th>
                  <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[160px]">
                    Sub Category
                  </th>
                  <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider">
                    Description
                  </th>
                  {YEAR_LABELS.map(year => (
                    <th key={year} className="px-3 py-3 text-right text-xs text-slate-700 uppercase tracking-wider w-[110px]">
                      {year}
                    </th>
                  ))}
                  <th className="px-3 py-3 text-right text-xs text-slate-700 uppercase tracking-wider w-[110px]">
                    Total
                  </th>
                  <th className="px-3 py-3 w-12"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {optionLineItems.map((item, idx) => {
                  const rowTotal = YEARS.reduce((sum, year) => {
                    return sum + (item[year] || 0);
                  }, 0);
                  
                  const costPoolColor = COST_POOL_COLORS[item.costPool] || COST_POOL_COLORS['Other'];
                  const isHighValue = isHighValueRow(rowTotal);
                  const availableSubCategories = SUB_CATEGORIES[item.costPool] || [];

                  return (
                    <tr 
                      key={item.id} 
                      className={cn(
                        "transition-colors border-l-4",
                        costPoolColor.border,
                        isHighValue ? costPoolColor.bg : "hover:bg-slate-50"
                      )}
                    >
                      <td className="px-3 py-2.5">
                        <Select
                          value={item.costPool}
                          onValueChange={(value) => handleUpdateLine(item.id, 'costPool', value)}
                        >
                          <SelectTrigger className="h-9 border-slate-300 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {COST_POOLS.map(pool => (
                              <SelectItem key={pool} value={pool}>
                                {pool}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-3 py-2.5">
                        <Select
                          value={item.subCategory}
                          onValueChange={(value) => handleUpdateLine(item.id, 'subCategory', value)}
                        >
                          <SelectTrigger className="h-9 border-slate-300 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {availableSubCategories.map(sub => (
                              <SelectItem key={sub} value={sub}>
                                {sub}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-3 py-2.5 overflow-hidden">
                        <div className="flex items-center gap-2">
                          <Input
                            value={item.item}
                            onChange={(e) => handleUpdateLine(item.id, 'item', e.target.value)}
                            className="h-9 border-slate-300 text-sm min-w-0"
                            placeholder="Enter description..."
                          />
                          {isHighValue && (
                            <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-300 whitespace-nowrap flex-shrink-0">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              High
                            </Badge>
                          )}
                        </div>
                      </td>
                      {YEARS.map(year => (
                        <td key={year} className="px-3 py-2.5">
                          <Input
                            type="number"
                            value={item[year] || 0}
                            onChange={(e) => handleUpdateLine(item.id, year, parseFloat(e.target.value) || 0)}
                            className="h-9 border-slate-300 text-sm text-right"
                          />
                        </td>
                      ))}
                      <td className="px-3 py-2.5 text-right">
                        <div className={cn(
                          "text-sm",
                          isHighValue ? "font-medium text-slate-900" : "text-slate-900"
                        )}>
                          {new Intl.NumberFormat('en-AU', {
                            style: 'currency',
                            currency: 'AUD',
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                          }).format(rowTotal)}
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteLine(item.id)}
                          className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
                {optionLineItems.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
                      No investment lines added yet. Click "Add Line" to get started.
                    </td>
                  </tr>
                )}
              </tbody>
              {optionLineItems.length > 0 && (
                <tfoot className="bg-slate-50 border-t-2 border-slate-300">
                  <tr>
                    <td colSpan={3} className="px-3 py-3 text-slate-700 font-medium">
                      Total for {option.name}
                    </td>
                    {YEARS.map(year => {
                      const yearTotal = optionLineItems.reduce((sum, item) => {
                        return sum + (item[year] || 0);
                      }, 0);
                      return (
                        <td key={year} className="px-3 py-3 text-right">
                          <div className="text-sm text-slate-900">
                            {new Intl.NumberFormat('en-AU', {
                              style: 'currency',
                              currency: 'AUD',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            }).format(yearTotal)}
                          </div>
                        </td>
                      );
                    })}
                    <td className="px-3 py-3 text-right">
                      <div className="text-slate-900">
                        {new Intl.NumberFormat('en-AU', {
                          style: 'currency',
                          currency: 'AUD',
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 0,
                        }).format(totalInvestment)}
                      </div>
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>

        {/* Add Line Button */}
        <div className="mt-4">
          <Button
            onClick={handleAddLine}
            variant="outline"
            size="sm"
            className="border-[#742774] text-[#742774] hover:bg-purple-50"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Investment Line
          </Button>
        </div>
      </div>
    </Card>
  );
}