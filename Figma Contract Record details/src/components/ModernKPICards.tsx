import { ArrowUp, ArrowDown } from 'lucide-react';

interface ModernKPICardsProps {
  businessCases: any[];
}

export function ModernKPICards({ businessCases }: ModernKPICardsProps) {
  const total = businessCases.length;
  
  const totalNPV = businessCases.reduce((sum, bc) => sum + bc.npv, 0);
  const totalBenefitPlanned = businessCases.reduce((sum, bc) => sum + bc.benefitPlannedTotal, 0);
  const totalInvestment = businessCases.reduce((sum, bc) => sum + (bc.capexTotal || 0) + (bc.opexTotal || 0), 0);

  // Calculate year-specific investment totals
  const investment2025 = businessCases.reduce((sum, bc) => {
    if (!bc.financialLineItems) return sum;
    return sum + bc.financialLineItems.reduce((itemSum: number, item: any) => itemSum + (item.y1 || 0), 0);
  }, 0);
  
  const investment2026 = businessCases.reduce((sum, bc) => {
    if (!bc.financialLineItems) return sum;
    return sum + bc.financialLineItems.reduce((itemSum: number, item: any) => itemSum + (item.y2 || 0), 0);
  }, 0);
  
  const investment2027 = businessCases.reduce((sum, bc) => {
    if (!bc.financialLineItems) return sum;
    return sum + bc.financialLineItems.reduce((itemSum: number, item: any) => itemSum + (item.y3 || 0), 0);
  }, 0);

  // Calculate average ROI
  const casesWithROI = businessCases.filter(bc => bc.roiPercent > 0);
  const avgROI = casesWithROI.length > 0 
    ? casesWithROI.reduce((sum, bc) => sum + bc.roiPercent, 0) / casesWithROI.length 
    : 0;

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`;
    }
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${Math.round(value)}%`;
  };

  // Mock trend data - In production, this would compare to previous period
  const metrics = [
    {
      label: 'Total Cases',
      value: total.toString(),
      trend: 12,
      isPositive: true,
    },
    {
      label: 'Investment 2025',
      value: formatCurrency(investment2025),
      trend: 3,
      isPositive: true,
    },
    {
      label: 'Investment 2026',
      value: formatCurrency(investment2026),
      trend: 5,
      isPositive: true,
    },
    {
      label: 'Investment 2027',
      value: formatCurrency(investment2027),
      trend: 8,
      isPositive: true,
    },
    {
      label: 'Average ROI',
      value: formatPercentage(avgROI),
      trend: 0,
      isPositive: false,
    },
    {
      label: 'Total Benefits',
      value: formatCurrency(totalBenefitPlanned),
      trend: 2,
      isPositive: true,
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-6 gap-3">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white border border-slate-200 rounded-lg px-3 py-2 hover:shadow-md transition-shadow"
          >
            {/* Metric Label */}
            <div className="text-xs text-slate-600 mb-1">{metric.label}</div>
            
            {/* Metric Value and Trend */}
            <div className="flex items-end justify-between gap-2">
              <div className="text-xl text-slate-900">{metric.value}</div>
              
              {/* Trend Indicator */}
              <div className="flex items-center gap-0.5">
                {metric.trend !== 0 ? (
                  <>
                    {metric.isPositive ? (
                      <ArrowUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-600" />
                    )}
                    <span
                      className={`text-xs ${
                        metric.isPositive ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {metric.trend}%
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-slate-400">→</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}