import { useMemo } from 'react';
import { BusinessCase } from '../types/business-case';
import { ModernPageHeader } from './ModernPageHeader';
import { Badge } from './ui/badge';
import { cn } from './ui/utils';
import { 
  FileText,
  Send,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  DollarSign,
  TrendingUp
} from 'lucide-react';

interface PipelineViewProps {
  businessCases: BusinessCase[];
  onOpenFullScreen: (businessCase: BusinessCase) => void;
}

type PipelineStage = 'Draft' | 'Submitted' | 'Under Review' | 'Awaiting Approval' | 'Approved' | 'Rejected';

export function PipelineView({ businessCases, onOpenFullScreen }: PipelineViewProps) {
  // Map business case status to pipeline stages
  const mapToPipelineStage = (status: string): PipelineStage => {
    const mapping: Record<string, PipelineStage> = {
      'Draft': 'Draft',
      'In Review': 'Under Review',
      'Approved': 'Approved',
      'On Hold': 'Awaiting Approval',
      'Rejected': 'Rejected',
    };
    return mapping[status] || 'Draft';
  };

  // Group business cases by pipeline stage
  const pipelineData = useMemo(() => {
    const stages: PipelineStage[] = [
      'Draft',
      'Submitted',
      'Under Review',
      'Awaiting Approval',
      'Approved',
      'Rejected'
    ];

    return stages.map(stage => ({
      stage,
      cases: businessCases.filter(bc => mapToPipelineStage(bc.status) === stage),
      totalInvestment: businessCases
        .filter(bc => mapToPipelineStage(bc.status) === stage)
        .reduce((sum, bc) => sum + bc.capexTotal + bc.opexTotal, 0)
    }));
  }, [businessCases]);

  const stageIcons: Record<PipelineStage, any> = {
    'Draft': FileText,
    'Submitted': Send,
    'Under Review': Eye,
    'Awaiting Approval': Clock,
    'Approved': CheckCircle2,
    'Rejected': XCircle,
  };

  const stageColors: Record<PipelineStage, string> = {
    'Draft': 'bg-slate-100 text-slate-700 border-slate-300',
    'Submitted': 'bg-blue-50 text-blue-700 border-blue-300',
    'Under Review': 'bg-amber-50 text-amber-700 border-amber-300',
    'Awaiting Approval': 'bg-purple-50 text-purple-700 border-purple-300',
    'Approved': 'bg-green-50 text-green-700 border-green-300',
    'Rejected': 'bg-red-50 text-red-700 border-red-300',
  };

  const stageHeaderColors: Record<PipelineStage, string> = {
    'Draft': 'bg-slate-50 border-slate-200',
    'Submitted': 'bg-blue-50 border-blue-200',
    'Under Review': 'bg-amber-50 border-amber-200',
    'Awaiting Approval': 'bg-purple-50 border-purple-200',
    'Approved': 'bg-green-50 border-green-200',
    'Rejected': 'bg-red-50 border-red-200',
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getInvestmentSize = (amount: number): string => {
    if (amount < 500000) return 'Small';
    if (amount < 2000000) return 'Medium';
    return 'Large';
  };

  const getInvestmentColor = (size: string): string => {
    switch (size) {
      case 'Small':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-amber-100 text-amber-700';
      case 'Large':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="px-8 py-6">
        {/* Pipeline Kanban Board */}
        <div className="grid grid-cols-6 gap-4">
          {pipelineData.map((stageData) => {
            const Icon = stageIcons[stageData.stage];
            
            return (
              <div key={stageData.stage} className="flex flex-col">
                {/* Column Header */}
                <div className={cn(
                  "rounded-t-xl border-x border-t p-4",
                  stageHeaderColors[stageData.stage]
                )}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-4 w-4 text-slate-700" />
                    <h3 className="text-sm text-slate-900">{stageData.stage}</h3>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs bg-white">
                      {stageData.cases.length} case{stageData.cases.length !== 1 ? 's' : ''}
                    </Badge>
                    {stageData.totalInvestment > 0 && (
                      <div className="text-xs text-slate-600">
                        {formatCurrency(stageData.totalInvestment)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Column Body */}
                <div className="bg-white rounded-b-xl border-x border-b border-slate-200 p-3 min-h-[500px] space-y-3">
                  {stageData.cases.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-xs text-slate-400">No cases</div>
                    </div>
                  ) : (
                    stageData.cases.map((bc) => {
                      const investment = bc.capexTotal + bc.opexTotal;
                      const investmentSize = getInvestmentSize(investment);

                      return (
                        <button
                          key={bc.id}
                          onClick={() => onOpenFullScreen(bc)}
                          className="w-full p-4 rounded-lg border border-slate-200 hover:border-[#742774] hover:shadow-md transition-all text-left bg-white group"
                        >
                          {/* Title */}
                          <div className="mb-3">
                            <div className="text-sm text-slate-900 mb-1 line-clamp-2 group-hover:text-[#742774] transition-colors">
                              {bc.title}
                            </div>
                            <code className="text-xs font-mono text-slate-500">{bc.id}</code>
                          </div>

                          {/* Owner */}
                          {bc.sponsor && (
                            <div className="mb-3 text-xs text-slate-600 flex items-center gap-1.5">
                              <div className="h-5 w-5 rounded-full bg-gradient-to-br from-[#742774] to-purple-600 flex items-center justify-center text-white text-[10px]">
                                {bc.sponsor.charAt(0).toUpperCase()}
                              </div>
                              <span className="truncate">{bc.sponsor}</span>
                            </div>
                          )}

                          {/* Category */}
                          {bc.portfolio && (
                            <div className="mb-3">
                              <Badge variant="outline" className="text-xs bg-slate-50 text-slate-700 border-slate-300">
                                {bc.portfolio}
                              </Badge>
                            </div>
                          )}

                          {/* Tags Row */}
                          <div className="flex items-center gap-2 mb-3 flex-wrap">
                            {/* Investment Size */}
                            <Badge 
                              variant="outline" 
                              className={cn("text-xs", getInvestmentColor(investmentSize))}
                            >
                              <DollarSign className="h-3 w-3 mr-0.5" />
                              {investmentSize}
                            </Badge>

                            {/* Complexity */}
                            <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-300">
                              {bc.priority || 'Medium'}
                            </Badge>
                          </div>

                          {/* Metrics */}
                          <div className="pt-3 border-t border-slate-100 space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-600">Investment</span>
                              <span className="text-slate-900">{formatCurrency(investment)}</span>
                            </div>
                            {bc.roiPercent > 0 && (
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-600">ROI</span>
                                <span className="text-green-700 flex items-center gap-1">
                                  <TrendingUp className="h-3 w-3" />
                                  {bc.roiPercent.toFixed(1)}%
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Stage Badge at Bottom */}
                          <div className="mt-3 pt-3 border-t border-slate-100">
                            <Badge 
                              variant="outline" 
                              className={cn("text-xs w-full justify-center", stageColors[stageData.stage])}
                            >
                              {bc.stage || 'Planning'}
                            </Badge>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-600 mb-1">Total Business Cases</div>
            <div className="text-2xl text-slate-900">{businessCases.length}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-600 mb-1">Active in Pipeline</div>
            <div className="text-2xl text-slate-900">
              {businessCases.filter(bc => bc.status !== 'Approved' && bc.status !== 'Rejected').length}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-600 mb-1">Approved This Quarter</div>
            <div className="text-2xl text-green-700">
              {businessCases.filter(bc => bc.status === 'Approved').length}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-xs text-slate-600 mb-1">Total Pipeline Value</div>
            <div className="text-2xl text-slate-900">
              {formatCurrency(
                businessCases.reduce((sum, bc) => sum + bc.capexTotal + bc.opexTotal, 0)
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}