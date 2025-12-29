interface BenefitsProgressBarProps {
  planned: number;
  actual: number;
}

export function BenefitsProgressBar({ planned, actual }: BenefitsProgressBarProps) {
  const percentage = planned > 0 ? Math.min((actual / planned) * 100, 100) : 0;
  
  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount.toFixed(0)}`;
  };

  return (
    <div className="flex flex-col gap-1 min-w-[140px]">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-600">{formatCurrency(actual)}</span>
        <span className="text-slate-400">/ {formatCurrency(planned)}</span>
      </div>
      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all"
          style={{ 
            width: `${percentage}%`,
            backgroundColor: percentage >= 100 ? '#16A34A' : percentage >= 50 ? '#84CC16' : '#94A3B8'
          }}
        />
      </div>
    </div>
  );
}
