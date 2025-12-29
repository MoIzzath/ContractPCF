import { cn } from './ui/utils';

interface RiskBadgeProps {
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function RiskBadge({ score, showLabel = true, size = 'md' }: RiskBadgeProps) {
  const getRiskColor = (score: number) => {
    if (score >= 80) return 'bg-red-500 text-white border-red-600';
    if (score >= 60) return 'bg-orange-500 text-white border-orange-600';
    if (score >= 40) return 'bg-yellow-500 text-black border-yellow-600';
    return 'bg-green-500 text-white border-green-600';
  };

  const getRiskLabel = (score: number) => {
    if (score >= 80) return 'Critical Risk';
    if (score >= 60) return 'High Risk';
    if (score >= 40) return 'Medium Risk';
    return 'Low Risk';
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          'rounded-full flex items-center justify-center border-2',
          getRiskColor(score),
          sizeClasses[size]
        )}
      >
        {score}
      </div>
      {showLabel && (
        <span className="text-xs text-muted-foreground hidden lg:inline">
          {getRiskLabel(score)}
        </span>
      )}
    </div>
  );
}
