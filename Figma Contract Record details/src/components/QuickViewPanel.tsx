import { BusinessCase } from '../types/business-case';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { X, Edit, Shield, BarChart3, AlertTriangle, Calendar, CheckCircle2 } from 'lucide-react';
import { DecisionDueCell } from './DecisionDueCell';
import { RiskCell } from './RiskCell';

interface QuickViewPanelProps {
  businessCase: BusinessCase | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenFullEdit: (businessCase: BusinessCase) => void;
}

const statusColors: Record<string, string> = {
  'Draft': 'bg-slate-100 text-slate-700 border-slate-300',
  'In Review': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Approved': 'bg-green-100 text-green-700 border-green-300',
  'On Hold': 'bg-orange-100 text-orange-700 border-orange-300',
  'Rejected': 'bg-red-100 text-red-700 border-red-300',
  'Closed': 'bg-blue-100 text-blue-700 border-blue-300',
};

const stageColors: Record<string, string> = {
  'Idea': 'bg-purple-100 text-purple-700 border-purple-300',
  'Initiate': 'bg-blue-100 text-blue-700 border-blue-300',
  'Assess': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Decide': 'bg-orange-100 text-orange-700 border-orange-300',
  'Post-Review': 'bg-green-100 text-green-700 border-green-300',
};

export function QuickViewPanel({ businessCase, isOpen, onClose, onOpenFullEdit }: QuickViewPanelProps) {
  if (!businessCase) return null;

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount.toFixed(0)}`;
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto p-0">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b z-10">
          <div className="p-6 pb-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="font-mono text-xs border-slate-300 bg-slate-50">
                    {businessCase.id}
                  </Badge>
                  <Badge variant="outline" className={stageColors[businessCase.stage]}>
                    {businessCase.stage}
                  </Badge>
                  <Badge variant="outline" className={statusColors[businessCase.status]}>
                    {businessCase.status}
                  </Badge>
                </div>
                <h2 className="text-lg font-semibold text-slate-900">{businessCase.title}</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-8 w-8 -mr-2"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Button
              onClick={() => onOpenFullEdit(businessCase)}
              className="w-full gap-2"
              style={{ backgroundColor: '#742774' }}
            >
              <Edit className="h-4 w-4" />
              Open Full Screen
            </Button>
          </div>
        </div>

        {/* 3-Card Layout */}
        <div className="p-6 space-y-4">
          {/* Governance Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="h-4 w-4" style={{ color: '#742774' }} />
                Governance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Stage</p>
                  <Badge variant="outline" className={stageColors[businessCase.stage]}>
                    {businessCase.stage}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Status</p>
                  <Badge variant="outline" className={statusColors[businessCase.status]}>
                    {businessCase.status}
                  </Badge>
                </div>
              </div>
              
              <div>
                <p className="text-xs text-slate-500 mb-1">Decision Due</p>
                <DecisionDueCell dueDate={businessCase.decisionDueDate} />
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Owner</p>
                  <p className="text-slate-900 truncate">{businessCase.lead}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Sponsor</p>
                  <p className="text-slate-900 truncate">{businessCase.sponsor}</p>
                </div>
              </div>

              {businessCase.portfolio && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">Portfolio / Program</p>
                  <p className="text-slate-900">
                    {businessCase.portfolio}
                    {businessCase.program && ` / ${businessCase.program}`}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Finance Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="h-4 w-4" style={{ color: '#742774' }} />
                Finance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 mb-1">NPV</p>
                  <p className={businessCase.npv > 0 ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}>
                    {formatCurrency(businessCase.npv)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">ROI</p>
                  <p className={businessCase.roiPercent > 0 ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}>
                    {businessCase.roiPercent.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Payback</p>
                  <p className="text-slate-900 font-semibold">{businessCase.paybackMonths}mo</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-1">Total Investment</p>
                <p className="text-slate-900 font-semibold">
                  {formatCurrency(businessCase.capexTotal + businessCase.opexTotal)}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Capital {formatCurrency(businessCase.capexTotal)} + Operating {formatCurrency(businessCase.opexTotal)}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-1">Planned Benefits</p>
                <p className="text-green-700 font-semibold">
                  {formatCurrency(businessCase.benefitPlannedTotal)}
                </p>
              </div>

              {(businessCase.discountRate || businessCase.inflationRate) && (
                <div className="pt-2 border-t text-xs text-slate-500">
                  <p>Assumptions: Discount {businessCase.discountRate}% | Inflation {businessCase.inflationRate}%</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Risks Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4" style={{ color: '#742774' }} />
                Risks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 mb-2">Risk Summary</p>
                <RiskCell 
                  count={businessCase.riskCount}
                  maxSeverity={businessCase.highestRiskSeverity}
                />
              </div>

              {businessCase.riskRating && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">Overall Rating</p>
                  <Badge variant="outline" className={
                    businessCase.riskRating === 'Critical' ? 'bg-red-100 text-red-700 border-red-300' :
                    businessCase.riskRating === 'High' ? 'bg-orange-100 text-orange-700 border-orange-300' :
                    businessCase.riskRating === 'Medium' ? 'bg-yellow-100 text-yellow-700 border-yellow-300' :
                    'bg-green-100 text-green-700 border-green-300'
                  }>
                    {businessCase.riskRating}
                  </Badge>
                </div>
              )}

              <p className="text-xs text-slate-500 italic">
                View full details to see risk owners and mitigation plans
              </p>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}
