import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface WarningBadgeProps {
  text: string;
}

export function WarningBadge({ text }: WarningBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-amber-100 text-amber-800">
      <AlertTriangle className="w-4 h-4" />
      {text}
    </span>
  );
}
