import { BusinessCase } from '../types/business-case';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { 
  X, 
  Maximize2, 
  FileText, 
  DollarSign, 
  Target, 
  Calendar,
  TrendingUp,
  AlertCircle,
  Users
} from 'lucide-react';
import { cn } from './ui/utils';

interface PeekDrawerProps {
  businessCase: BusinessCase | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenFullScreen: (businessCase: BusinessCase) => void;
}

export function PeekDrawer({ businessCase, isOpen, onClose, onOpenFullScreen }: PeekDrawerProps) {
  if (!businessCase) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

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

  const confidenceColors: Record<string, string> = {
    'Low': 'bg-red-100 text-red-700 border-red-300',
    'Medium': 'bg-yellow-100 text-yellow-700 border-yellow-300',
    'High': 'bg-green-100 text-green-700 border-green-300',
  };

  const totalInvestment = businessCase.capexTotal + businessCase.opexTotal;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-[600px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b border-slate-200 space-y-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <SheetTitle className="text-lg mb-2">{businessCase.title}</SheetTitle>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="font-mono text-xs">
                  {businessCase.id}
                </Badge>
                <Badge variant="outline" className={cn('text-xs', statusColors[businessCase.status])}>
                  {businessCase.status}
                </Badge>
                <Badge variant="outline" className={cn('text-xs', stageColors[businessCase.stage])}>
                  {businessCase.stage}
                </Badge>
              </div>
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={() => onOpenFullScreen(businessCase)}
              className="shrink-0"
              style={{ backgroundColor: '#742774' }}
            >
              <Maximize2 className="h-3.5 w-3.5 mr-2" />
              Open Full Screen
            </Button>
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="px-6 py-4">
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="overview">
                  <FileText className="h-4 w-4 mr-2" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="financials">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Financials
                </TabsTrigger>
                <TabsTrigger value="context">
                  <Target className="h-4 w-4 mr-2" />
                  Context
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-4">
                {/* Key Metrics */}
                <div>
                  <h4 className="text-sm mb-3">Key Metrics</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 mb-1">Total Investment</div>
                      <div className="text-lg text-slate-900">{formatCurrency(totalInvestment)}</div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 mb-1">Expected Benefit</div>
                      <div className="text-lg text-green-700">{formatCurrency(businessCase.benefitPlannedTotal)}</div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 mb-1">NPV</div>
                      <div className={cn("text-lg", businessCase.npv > 0 ? "text-green-700" : "text-red-700")}>
                        {formatCurrency(businessCase.npv)}
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 mb-1">ROI</div>
                      <div className={cn("text-lg", businessCase.roiPercent > 0 ? "text-green-700" : "text-red-700")}>
                        {businessCase.roiPercent.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Portfolio & Program */}
                <div>
                  <h4 className="text-sm mb-3">Portfolio & Program</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Portfolio</span>
                      <span className="text-sm text-slate-900">{businessCase.portfolio || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Program</span>
                      <span className="text-sm text-slate-900">{businessCase.program || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Sponsor</span>
                      <span className="text-sm text-slate-900">{businessCase.sponsor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Lead</span>
                      <span className="text-sm text-slate-900">{businessCase.lead}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Timeline */}
                <div>
                  <h4 className="text-sm mb-3">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    Timeline
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Start Date</span>
                      <span className="text-sm text-slate-900">{businessCase.plannedStartDate || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">End Date</span>
                      <span className="text-sm text-slate-900">{businessCase.plannedEndDate || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Estimated Effort</span>
                      <span className="text-sm text-slate-900">{businessCase.estimatedEffort} days</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Confidence & Risk */}
                <div>
                  <h4 className="text-sm mb-3">Confidence & Risk</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Confidence Level</span>
                      <Badge variant="outline" className={cn('text-xs', confidenceColors[businessCase.confidenceLevel])}>
                        {businessCase.confidenceLevel}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Regulatory</span>
                      <Badge variant={businessCase.regulatory ? 'destructive' : 'secondary'} className="text-xs">
                        {businessCase.regulatory ? 'Yes' : 'No'}
                      </Badge>
                    </div>
                    {businessCase.riskRating && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Risk Rating</span>
                        <Badge variant="outline" className="text-xs">
                          {businessCase.riskRating}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="financials" className="space-y-6 mt-4">
                {/* Investment Breakdown */}
                <div>
                  <h4 className="text-sm mb-3">Investment Breakdown</h4>
                  <div className="space-y-3">
                    <div className="bg-red-50 rounded-lg p-3">
                      <div className="text-xs text-red-700 mb-1">Capital</div>
                      <div className="text-xl text-red-700">{formatCurrency(businessCase.capexTotal)}</div>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3">
                      <div className="text-xs text-orange-700 mb-1">Operating</div>
                      <div className="text-xl text-orange-700">{formatCurrency(businessCase.opexTotal)}</div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3 border-2 border-slate-300">
                      <div className="text-xs text-slate-600 mb-1">Total Investment</div>
                      <div className="text-xl text-slate-900">{formatCurrency(totalInvestment)}</div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Financial Returns */}
                <div>
                  <h4 className="text-sm mb-3">
                    <TrendingUp className="h-4 w-4 inline mr-2" />
                    Financial Returns
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="text-xs text-green-700 mb-1">Planned Benefits</div>
                      <div className="text-xl text-green-700">{formatCurrency(businessCase.benefitPlannedTotal)}</div>
                    </div>
                    {businessCase.benefitActualTotal > 0 && (
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="text-xs text-green-700 mb-1">Actual Benefits (YTD)</div>
                        <div className="text-xl text-green-700">{formatCurrency(businessCase.benefitActualTotal)}</div>
                      </div>
                    )}
                    <div className={cn("rounded-lg p-3", businessCase.npv > 0 ? "bg-green-50" : "bg-red-50")}>
                      <div className={cn("text-xs mb-1", businessCase.npv > 0 ? "text-green-700" : "text-red-700")}>
                        Net Present Value (NPV)
                      </div>
                      <div className={cn("text-xl", businessCase.npv > 0 ? "text-green-700" : "text-red-700")}>
                        {formatCurrency(businessCase.npv)}
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Performance Metrics */}
                <div>
                  <h4 className="text-sm mb-3">Performance Metrics</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 mb-1">ROI</div>
                      <div className={cn("text-lg", businessCase.roiPercent > 0 ? "text-green-700" : "text-red-700")}>
                        {businessCase.roiPercent.toFixed(1)}%
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="text-xs text-slate-600 mb-1">Payback Period</div>
                      <div className="text-lg text-slate-900">{businessCase.paybackMonths} months</div>
                    </div>
                    {businessCase.discountRate && (
                      <div className="bg-slate-50 rounded-lg p-3">
                        <div className="text-xs text-slate-600 mb-1">Discount Rate</div>
                        <div className="text-lg text-slate-900">{businessCase.discountRate}%</div>
                      </div>
                    )}
                    {businessCase.inflationRate && (
                      <div className="bg-slate-50 rounded-lg p-3">
                        <div className="text-xs text-slate-600 mb-1">Inflation Rate</div>
                        <div className="text-lg text-slate-900">{businessCase.inflationRate}%</div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="context" className="space-y-6 mt-4">
                {/* Background */}
                {businessCase.background && (
                  <div>
                    <h4 className="text-sm mb-2">Background</h4>
                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {businessCase.background}
                    </p>
                  </div>
                )}

                {/* Purpose */}
                {businessCase.purpose && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="text-sm mb-2">Purpose</h4>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {businessCase.purpose}
                      </p>
                    </div>
                  </>
                )}

                {/* Key Challenges */}
                {businessCase.keyChallenges && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="text-sm mb-2">
                        <AlertCircle className="h-4 w-4 inline mr-2" />
                        Key Challenges
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {businessCase.keyChallenges}
                      </p>
                    </div>
                  </>
                )}

                {/* Recommended Option */}
                {businessCase.recommendedOptionSummary && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="text-sm mb-2">Recommended Option</h4>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {businessCase.recommendedOptionSummary}
                      </p>
                    </div>
                  </>
                )}

                {/* Expected Outcomes */}
                {businessCase.expectedOutcomes && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="text-sm mb-2">
                        <Target className="h-4 w-4 inline mr-2" />
                        Expected Outcomes
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {businessCase.expectedOutcomes}
                      </p>
                    </div>
                  </>
                )}

                {/* Notes */}
                {businessCase.notes && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="text-sm mb-2">Notes</h4>
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {businessCase.notes}
                      </p>
                    </div>
                  </>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Read-only preview</span>
            <span>Press Esc to close</span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
