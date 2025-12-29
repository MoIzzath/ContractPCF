import { AlertCircle, AlertTriangle } from 'lucide-react';

interface QCIssuesCellProps {
  errors?: number;
  warnings?: number;
}

export function QCIssuesCell({ errors = 0, warnings = 0 }: QCIssuesCellProps) {
  if (errors === 0 && warnings === 0) {
    return <span className="text-xs text-green-600">✓</span>;
  }

  return (
    <div className="flex items-center gap-1.5">
      {errors > 0 && (
        <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-red-100 text-red-700 border border-red-300">
          <AlertCircle className="h-2.5 w-2.5" />
          <span>{errors}E</span>
        </div>
      )}
      {warnings > 0 && (
        <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-700 border border-amber-300">
          <AlertTriangle className="h-2.5 w-2.5" />
          <span>{warnings}W</span>
        </div>
      )}
    </div>
  );
}
