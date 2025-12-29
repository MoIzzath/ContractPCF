import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { OptionItem, FinancialLineItem } from '../types/business-case';
import { DollarSign, TrendingUp, AlertCircle, Download } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';

interface OptionInvestmentCompareViewProps {
  options: OptionItem[];
  lineItems: FinancialLineItem[];
  discountRate?: number;
  inflationRate?: number;
}

export function OptionInvestmentCompareView({
  options,
  lineItems,
  discountRate = 8.0,
  inflationRate = 3.0
}: OptionInvestmentCompareViewProps) {
  // Get all unique categories across all options
  const categories = Array.from(
    new Set(
      lineItems
        .filter(item => item.costType === 'Investment')
        .map(item => item.tier2Category || 'Uncategorized')
    )
  ).sort();

  // Calculate totals for each option
  const calculateOptionTotal = (optionId: string) => {
    return lineItems
      .filter(item => item.optionId === optionId && item.costType === 'Investment')
      .reduce((sum, item) => {
        const yearlyTotal = Object.keys(item)
          .filter(key => key.startsWith('year') && key !== 'yearlyTotal')
          .reduce((yearSum, yearKey) => yearSum + (Number(item[yearKey as keyof FinancialLineItem]) || 0), 0);
        return sum + yearlyTotal;
      }, 0);
  };

  // Calculate category total for a specific option
  const getCategoryTotal = (category: string, optionId: string) => {
    return lineItems
      .filter(
        item =>
          item.optionId === optionId &&
          item.costType === 'Investment' &&
          (item.tier2Category || 'Uncategorized') === category
      )
      .reduce((sum, item) => {
        const yearlyTotal = Object.keys(item)
          .filter(key => key.startsWith('year') && key !== 'yearlyTotal')
          .reduce((yearSum, yearKey) => yearSum + (Number(item[yearKey as keyof FinancialLineItem]) || 0), 0);
        return sum + yearlyTotal;
      }, 0);
  };

  // Calculate NPV (simplified - using discount rate)
  const calculateNPV = (total: number) => {
    return total / Math.pow(1 + discountRate / 100, 1);
  };

  // Find min and max values for highlighting
  const totals = options.map(opt => calculateOptionTotal(opt.id));
  const maxTotal = Math.max(...totals);
  const minTotal = Math.min(...totals);

  // Calculate variance
  const avgTotal = totals.reduce((a, b) => a + b, 0) / totals.length;
  const variance = maxTotal > 0 ? ((maxTotal - minTotal) / minTotal) * 100 : 0;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(0)}%`;
  };

  if (options.length === 0) {
    return (
      <Card className="border-2 border-dashed border-slate-300">
        <div className="flex flex-col items-center justify-center py-16 px-6">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
            <DollarSign className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-slate-900 text-lg mb-2">No Options Defined</h3>
          <p className="text-slate-500 text-center max-w-md text-sm">
            Create options to see investment comparison.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Insights Banner - Compact */}
      <div className="flex items-center gap-6 px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
        <div className="flex items-center gap-3 flex-1">
          <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
            <TrendingUp className="h-4 w-4 text-[#742774]" />
          </div>
          <div className="text-xs text-slate-600">Investment Comparison:</div>
        </div>
        <div className="flex items-center gap-6">
          <div>
            <span className="text-xs text-slate-600">Highest:</span>
            <span className="ml-2 text-sm font-semibold text-slate-900">{formatCurrency(maxTotal)}</span>
          </div>
          <div>
            <span className="text-xs text-slate-600">Lowest:</span>
            <span className="ml-2 text-sm font-semibold text-slate-900">{formatCurrency(minTotal)}</span>
          </div>
          <div>
            <span className="text-xs text-slate-600">Variance:</span>
            <span className="ml-2 text-sm font-semibold text-slate-900">{formatPercent(variance)}</span>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <Card className="overflow-hidden border-slate-200 shadow-md">
        <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="text-slate-900 text-lg">Investment Comparison - All Options</h3>
            <p className="text-sm text-slate-500 mt-0.5">Side-by-side analysis of investment costs</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 w-1/5">
                  Category
                </th>
                {options.map((option) => (
                  <th key={option.id} className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                    <div className="flex flex-col items-end gap-1">
                      <span>{option.name}</span>
                      {option.isPreferred && (
                        <Badge variant="outline" className="text-xs bg-purple-50 text-[#742774] border-[#742774]">
                          ⭐ Preferred
                        </Badge>
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                  Variance
                </th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category, idx) => {
                const categoryTotals = options.map(opt => getCategoryTotal(category, opt.id));
                const maxCategoryTotal = Math.max(...categoryTotals);
                const minCategoryTotal = Math.min(...categoryTotals.filter(t => t > 0));
                const categoryVariance = maxCategoryTotal > 0 && minCategoryTotal > 0
                  ? ((maxCategoryTotal - minCategoryTotal) / minCategoryTotal) * 100
                  : 0;

                return (
                  <tr
                    key={category}
                    className={cn(
                      "border-b border-slate-100 hover:bg-slate-50 transition-colors",
                      idx % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                    )}
                  >
                    <td className="px-6 py-4 text-sm text-slate-700 font-medium">
                      {category}
                    </td>
                    {options.map((option) => {
                      const total = getCategoryTotal(category, option.id);
                      const isMax = total === maxCategoryTotal && total > 0;
                      const isMin = total === minCategoryTotal && total > 0 && minCategoryTotal < maxCategoryTotal;
                      
                      return (
                        <td
                          key={option.id}
                          className={cn(
                            "px-6 py-4 text-sm text-right font-medium",
                            isMax && "bg-red-50 text-red-700",
                            isMin && "bg-green-50 text-green-700",
                            !isMax && !isMin && "text-slate-900"
                          )}
                        >
                          {formatCurrency(total)}
                        </td>
                      );
                    })}
                    <td className="px-6 py-4 text-sm text-right text-slate-600">
                      {categoryVariance > 0 ? formatPercent(categoryVariance) : '-'}
                    </td>
                  </tr>
                );
              })}

              {/* Totals Row */}
              <tr className="border-t-2 border-slate-300 bg-slate-100 font-semibold">
                <td className="px-6 py-4 text-sm text-slate-900">
                  📊 TOTAL INVESTMENT
                </td>
                {options.map((option) => {
                  const total = calculateOptionTotal(option.id);
                  const isMax = total === maxTotal;
                  const isMin = total === minTotal && minTotal < maxTotal;
                  
                  return (
                    <td
                      key={option.id}
                      className={cn(
                        "px-6 py-4 text-sm text-right",
                        isMax && "bg-red-100 text-red-800",
                        isMin && "bg-green-100 text-green-800",
                        !isMax && !isMin && "text-slate-900"
                      )}
                    >
                      {option.isPreferred && '⭐ '}
                      {formatCurrency(total)}
                    </td>
                  );
                })}
                <td className="px-6 py-4 text-sm text-right text-slate-700">
                  {formatPercent(variance)}
                </td>
              </tr>

              {/* NPV Row */}
              <tr className="border-t border-slate-200 bg-purple-50">
                <td className="px-6 py-4 text-sm text-slate-700 font-medium">
                  💰 NPV (Present Value)
                </td>
                {options.map((option) => {
                  const total = calculateOptionTotal(option.id);
                  const npv = calculateNPV(total);
                  
                  return (
                    <td key={option.id} className="px-6 py-4 text-sm text-right text-slate-700 font-medium">
                      {formatCurrency(npv)}
                    </td>
                  );
                })}
                <td className="px-6 py-4"></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Visual Cost Bars */}
        <div className="border-t border-slate-200 bg-gradient-to-br from-slate-50 to-white px-6 py-5">
          <h4 className="text-sm font-semibold text-slate-700 mb-4">Visual Cost Comparison</h4>
          <div className="space-y-3">
            {options.map((option) => {
              const total = calculateOptionTotal(option.id);
              const percentage = maxTotal > 0 ? (total / maxTotal) * 100 : 0;
              
              return (
                <div key={option.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-700 font-medium">
                      {option.name}
                      {option.isPreferred && ' ⭐'}
                    </span>
                    <span className="text-slate-600">{formatPercent(percentage)}</span>
                  </div>
                  <div className="h-8 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                    <div
                      className={cn(
                        "h-full flex items-center justify-end px-3 text-xs font-semibold text-white transition-all duration-500",
                        option.isPreferred
                          ? "bg-gradient-to-r from-[#742774] to-purple-600"
                          : "bg-gradient-to-r from-slate-400 to-slate-500"
                      )}
                      style={{ width: `${percentage}%` }}
                    >
                      {percentage > 15 && formatCurrency(total)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="border-t border-slate-200 bg-slate-50 px-6 py-3">
          <div className="flex items-center gap-6 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-50 border border-green-200 rounded"></div>
              <span>Lowest Cost</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-50 border border-red-200 rounded"></div>
              <span>Highest Cost</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Discount Rate: {discountRate}% | Inflation Rate: {inflationRate}%</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Bottom Insight */}
      <div className="text-center text-sm text-slate-500 italic">
        💡 Use the Download button in the header to export detailed breakdown with all line items and calculations
      </div>
    </div>
  );
}