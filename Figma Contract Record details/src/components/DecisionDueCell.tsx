import { Clock } from 'lucide-react';

interface DecisionDueCellProps {
  dueDate?: string;
}

export function DecisionDueCell({ dueDate }: DecisionDueCellProps) {
  if (!dueDate) {
    return <span className="text-xs text-slate-400">-</span>;
  }

  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  const diffTime = due.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let countdownText = '';
  let color = '#64748B';
  let bgColor = '#F1F5F9';

  if (diffDays < 0) {
    countdownText = `D+${Math.abs(diffDays)}`;
    color = '#DC2626';
    bgColor = '#FEE2E2';
  } else if (diffDays === 0) {
    countdownText = 'Today';
    color = '#EA580C';
    bgColor = '#FFEDD5';
  } else if (diffDays <= 3) {
    countdownText = `D-${diffDays}`;
    color = '#EA580C';
    bgColor = '#FFEDD5';
  } else if (diffDays <= 7) {
    countdownText = `D-${diffDays}`;
    color = '#CA8A04';
    bgColor = '#FEF9C3';
  } else {
    countdownText = `D-${diffDays}`;
    color = '#64748B';
    bgColor = '#F1F5F9';
  }

  const formattedDate = due.toLocaleDateString('en-AU', { 
    day: 'numeric', 
    month: 'short' 
  });

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-700">{formattedDate}</span>
      <span 
        className="text-[10px] px-1.5 py-0.5 rounded font-semibold"
        style={{ 
          color,
          backgroundColor: bgColor
        }}
      >
        {countdownText}
      </span>
    </div>
  );
}
