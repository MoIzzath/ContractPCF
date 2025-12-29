import { AlertTriangle } from 'lucide-react';

interface RiskCellProps {
  count?: number;
  maxSeverity?: 'Low' | 'Medium' | 'High' | 'Critical';
}

export function RiskCell({ count = 0, maxSeverity = 'Low' }: RiskCellProps) {
  const severityColors: Record<string, { bg: string; text: string; border: string }> = {
    Critical: { bg: '#FEE2E2', text: '#991B1B', border: '#DC2626' },
    High: { bg: '#FFEDD5', text: '#9A3412', border: '#EA580C' },
    Medium: { bg: '#FEF9C3', text: '#854D0E', border: '#CA8A04' },
    Low: { bg: '#F1F5F9', text: '#475569', border: '#94A3B8' },
  };

  const colors = severityColors[maxSeverity] || severityColors.Low;

  if (count === 0) {
    return <span className="text-xs text-slate-400">None</span>;
  }

  return (
    <div 
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderColor: colors.border,
      }}
    >
      <span>{count}</span>
      <span className="text-slate-400">|</span>
      <span>{maxSeverity}</span>
    </div>
  );
}
