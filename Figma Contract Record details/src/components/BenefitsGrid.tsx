import { useState } from 'react';
import { BenefitLineItem, OptionItem } from '../types/business-case';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Sparkles, Plus, Trash2, ChevronDown, ChevronUp, Star, Award } from 'lucide-react';
import { cn } from './ui/utils';

interface BenefitsGridProps {
  benefits: BenefitLineItem[];
  onUpdateBenefits: (benefits: BenefitLineItem[]) => void;
  options?: OptionItem[];
}

// Non-Financial Benefit Dimensions
const DIMENSIONS = [
  'Customer',
  'Workforce',
  'Governance',
  'Operations',
  'Innovation',
  'Sustainability',
  'Risk Management',
  'Brand & Reputation'
] as const;

// Benefit Categories by Type
const NON_FINANCIAL_CATEGORIES: Record<string, string[]> = {
  'Operational': [
    'Process Efficiency',
    'Service Quality',
    'Operational Resilience',
    'Resource Optimization',
    'Automation',
    'Scalability'
  ],
  'Strategic': [
    'Market Position',
    'Competitive Advantage',
    'Strategic Alignment',
    'Future Readiness',
    'Partnership Enablement',
    'Capability Building'
  ],
  'Customer': [
    'Customer Satisfaction',
    'Customer Experience',
    'Customer Retention',
    'Service Accessibility',
    'Customer Trust',
    'Customer Engagement'
  ],
  'Quality': [
    'Data Quality',
    'Product Quality',
    'Compliance Quality',
    'Reporting Quality',
    'Decision Quality',
    'Service Reliability'
  ]
};

// Tier-1 Categories (Non-Financial Only)
const TIER1_CATEGORIES = [
  'Operational',
  'Strategic',
  'Customer',
  'Quality'
];

// Tier-1 color mapping
const TIER1_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Operational': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-l-blue-500' },
  'Strategic': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-l-purple-500' },
  'Customer': { bg: 'bg-pink-50', text: 'text-pink-700', border: 'border-l-pink-500' },
  'Quality': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-l-amber-500' }
};

// Dimension color mapping
const DIMENSION_COLORS: Record<string, { bg: string; text: string }> = {
  'Customer': { bg: 'bg-pink-100', text: 'text-pink-700' },
  'Workforce': { bg: 'bg-indigo-100', text: 'text-indigo-700' },
  'Governance': { bg: 'bg-slate-100', text: 'text-slate-700' },
  'Operations': { bg: 'bg-blue-100', text: 'text-blue-700' },
  'Innovation': { bg: 'bg-purple-100', text: 'text-purple-700' },
  'Sustainability': { bg: 'bg-green-100', text: 'text-green-700' },
  'Risk Management': { bg: 'bg-orange-100', text: 'text-orange-700' },
  'Brand & Reputation': { bg: 'bg-rose-100', text: 'text-rose-700' }
};

interface OptionSectionProps {
  option: OptionItem;
  benefits: BenefitLineItem[];
  allBenefits: BenefitLineItem[];
  onUpdateBenefits: (benefits: BenefitLineItem[]) => void;
  isPreferred?: boolean;
}

function OptionBenefitSection({ option, benefits, allBenefits, onUpdateBenefits, isPreferred }: OptionSectionProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  // Calculate dimension summary
  const dimensionSummary = benefits.reduce((acc, item) => {
    const dim = item.dimension || 'Unspecified';
    acc[dim] = (acc[dim] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Get top 3 dimensions
  const topDimensions = Object.entries(dimensionSummary)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  // Calculate average strategic impact
  const avgImpact = benefits.length > 0
    ? benefits.reduce((sum, item) => sum + (item.strategicImpactScore || 0), 0) / benefits.length
    : 0;

  const handleAddBenefit = () => {
    const newBenefit: BenefitLineItem = {
      id: crypto.randomUUID(),
      option: option.optionId,
      benefitItem: '',
      tier1Category: 'Operational',
      tier2Category: 'Process Efficiency',
      dimension: 'Operations',
      strategicImpactScore: 3,
      nonFinancialNotes: '',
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
    onUpdateBenefits([...allBenefits, newBenefit]);
  };

  const handleUpdateBenefit = (id: string, field: keyof BenefitLineItem, value: any) => {
    const updated = allBenefits.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        // If tier1 category changes, reset tier2 category
        if (field === 'tier1Category') {
          const newTier2Categories = NON_FINANCIAL_CATEGORIES[value as string] || [];
          updatedItem.tier2Category = newTier2Categories[0];
        }
        
        return updatedItem;
      }
      return item;
    });
    onUpdateBenefits(updated);
  };

  const handleDeleteBenefit = (id: string) => {
    onUpdateBenefits(allBenefits.filter(item => item.id !== id));
  };

  const renderImpactStars = (score: number = 0) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "h-4 w-4",
              star <= score ? "fill-amber-400 text-amber-400" : "text-slate-300"
            )}
          />
        ))}
      </div>
    );
  };

  return (
    <Card className="border-2 border-slate-200 overflow-hidden">
      {/* Header */}
      <div 
        className={cn(
          "px-6 py-4 border-b border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors",
          isPreferred ? "bg-gradient-to-r from-purple-50 to-blue-50" : "bg-slate-50"
        )}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4 text-slate-600" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-600" />
              )}
            </Button>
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
              <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Total Benefits</div>
              <div className="text-2xl text-slate-900">
                {benefits.length}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Avg Impact</div>
              <div className="flex items-center gap-2">
                {renderImpactStars(Math.round(avgImpact))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-6">
          {/* Benefits Table */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full table-fixed">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[120px]">
                      Type
                    </th>
                    <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[140px]">
                      Category
                    </th>
                    <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[140px]">
                      Dimension
                    </th>
                    <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider">
                      Benefit Name
                    </th>
                    <th className="px-3 py-3 text-center text-xs text-slate-700 uppercase tracking-wider w-[140px]">
                      Strategic Impact
                    </th>
                    <th className="px-3 py-3 text-left text-xs text-slate-700 uppercase tracking-wider w-[200px]">
                      Notes
                    </th>
                    <th className="px-3 py-3 w-12"></th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {benefits.length > 0 ? (
                    benefits.map((item) => {
                      const tier1Color = TIER1_COLORS[item.tier1Category] || TIER1_COLORS['Operational'];
                      const availableTier2Categories = NON_FINANCIAL_CATEGORIES[item.tier1Category] || [];

                      return (
                        <tr 
                          key={item.id} 
                          className={cn(
                            "transition-colors border-l-4 hover:bg-slate-50",
                            tier1Color.border
                          )}
                        >
                          <td className="px-3 py-2.5 w-[120px]">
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
                          <td className="px-3 py-2.5 w-[140px]">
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
                          <td className="px-3 py-2.5 w-[140px]">
                            <Select
                              value={item.dimension || 'Operations'}
                              onValueChange={(value) => handleUpdateBenefit(item.id, 'dimension', value)}
                            >
                              <SelectTrigger className="h-9 border-slate-300 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {DIMENSIONS.map(dim => (
                                  <SelectItem key={dim} value={dim}>
                                    {dim}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="px-3 py-2.5">
                            <Input
                              value={item.benefitItem}
                              onChange={(e) => handleUpdateBenefit(item.id, 'benefitItem', e.target.value)}
                              placeholder="Enter benefit name..."
                              className="h-9 border-slate-300 text-sm"
                            />
                          </td>
                          <td className="px-3 py-2.5 w-[140px]">
                            <Select
                              value={String(item.strategicImpactScore || 3)}
                              onValueChange={(value) => handleUpdateBenefit(item.id, 'strategicImpactScore', parseInt(value))}
                            >
                              <SelectTrigger className="h-9 border-slate-300 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {[1, 2, 3, 4, 5].map(score => (
                                  <SelectItem key={score} value={String(score)}>
                                    <div className="flex items-center gap-2">
                                      <span>{score}</span>
                                      {renderImpactStars(score)}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="px-3 py-2.5 w-[200px]">
                            <Textarea
                              value={item.nonFinancialNotes || ''}
                              onChange={(e) => handleUpdateBenefit(item.id, 'nonFinancialNotes', e.target.value)}
                              placeholder="Add notes..."
                              className="h-9 min-h-9 border-slate-300 text-sm resize-none"
                              rows={1}
                            />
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
                      <td colSpan={7} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                            <Sparkles className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="text-slate-900 mb-1">No Business Benefits Added</h4>
                            <p className="text-sm text-slate-500">Add non-financial benefits for this option to track strategic value</p>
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
              Add Business Benefit
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

export function BenefitsGrid({ benefits, onUpdateBenefits, options = [] }: BenefitsGridProps) {
  // Group benefits by option
  const benefitsByOption = options.map(option => ({
    option,
    benefits: benefits.filter(b => b.option === option.optionId)
  }));

  // Calculate overall summary
  const totalBenefits = benefits.length;
  const avgImpact = benefits.length > 0
    ? benefits.reduce((sum, item) => sum + (item.strategicImpactScore || 0), 0) / benefits.length
    : 0;

  // Get all dimension counts
  const allDimensionSummary = benefits.reduce((acc, item) => {
    const dim = item.dimension || 'Unspecified';
    acc[dim] = (acc[dim] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Get top 3 dimensions overall
  const topDimensionsOverall = Object.entries(allDimensionSummary)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  const renderImpactStars = (score: number = 0) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "h-4 w-4",
              star <= score ? "fill-amber-400 text-amber-400" : "text-slate-300"
            )}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="text-sm text-slate-600 mb-4">Comprehensive Non-Financial Benefits Tracking</div>
        
        {/* Overall Summary */}
        {totalBenefits > 0 && (
          <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 via-white to-blue-50 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-[#742774] flex items-center justify-center shadow-md">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-slate-900">Business Benefits Summary</h3>
                  <p className="text-sm text-slate-600">Non-financial strategic value across all options</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* Total Benefits */}
                <Card className="p-4 border-slate-200 bg-white">
                  <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">Total Benefits</div>
                  <div className="text-3xl text-slate-900">{totalBenefits}</div>
                  <p className="text-xs text-slate-600 mt-1">Across {options.length} options</p>
                </Card>

                {/* Average Impact */}
                <Card className="p-4 border-slate-200 bg-white">
                  <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">Average Strategic Impact</div>
                  <div className="flex items-center gap-2 mt-1">
                    {renderImpactStars(Math.round(avgImpact))}
                    <span className="text-sm text-slate-600">({avgImpact.toFixed(1)})</span>
                  </div>
                </Card>

                {/* Top Dimensions */}
                <Card className="p-4 border-slate-200 bg-white">
                  <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">Top Impacted Dimensions</div>
                  <div className="space-y-1 mt-1">
                    {topDimensionsOverall.slice(0, 3).map(([dim, count], idx) => {
                      const colors = DIMENSION_COLORS[dim] || { bg: 'bg-slate-100', text: 'text-slate-700' };
                      return (
                        <div key={dim} className="flex items-center justify-between text-sm">
                          <Badge variant="outline" className={cn("text-xs border-0", colors.bg, colors.text)}>
                            {dim}
                          </Badge>
                          <span className="text-slate-600">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            </div>
          </Card>
        )}

        {/* Per-Option Sections */}
        {benefitsByOption.length > 0 ? (
          <div className="space-y-4">
            {benefitsByOption.map(({ option, benefits: optionBenefits }) => (
              <OptionBenefitSection
                key={option.id}
                option={option}
                benefits={optionBenefits}
                allBenefits={benefits}
                onUpdateBenefits={onUpdateBenefits}
                isPreferred={option.isPreferred}
              />
            ))}
          </div>
        ) : (
          <Card className="border-2 border-dashed border-slate-300">
            <div className="flex flex-col items-center justify-center py-16 px-6">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="text-slate-900 text-lg mb-2">No Options Available</h3>
              <p className="text-slate-500 text-center max-w-md text-sm">
                Create options in the Options & Scenarios tab to start tracking business benefits.
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
