import React, { useMemo } from 'react';
import { OptionItem, FinancialLineItem } from '../types/business-case';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { DollarSign, TrendingUp, TrendingDown, AlertCircle, RefreshCw, Crown } from 'lucide-react';
import { cn } from './ui/utils';

interface OptionsTotalCostViewProps {
  options: OptionItem[];
  investmentLineItems: FinancialLineItem[];
  operatingCostLineItems: FinancialLineItem[];
  discountRate?: number;
  inflationRate?: number;
}

interface YearlyTotals {
  year: number;
  investment: number;
  operating: number;
  total: number;
  discountedTotal: number;
}

interface OptionTCO {
  optionId: string;
  optionName: string;
  optionDescription: string;
  isPreferred: boolean;
  yearlyData: YearlyTotals[];
  totalInvestment: number;
  totalOperating: number;
  totalCost: number;
  npv: number;
}

export function OptionsTotalCostView({
  options,
  investmentLineItems,
  operatingCostLineItems,
  discountRate = 8.0,
  inflationRate = 3.0
}: OptionsTotalCostViewProps) {
  
  const tcoData = useMemo(() => {
    const data: OptionTCO[] = [];

    options.forEach(option => {
      // Get investment items for this option (handle both 'option' and 'optionId' field names)
      const optionInvestment = investmentLineItems.filter(item => 
        (item as any).option === option.optionId || (item as any).optionId === option.optionId
      );
      
      // Get operating cost items for this option (handle both 'option' and 'optionId' field names)
      const optionOperating = operatingCostLineItems.filter(item => 
        (item as any).option === option.optionId || (item as any).optionId === option.optionId
      );

      // Collect all unique years
      const allYears = new Set<number>();
      [...optionInvestment, ...optionOperating].forEach(item => {
        for (let year = 1; year <= 10; year++) {
          // Try both y1/y2/y3 and year1/year2/year3 formats
          const yearKey = `y${year}` as keyof FinancialLineItem;
          const yearKeyAlt = `year${year}` as keyof FinancialLineItem;
          const value = (item as any)[yearKey] || (item as any)[yearKeyAlt];
          if (value && parseFloat(String(value)) > 0) {
            allYears.add(year);
          }
        }
      });

      const sortedYears = Array.from(allYears).sort((a, b) => a - b);

      // Calculate yearly totals
      const yearlyData: YearlyTotals[] = sortedYears.map(year => {
        // Try both y1/y2/y3 and year1/year2/year3 formats
        const yearKey = `y${year}` as keyof FinancialLineItem;
        const yearKeyAlt = `year${year}` as keyof FinancialLineItem;
        
        // Sum investment for this year
        const investmentTotal = optionInvestment.reduce((sum, item) => {
          const value = (item as any)[yearKey] || (item as any)[yearKeyAlt];
          return sum + (parseFloat(String(value)) || 0);
        }, 0);

        // Sum operating costs for this year
        const operatingTotal = optionOperating.reduce((sum, item) => {
          const value = (item as any)[yearKey] || (item as any)[yearKeyAlt];
          return sum + (parseFloat(String(value)) || 0);
        }, 0);

        const total = investmentTotal + operatingTotal;
        
        // Calculate discounted value
        const discountFactor = Math.pow(1 + discountRate / 100, year - 1);
        const discountedTotal = total / discountFactor;

        return {
          year,
          investment: investmentTotal,
          operating: operatingTotal,
          total,
          discountedTotal
        };
      });

      // Calculate totals
      const totalInvestment = yearlyData.reduce((sum, y) => sum + y.investment, 0);
      const totalOperating = yearlyData.reduce((sum, y) => sum + y.operating, 0);
      const totalCost = totalInvestment + totalOperating;
      const npv = yearlyData.reduce((sum, y) => sum + y.discountedTotal, 0);

      data.push({
        optionId: option.id,
        optionName: option.name,
        optionDescription: option.description,
        isPreferred: option.isPreferred || false,
        yearlyData,
        totalInvestment,
        totalOperating,
        totalCost,
        npv
      });
    });

    return data;
  }, [options, investmentLineItems, operatingCostLineItems, discountRate]);

  // Get all unique years across all options
  const allYears = useMemo(() => {
    const years = new Set<number>();
    tcoData.forEach(option => {
      option.yearlyData.forEach(y => years.add(y.year));
    });
    return Array.from(years).sort((a, b) => a - b);
  }, [tcoData]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const findLowestNPV = () => {
    if (tcoData.length === 0) return null;
    return tcoData.reduce((min, option) => 
      option.npv < min.npv ? option : min
    );
  };

  const lowestNPVOption = findLowestNPV();

  if (options.length === 0) {
    return (
      <Card className="border-2 border-dashed border-slate-300 m-6">
        <div className="flex flex-col items-center justify-center py-16 px-6">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
            <DollarSign className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-slate-900 text-lg mb-2">No Options Available</h3>
          <p className="text-slate-500 text-center max-w-md text-sm">
            Create options in the Options & Scenarios tab to compare total costs.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#742774] to-purple-700 flex items-center justify-center shadow-md">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-slate-900 text-xl">Total Cost of Ownership</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Investment + Operating Costs across {allYears.length > 0 ? `${allYears.length} year${allYears.length !== 1 ? 's' : ''}` : 'all years'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="border border-purple-200 rounded-lg px-3 py-1.5">
              <div className="text-xs text-slate-600">Period: <span className="font-medium text-slate-900">{allYears.length > 0 ? `${allYears.length}Y` : 'N/A'}</span></div>
            </div>
            <div className="border border-purple-200 rounded-lg px-3 py-1.5">
              <div className="text-xs text-slate-600">Rate: <span className="font-medium text-slate-900">{discountRate.toFixed(1)}%</span></div>
            </div>
            <div className="border border-purple-200 rounded-lg px-3 py-1.5">
              <div className="text-xs text-slate-600">Options: <span className="font-medium text-slate-900">{options.length}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="px-6 pt-4 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {tcoData.map(option => {
            const isLowest = lowestNPVOption?.optionId === option.optionId;
            
            return (
              <Card 
                key={option.optionId}
                className={cn(
                  "relative overflow-hidden transition-all border-2",
                  option.isPreferred 
                    ? "border-amber-300 bg-gradient-to-br from-amber-50 to-yellow-50 shadow-md" 
                    : isLowest
                    ? "border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 shadow-md"
                    : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
                )}
              >
                {option.isPreferred && (
                  <div className="absolute top-0 right-0 bg-gradient-to-br from-amber-400 to-amber-500 px-3 py-1 rounded-bl-lg">
                    <div className="flex items-center gap-1">
                      <Crown className="h-3 w-3 text-white" />
                      <span className="text-[10px] text-white uppercase tracking-wide">Preferred</span>
                    </div>
                  </div>
                )}
                {isLowest && !option.isPreferred && (
                  <div className="absolute top-0 right-0 bg-gradient-to-br from-green-400 to-green-500 px-3 py-1 rounded-bl-lg">
                    <div className="flex items-center gap-1">
                      <TrendingDown className="h-3 w-3 text-white" />
                      <span className="text-[10px] text-white uppercase tracking-wide">Lowest NPV</span>
                    </div>
                  </div>
                )}
                
                <div className="p-5">
                  <div className="mb-4">
                    <h4 className="text-slate-900 mb-1 pr-16">{option.optionName}</h4>
                    {option.optionDescription && (
                      <p className="text-xs text-slate-600 line-clamp-2">{option.optionDescription}</p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-xs text-slate-600">Investment</span>
                      </div>
                      <span className="text-sm font-medium text-slate-900">
                        {formatCurrency(option.totalInvestment)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <div className="flex items-center gap-1.5">
                        <RefreshCw className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-xs text-slate-600">Operating</span>
                      </div>
                      <span className="text-sm font-medium text-slate-900">
                        {formatCurrency(option.totalOperating)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-2 bg-slate-100 rounded-lg px-3">
                      <span className="text-xs text-slate-700">Total Cost</span>
                      <span className="font-medium text-slate-900">
                        {formatCurrency(option.totalCost)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-2 bg-purple-100 rounded-lg px-3">
                      <span className="text-xs text-[#742774]">NPV @ {discountRate}%</span>
                      <span className="font-medium text-[#742774]">
                        {formatCurrency(option.npv)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Year-by-Year Comparison Table */}
      <div className="px-6 pb-6">
        <Card className="overflow-hidden border-slate-200 shadow-sm">
          <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200 px-6 py-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-[#742774]" />
              <h3 className="text-slate-900">Year-by-Year Cost Breakdown</h3>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="text-left py-3 px-4 text-xs text-slate-600 uppercase tracking-wide sticky left-0 bg-slate-50 z-10">
                    Option
                  </th>
                  <th className="text-left py-3 px-4 text-xs text-slate-600 uppercase tracking-wide">
                    Cost Type
                  </th>
                  {allYears.map(year => (
                    <th key={year} className="text-right py-3 px-4 text-xs text-slate-600 uppercase tracking-wide whitespace-nowrap">
                      Year {year}
                    </th>
                  ))}
                  <th className="text-right py-3 px-4 text-xs text-slate-600 uppercase tracking-wide bg-slate-100">
                    Total
                  </th>
                  <th className="text-right py-3 px-4 text-xs text-slate-600 uppercase tracking-wide bg-purple-50">
                    NPV
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {tcoData.map((option, optionIndex) => {
                  const isLowest = lowestNPVOption?.optionId === option.optionId;
                  
                  return (
                    <React.Fragment key={option.optionId}>
                      {/* Investment Row */}
                      <tr className={cn(
                        "hover:bg-slate-50 transition-colors",
                        optionIndex % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                      )}>
                        <td 
                          rowSpan={3} 
                          className="py-3 px-4 sticky left-0 bg-white border-r border-slate-200 z-10"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900">{option.optionName}</span>
                            {option.isPreferred && (
                              <Badge className="bg-amber-100 text-amber-700 border-amber-300 text-[10px] px-1.5 py-0">
                                <Crown className="h-2.5 w-2.5 mr-0.5" />
                                Preferred
                              </Badge>
                            )}
                            {isLowest && !option.isPreferred && (
                              <Badge className="bg-green-100 text-green-700 border-green-300 text-[10px] px-1.5 py-0">
                                <TrendingDown className="h-2.5 w-2.5 mr-0.5" />
                                Lowest
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="py-2 px-4">
                          <div className="flex items-center gap-1.5">
                            <DollarSign className="h-3.5 w-3.5 text-blue-600" />
                            <span className="text-xs text-slate-700">Investment</span>
                          </div>
                        </td>
                        {allYears.map(year => {
                          const yearData = option.yearlyData.find(y => y.year === year);
                          const value = yearData?.investment || 0;
                          return (
                            <td key={year} className="py-2 px-4 text-right text-sm text-slate-900">
                              {value > 0 ? formatCurrency(value) : '—'}
                            </td>
                          );
                        })}
                        <td className="py-2 px-4 text-right text-sm font-medium text-slate-900 bg-slate-100">
                          {formatCurrency(option.totalInvestment)}
                        </td>
                        <td className="py-2 px-4 text-right text-sm text-slate-600 bg-purple-50">
                          —
                        </td>
                      </tr>

                      {/* Operating Row */}
                      <tr className={cn(
                        "hover:bg-slate-50 transition-colors",
                        optionIndex % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                      )}>
                        <td className="py-2 px-4">
                          <div className="flex items-center gap-1.5">
                            <RefreshCw className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-xs text-slate-700">Operating</span>
                          </div>
                        </td>
                        {allYears.map(year => {
                          const yearData = option.yearlyData.find(y => y.year === year);
                          const value = yearData?.operating || 0;
                          return (
                            <td key={year} className="py-2 px-4 text-right text-sm text-slate-900">
                              {value > 0 ? formatCurrency(value) : '—'}
                            </td>
                          );
                        })}
                        <td className="py-2 px-4 text-right text-sm font-medium text-slate-900 bg-slate-100">
                          {formatCurrency(option.totalOperating)}
                        </td>
                        <td className="py-2 px-4 text-right text-sm text-slate-600 bg-purple-50">
                          —
                        </td>
                      </tr>

                      {/* Total Row */}
                      <tr className={cn(
                        "font-medium border-b-2 border-slate-300",
                        optionIndex % 2 === 0 ? "bg-slate-100" : "bg-slate-200/50"
                      )}>
                        <td className="py-2 px-4">
                          <span className="text-sm text-slate-900">Total</span>
                        </td>
                        {allYears.map(year => {
                          const yearData = option.yearlyData.find(y => y.year === year);
                          const value = yearData?.total || 0;
                          return (
                            <td key={year} className="py-2 px-4 text-right text-sm text-slate-900">
                              {value > 0 ? formatCurrency(value) : '—'}
                            </td>
                          );
                        })}
                        <td className="py-2 px-4 text-right font-medium text-slate-900 bg-slate-200">
                          {formatCurrency(option.totalCost)}
                        </td>
                        <td className="py-2 px-4 text-right font-medium text-[#742774] bg-purple-100">
                          {formatCurrency(option.npv)}
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Info Footer */}
      <div className="px-6 pb-6">
        <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-slate-900 mb-1">Understanding TCO Analysis</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong>Total Cost of Ownership (TCO)</strong> combines both upfront investment costs and ongoing operating costs across the project lifecycle. 
                  The <strong>NPV (Net Present Value)</strong> applies the discount rate to account for the time value of money, making it easier to compare options with different cost timing profiles.
                  Lower NPV indicates better financial value when all other factors are equal.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// Add React import for Fragment
import React from 'react';