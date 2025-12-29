import React from 'react';
import { ChevronDown, ChevronRight, LucideIcon, AlertTriangle, FileText, Calendar, DollarSign, AlertCircle } from 'lucide-react';

interface FactSheetSectionProps {
  title: string;
  icon: LucideIcon;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  warning?: boolean;
  description?: string;
}

export function FactSheetSection({
  title,
  icon: Icon,
  expanded,
  onToggle,
  children,
  warning,
  description
}: FactSheetSectionProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            warning 
              ? 'bg-amber-100' 
              : Icon === FileText 
                ? 'bg-blue-100' 
                : Icon === Calendar 
                  ? 'bg-purple-100'
                  : Icon === DollarSign
                    ? 'bg-yellow-100'
                    : Icon === AlertCircle
                      ? 'bg-red-100'
                      : 'bg-teal-100'
          }`}>
            <Icon className={`w-5 h-5 ${
              warning 
                ? 'text-amber-600' 
                : Icon === FileText 
                  ? 'text-blue-600' 
                  : Icon === Calendar 
                    ? 'text-purple-600'
                    : Icon === DollarSign
                      ? 'text-yellow-600'
                      : Icon === AlertCircle
                        ? 'text-red-600'
                        : 'text-teal-600'
            }`} />
          </div>
          <div className="text-left">
            <h2 className="text-gray-900">{title}</h2>
            {description && (
              <p className="text-sm text-gray-500">{description}</p>
            )}
          </div>
          {warning && (
            <div className="flex items-center gap-1 bg-amber-100 text-amber-800 px-2 py-1 rounded text-xs">
              <AlertTriangle className="w-3 h-3" />
              <span>Attention Required</span>
            </div>
          )}
        </div>
        {expanded ? (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronRight className="w-5 h-5 text-gray-400" />
        )}
      </button>
      {expanded && (
        <div className="px-6 pb-6 pt-2 border-t border-gray-100">
          {children}
        </div>
      )}
    </div>
  );
}