import { useState } from 'react';
import { OptionItem, BenefitLineItem } from '../types/business-case';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { TrendingUp, Plus, Trash2, ChevronDown, ChevronUp, Star, DollarSign, Target } from 'lucide-react';
import { cn } from './ui/utils';

interface OptionFinancialBenefitsSectionProps {
  option: OptionItem;
  benefitLineItems: BenefitLineItem[];
  onUpdateBenefits: (benefits: BenefitLineItem[]) => void;
  isPreferred?: boolean;
}

// Benefit Tier-1 Categories (Financial)
const TIER1_CATEGORIES = [
  'Top Line',
  'Bottom Line'
];

// Tier-2 Categories by Tier-1
const TIER2_CATEGORIES: Record<string, string[]> = {
  'Top Line': [
    'Increase Earnings',
    'Increase Revenue',
    'Expense Reduction',
    'Improve Profit Margins',
    'New Customer Acquisitions',
    'Value of Customer Acquisitions',
    'Ease Effort to Acquire New Accounts',
    'Reduce Customer Churn',
    'Improve Positioning',
    'Strengthen/Grow Partnerships'
  ],
  'Bottom Line': [
    'Improve Employee Productivity',
    'Free Up Staff Time',
    'Reduce Error Rate',
    'Improve Speed of Decisions',
    'Reduce Space Requirements',
    'Reduce Staffing Requirements',
    'Improve Product Quality',
    'Reduce Costs',
    'Cost Avoidance',
    'Reduce/Mitigate Competitive Risk',
    'Reputational Risk',
    'Reduce/Mitigate Liability Risk',
    'Avoid Regulatory Warnings',
    'Avoid Non-Compliance Penalties',
    'Improve Staff Retention'
  ]
};

// Tier-1 color mapping
const TIER1_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Top Line': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-l-green-500' },
  'Bottom Line': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-l-blue-500' }
};

const YEARS = ['y1', 'y2', 'y3', 'y4', 'y5'] as const;
const YEAR_LABELS = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];

export function OptionFinancialBenefitsSection({
  option,
  benefitLineItems,
  onUpdateBenefits,
  isPreferred = false
}: OptionFinancialBenefitsSectionProps) {
  // Removed: const [isExpanded, setIsExpanded] = useState(true);
  // Content now always shown (no nested collapsible)

  // Filter benefit items for this option (only financial categories: Top Line & Bottom Line)
  const optionBenefits = benefitLineItems.filter(item => 
    item.option === option.optionId && 
    (item.tier1Category === 'Top Line' || 
     item.tier1Category === 'Bottom Line')
  );

  // Calculate totals for this option
  const calculateTotal = (benefits: BenefitLineItem[]) => {
    return benefits.reduce((sum, item) => {
      const yearlyTotal = YEARS.reduce((yearSum, year) => {
        return yearSum + (item[year] || 0);
      }, 0);
      return sum + yearlyTotal;
    }, 0);
  };

  const totalBenefits = calculateTotal(optionBenefits);
  
  // Calculate max year value for progress bar scaling
  const maxYearValue = Math.max(...YEARS.map(year => {
    return optionBenefits.reduce((sum, item) => {
      return sum + (item[year] || 0);
    }, 0);
  }), 1);

  // Helper to get intensity color based on amount
  const getIntensityColor = (amount: number, max: number) => {
    const percentage = (amount / max) * 100;
    if (percentage >= 75) return { bg: 'bg-green-500', label: 'High' };
    if (percentage >= 50) return { bg: 'bg-emerald-500', label: 'Medium-High' };
    if (percentage >= 25) return { bg: 'bg-teal-500', label: 'Medium' };
    return { bg: 'bg-blue-500', label: 'Low' };
  };

  // Helper to determine if row is high value
  const isHighValueRow = (total: number) => {
    if (totalBenefits === 0) return false;
    return (total / totalBenefits) >= 0.15; // 15% or more of total
  };

  const handleAddBenefit = () => {
    const newBenefit: BenefitLineItem = {
      id: crypto.randomUUID(),
      option: option.optionId,
      benefitItem: '',
      tier1Category: 'Top Line' as any,
      tier2Category: 'Increase Revenue',
      totalBenefitForecast: 0,
      riskNotes: '',
      certaintyBest: 100,
      certaintyWorst: 80,
      y1: 0,
      y2: 0,
      y3: 0,
      y4: 0,
      y5: 0,
      owner: '',
      kpiName: '',
      baseline: '',
      target: '',
      cadence: 'Quarterly',
      realisationStart: '',
      realisationEnd: '',
      lagMonths: 0,
      confidence: 'Medium',
    };
    onUpdateBenefits([...benefitLineItems, newBenefit]);
  };

  const handleUpdateBenefit = (id: string, field: keyof BenefitLineItem, value: any) => {
    const updated = benefitLineItems.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        // If tier1 category changes, reset tier2 category
        if (field === 'tier1Category') {
          const newTier2Categories = TIER2_CATEGORIES[value as string] || [];
          updatedItem.tier2Category = newTier2Categories[0] as any;
        }
        
        // Recalculate total benefit forecast
        if (field.startsWith('y')) {
          updatedItem.totalBenefitForecast = 
            (updatedItem.y1 || 0) + 
            (updatedItem.y2 || 0) + 
            (updatedItem.y3 || 0) + 
            (updatedItem.y4 || 0) + 
            (updatedItem.y5 || 0);
        }
        
        return updatedItem;
      }
      return item;
    });
    onUpdateBenefits(updated);
  };

  const handleDeleteBenefit = (id: string) => {
    onUpdateBenefits(benefitLineItems.filter(item => item.id !== id));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatCurrencyCompact = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact',
      compactDisplay: 'short'
    }).format(amount);
  };

  return (
    <Card className="border-2 border-slate-200 overflow-hidden">
      {/* Header - No longer clickable, always expanded */}
      <div 
        className={cn(
          "px-6 py-4 border-b border-slate-200",
          isPreferred ? "bg-gradient-to-r from-purple-50 to-blue-50" : "bg-slate-50"
        )}
      >
        <div className="flex items-center justify-between">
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
              <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Total Financial Benefits</div>
              <div className="text-2xl text-slate-900">
                {formatCurrency(totalBenefits)}
              </div>
            </div>
            <Badge variant="outline" className="text-xs">
              {optionBenefits.length} {optionBenefits.length === 1 ? 'Benefit' : 'Benefits'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Content - Always visible (no conditional rendering) */}
      <div className="p-4">
        {/* Summary Number Blocks - Compact */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
          {YEARS.map((year, idx) => {
            const yearTotal = optionBenefits.reduce((sum, item) => {
              return sum + (item[year] || 0);
            }, 0);
            const intensity = getIntensityColor(yearTotal, maxYearValue);
            const percentage = maxYearValue > 0 ? (yearTotal / maxYearValue) * 100 : 0;
            
            return (
              <div key={year} className="flex-1">
                <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">{YEAR_LABELS[idx]}</div>
                <div className="text-lg text-slate-900">
                  {formatCurrencyCompact(yearTotal)}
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

        {/* Benefits Table - Full Width */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[120px]">
                    Category
                  </th>
                  <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[160px]">
                    Sub Category
                  </th>
                  <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[100px]">
                    Confidence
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
                {optionBenefits.length > 0 ? (
                  optionBenefits.map((item) => {
                    const rowTotal = YEARS.reduce((sum, year) => {
                      return sum + (item[year] || 0);
                    }, 0);
                    
                    const tier1Color = TIER1_COLORS[item.tier1Category] || TIER1_COLORS['Top Line'];
                    const isHighValue = isHighValueRow(rowTotal);
                    const availableTier2Categories = TIER2_CATEGORIES[item.tier1Category] || [];

                    return (
                      <tr 
                        key={item.id} 
                        className={cn(
                          "transition-colors border-l-4",
                          tier1Color.border,
                          isHighValue ? tier1Color.bg : "hover:bg-slate-50"
                        )}
                      >
                        <td className="px-3 py-2.5 w-[140px]">
                          <Select
                            value={item.tier1Category}
                            onValueChange={(value) => handleUpdateBenefit(item.id, 'tier1Category', value)}
                          >
                            <SelectTrigger className="h-9 border-slate-300 text-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {TIER1_CATEGORIES.map(cat => (
                                <SelectItem key={cat} value={cat}>
                                  {cat}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="px-3 py-2.5 w-[160px]">
                          <Select
                            value={item.tier2Category}
                            onValueChange={(value) => handleUpdateBenefit(item.id, 'tier2Category', value)}
                          >
                            <SelectTrigger className="h-9 border-slate-300 text-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {availableTier2Categories.map(sub => (
                                <SelectItem key={sub} value={sub}>
                                  {sub}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="px-3 py-2.5 w-[100px]">
                          <Select
                            value={item.confidence}
                            onValueChange={(value) => handleUpdateBenefit(item.id, 'confidence', value)}
                          >
                            <SelectTrigger className="h-9 border-slate-300 text-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Low">Low</SelectItem>
                              <SelectItem value="Medium">Medium</SelectItem>
                              <SelectItem value="High">High</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        {YEARS.map(year => (
                          <td key={year} className="px-3 py-2.5 w-[110px]">
                            <Input
                              type="number"
                              value={item[year] || 0}
                              onChange={(e) => handleUpdateBenefit(item.id, year, parseFloat(e.target.value) || 0)}
                              className="h-9 border-slate-300 text-sm text-right"
                              min="0"
                              step="1000"
                            />
                          </td>
                        ))}
                        <td className="px-3 py-2.5 text-right w-[110px]">
                          <div className="text-sm text-slate-900">
                            {formatCurrency(rowTotal)}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 w-12">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteBenefit(item.id)}
                            className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={9} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                          <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <h4 className="text-slate-900 mb-1">No Financial Benefits Added</h4>
                          <p className="text-sm text-slate-500">Add financial benefits for this option to track expected returns</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Benefit Button */}
        <div className="mt-4 flex justify-end">
          <Button
            onClick={handleAddBenefit}
            variant="outline"
            size="sm"
            className="gap-2 border-[#742774] text-[#742774] hover:bg-purple-50"
          >
            <Plus className="h-4 w-4" />
            Add Financial Benefit
          </Button>
        </div>
      </div>
    </Card>
  );
}