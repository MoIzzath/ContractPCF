import { useMemo } from 'react';
import { BusinessCase } from '../types/business-case';
import { ModernPageHeader } from './ModernPageHeader';
import { Flag, Circle, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { Badge } from './ui/badge';

interface RoadmapViewProps {
  businessCases: BusinessCase[];
  onOpenFullScreen: (businessCase: BusinessCase) => void;
}

export function RoadmapView({ businessCases, onOpenFullScreen }: RoadmapViewProps) {
  // Group by PMI stage
  const roadmapData = useMemo(() => {
    const stages = ['Initiating', 'Planning', 'Executing', 'Monitoring', 'Closing'];
    
    return stages.map(stage => ({
      stage,
      cases: businessCases.filter(bc => {
        // Handle both "Monitoring" and "Monitoring & Controlling" 
        if (stage === 'Monitoring') {
          return bc.stage === 'Monitoring' || bc.stage === 'Monitoring & Controlling';
        }
        return bc.stage === stage;
      }),
    }));
  }, [businessCases]);

  // Group by quarter for timeline view
  const timelineData = useMemo(() => {
    const quarters: Record<string, BusinessCase[]> = {};
    
    businessCases.forEach(bc => {
      if (bc.plannedStartDate) {
        const date = new Date(bc.plannedStartDate);
        const quarter = `Q${Math.floor(date.getMonth() / 3) + 1} ${date.getFullYear()}`;
        if (!quarters[quarter]) {
          quarters[quarter] = [];
        }
        quarters[quarter].push(bc);
      }
    });

    return Object.entries(quarters)
      .sort((a, b) => {
        const [qA, yA] = a[0].split(' ');
        const [qB, yB] = b[0].split(' ');
        if (yA !== yB) return parseInt(yA) - parseInt(yB);
        return parseInt(qA.replace('Q', '')) - parseInt(qB.replace('Q', ''));
      });
  }, [businessCases]);

  const stageIcons: Record<string, any> = {
    'Initiating': Circle,
    'Planning': Clock,
    'Executing': Flag,
    'Monitoring': AlertTriangle,
    'Monitoring & Controlling': AlertTriangle,
    'Closing': CheckCircle2,
  };

  const stageColors: Record<string, string> = {
    'Initiating': 'bg-blue-50 text-blue-700 border-blue-200',
    'Planning': 'bg-purple-50 text-purple-700 border-purple-200',
    'Executing': 'bg-orange-50 text-orange-700 border-orange-200',
    'Monitoring': 'bg-amber-50 text-amber-700 border-amber-200',
    'Monitoring & Controlling': 'bg-amber-50 text-amber-700 border-amber-200',
    'Closing': 'bg-green-50 text-green-700 border-green-200',
  };

  const statusColors: Record<string, string> = {
    'Draft': 'bg-slate-100 text-slate-700',
    'In Review': 'bg-amber-100 text-amber-700',
    'Approved': 'bg-green-100 text-green-700',
    'On Hold': 'bg-orange-100 text-orange-700',
    'Rejected': 'bg-red-100 text-red-700',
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
        return 'bg-green-100 text-green-700 border-green-300';
      case 'Medium':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'Large':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <ModernPageHeader
        title="Business Case Roadmap"
        description="Strategic timeline across the PMI process groups"
      />

      <div className="px-8 py-6 space-y-6">
        {/* Stage-based Roadmap */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-slate-900">PMI Process Groups</h3>
            <div className="text-xs text-slate-500">
              {businessCases.length} total business cases
            </div>
          </div>
          
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-slate-200" />
            
            {/* Stages */}
            <div className="grid grid-cols-5 gap-4 relative">
              {roadmapData.map((stageData, index) => {
                const Icon = stageIcons[stageData.stage] || Circle;
                const totalInvestment = stageData.cases.reduce(
                  (sum, bc) => sum + bc.capexTotal + bc.opexTotal,
                  0
                );
                
                return (
                  <div key={stageData.stage} className="relative">
                    {/* Stage Node */}
                    <div className="flex flex-col items-center mb-4">
                      <div
                        className={`h-16 w-16 rounded-full border-4 border-white flex items-center justify-center shadow-md ${
                          stageData.cases.length > 0
                            ? 'bg-[#742774]'
                            : 'bg-slate-200'
                        }`}
                      >
                        <Icon
                          className={`h-7 w-7 ${
                            stageData.cases.length > 0 ? 'text-white' : 'text-slate-400'
                          }`}
                        />
                      </div>
                      <div className="mt-2 text-center">
                        <div className="text-sm text-slate-900">{stageData.stage}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {stageData.cases.length} cases
                        </div>
                        {totalInvestment > 0 && (
                          <div className="text-xs text-slate-600 mt-0.5">
                            {formatCurrency(totalInvestment)}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Cases in this stage */}
                    {stageData.cases.length > 0 && (
                      <div className="space-y-2 mt-4">
                        {stageData.cases.map((bc) => {
                          const investment = bc.capexTotal + bc.opexTotal;
                          const investmentSize = getInvestmentSize(investment);

                          return (
                            <button
                              key={bc.id}
                              onClick={() => onOpenFullScreen(bc)}
                              className="w-full p-3 rounded-lg border border-slate-200 hover:border-[#742774] hover:shadow-md transition-all text-left bg-white group"
                            >
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <span className="text-sm text-slate-900 line-clamp-2 group-hover:text-[#742774] transition-colors">
                                  {bc.title}
                                </span>
                              </div>
                              <div className="text-xs text-slate-500 mb-2">
                                <code className="font-mono">{bc.id}</code>
                              </div>
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${getInvestmentColor(investmentSize)}`}
                                >
                                  {investmentSize}
                                </Badge>
                                <Badge 
                                  variant="outline"
                                  className="text-xs bg-purple-50 text-purple-700 border-purple-300"
                                >
                                  {bc.priority || 'Medium'}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <Badge 
                                  variant="outline"
                                  className={`text-xs ${statusColors[bc.status]}`}
                                >
                                  {bc.status}
                                </Badge>
                                <span className="text-xs text-slate-600">
                                  {formatCurrency(investment)}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Key Milestones */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4">Key Milestones & Dependencies</h3>
          
          <div className="space-y-3">
            {businessCases
              .filter(bc => bc.stage === 'Executing' || bc.stage === 'Planning')
              .slice(0, 8)
              .map((bc) => (
                <div
                  key={bc.id}
                  className="flex items-center gap-4 p-4 rounded-lg border border-slate-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-slate-900">{bc.title}</span>
                      <Badge className={`text-xs ${stageColors[bc.stage]}`}>
                        {bc.stage}
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-500">{bc.id}</div>
                  </div>
                  
                  <div className="flex items-center gap-6 text-xs">
                    <div className="text-right">
                      <div className="text-slate-600">Start</div>
                      <div className="text-slate-900">
                        {bc.plannedStartDate
                          ? new Date(bc.plannedStartDate).toLocaleDateString('en-US', {
                              month: 'short',
                              year: 'numeric',
                            })
                          : 'TBD'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-600">End</div>
                      <div className="text-slate-900">
                        {bc.plannedEndDate
                          ? new Date(bc.plannedEndDate).toLocaleDateString('en-US', {
                              month: 'short',
                              year: 'numeric',
                            })
                          : 'TBD'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}