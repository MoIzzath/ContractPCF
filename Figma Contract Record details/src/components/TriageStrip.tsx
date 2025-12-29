import { Badge } from './ui/badge';
import { AlertCircle, Clock, CheckCircle, AlertTriangle, FileQuestion } from 'lucide-react';
import { BusinessCase } from '../types/business-case';

interface TriageStripProps {
  businessCases: BusinessCase[];
  onTriageClick: (triageType: string) => void;
  activeTriageFilter: string | null;
}

export function TriageStrip({ businessCases, onTriageClick, activeTriageFilter }: TriageStripProps) {
  // TODO: Calculate these based on actual decision dates and data quality
  const overdue = 0;
  const dueThisWeek = 0;
  const awaitingApproval = businessCases.filter(bc => bc.status === 'In Review').length;
  const needsData = 0; // Cases with missing required fields
  const highRisk = businessCases.filter(bc => bc.riskRating === 'Critical' || bc.riskRating === 'High').length;

  const triageItems = [
    {
      id: 'overdue',
      label: 'Overdue',
      count: overdue,
      icon: AlertCircle,
      color: overdue > 0 ? '#DC2626' : '#94A3B8',
      bgColor: overdue > 0 ? '#FEE2E2' : '#F1F5F9',
    },
    {
      id: 'due-week',
      label: 'Due this week',
      count: dueThisWeek,
      icon: Clock,
      color: dueThisWeek > 0 ? '#EA580C' : '#94A3B8',
      bgColor: dueThisWeek > 0 ? '#FFEDD5' : '#F1F5F9',
    },
    {
      id: 'awaiting',
      label: 'Awaiting approval',
      count: awaitingApproval,
      icon: CheckCircle,
      color: awaitingApproval > 0 ? '#0891B2' : '#94A3B8',
      bgColor: awaitingApproval > 0 ? '#CFFAFE' : '#F1F5F9',
    },
    {
      id: 'needs-data',
      label: 'Needs data',
      count: needsData,
      icon: FileQuestion,
      color: needsData > 0 ? '#CA8A04' : '#94A3B8',
      bgColor: needsData > 0 ? '#FEF9C3' : '#F1F5F9',
    },
    {
      id: 'high-risk',
      label: 'High risk',
      count: highRisk,
      icon: AlertTriangle,
      color: highRisk > 0 ? '#DC2626' : '#94A3B8',
      bgColor: highRisk > 0 ? '#FEE2E2' : '#F1F5F9',
    },
  ];

  return (
    <div className="border-b bg-slate-50 px-6 py-2.5">
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-600 mr-2">Triage:</span>
        {triageItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTriageFilter === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTriageClick(item.id)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all text-xs border"
              style={{
                backgroundColor: isActive ? item.color : item.bgColor,
                color: isActive ? 'white' : item.color,
                borderColor: isActive ? item.color : 'transparent',
              }}
              title={item.label}
            >
              <Icon className="h-3 w-3" />
              <span className="font-medium">{item.label}</span>
              <Badge 
                className="h-4 px-1 text-[10px] ml-0.5"
                style={{
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
                  color: isActive ? 'white' : item.color,
                  border: 'none',
                }}
              >
                {item.count}
              </Badge>
            </button>
          );
        })}
      </div>
    </div>
  );
}
