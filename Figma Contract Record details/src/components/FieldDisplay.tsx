import React, { useState } from 'react';
import { Edit2 } from 'lucide-react';

interface FieldDisplayProps {
  label: string;
  value: string;
  fullWidth?: boolean;
  multiline?: boolean;
  badge?: boolean;
  warning?: string;
}

export function FieldDisplay({
  label,
  value,
  fullWidth,
  multiline,
  badge,
  warning
}: FieldDisplayProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`${fullWidth ? 'md:col-span-2' : ''} group`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className="relative">
        {multiline ? (
          <div className="text-gray-900 bg-gray-50 rounded px-3 py-2 min-h-[60px] whitespace-pre-wrap">
            {value}
          </div>
        ) : badge ? (
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm">
            {value}
          </div>
        ) : (
          <div className={`text-gray-900 ${warning ? 'text-amber-700' : ''}`}>
            {value}
            {warning && (
              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs bg-amber-100 text-amber-800">
                {warning}
              </span>
            )}
          </div>
        )}
        {isHovered && !multiline && (
          <button className="absolute right-0 top-0 p-1 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
            <Edit2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
