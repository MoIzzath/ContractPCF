import { DollarSign, AlertCircle, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import { BusinessCase } from '../types/business-case';
import { Button } from './ui/button';

interface KPIBarProps {
  businessCases: BusinessCase[];
  onFilterClick: (filterType: string) => void;
}

export function KPIBar({ businessCases, onFilterClick }: KPIBarProps) {
  const totalCases = businessCases.length;
  const totalInvestment = businessCases.reduce((sum, bc) => sum + (bc.capexTotal + bc.opexTotal), 0);
  const totalBenefitsPlanned = businessCases.reduce((sum, bc) => sum + bc.benefitPlannedTotal, 0);
  
  const validROIs = businessCases.filter(bc => bc.roiPercent > 0);
  const avgROI = validROIs.length > 0 
    ? validROIs.reduce((sum, bc) => sum + bc.roiPercent, 0) / validROIs.length 
    : 0;
  
  const validPaybacks = businessCases.filter(bc => bc.paybackMonths > 0);
  const avgPayback = validPaybacks.length > 0
    ? validPaybacks.reduce((sum, bc) => sum + bc.paybackMonths, 0) / validPaybacks.length
    : 0;

  // TODO: Calculate these based on actual decision dates and risk data
  const overdueDec = 0;
  const openRisks = 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const kpis = [
    {
      label: 'Cases',
      value: totalCases.toString(),
      icon: null,
      color: '#742774',
      filterType: 'all',
    },
    {
      label: 'Investment',
      value: formatCurrency(totalInvestment),
      icon: DollarSign,
      color: '#DC2626',
      filterType: 'investment',
    },
    {
      label: 'Benefits Planned',
      value: formatCurrency(totalBenefitsPlanned),
      icon: TrendingUp,
      color: '#16A34A',
      filterType: 'benefits',
    },
    {
      label: 'Avg ROI',
      value: `${avgROI.toFixed(1)}%`,
      icon: null,
      color: '#0891B2',
      filterType: 'roi',
    },
    {
      label: 'Avg Payback',
      value: avgPayback > 0 ? `${Math.round(avgPayback)}mo` : 'N/A',
      icon: Clock,
      color: '#7C3AED',
      filterType: 'payback',
    },
    {
      label: 'Overdue Decisions',
      value: overdueDec.toString(),
      icon: AlertCircle,
      color: overdueDec > 0 ? '#DC2626' : '#64748B',
      filterType: 'overdue',
    },
    {
      label: 'Open Risks',
      value: openRisks.toString(),
      icon: AlertTriangle,
      color: openRisks > 0 ? '#EA580C' : '#64748B',
      filterType: 'risks',
    },
  ];

  return (
    <div className="h-12 border-b bg-white px-6 flex items-center gap-3 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3 flex-1">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              onClick={() => onFilterClick(kpi.filterType)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-200"
              title={`Filter by ${kpi.label}`}
            >
              {Icon && <Icon className="h-3.5 w-3.5" style={{ color: kpi.color }} />}
              <span className="text-xs text-slate-600">{kpi.label}:</span>
              <span className="text-xs font-semibold" style={{ color: kpi.color }}>
                {kpi.value}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
