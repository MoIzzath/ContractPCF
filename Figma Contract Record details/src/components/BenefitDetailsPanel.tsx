import { BenefitLineItem } from '../types/business-case';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { X, TrendingUp, DollarSign, Target, Calendar, User, BarChart3, AlertCircle } from 'lucide-react';

interface BenefitDetailsPanelProps {
  benefit: BenefitLineItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const confidenceColors: Record<string, string> = {
  'High': 'bg-green-100 text-green-700 border-green-300',
  'Medium': 'bg-orange-100 text-orange-700 border-orange-300',
  'Low': 'bg-red-100 text-red-700 border-red-300',
};

const tier1Colors: Record<string, string> = {
  'Top Line': 'bg-green-50 text-green-700 border-green-300',
  'Bottom Line': 'bg-blue-50 text-blue-700 border-blue-300',
};

export function BenefitDetailsPanel({ benefit, isOpen, onClose }: BenefitDetailsPanelProps) {
  if (!benefit) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-AU', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const totalActual = (benefit.y1Actual || 0) + (benefit.y2Actual || 0) + 
                      (benefit.y3Actual || 0) + (benefit.y4Actual || 0) + 
                      (benefit.y5Actual || 0);
  const realizationPercent = benefit.totalBenefitForecast > 0 
    ? (totalActual / benefit.totalBenefitForecast) * 100 
    : 0;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto p-0">
        <SheetTitle className="sr-only">{benefit.benefitItem}</SheetTitle>
        <SheetDescription className="sr-only">
          Detailed view of benefit item including financial summary, risk assessment, KPI measurements, and realization timeline.
        </SheetDescription>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b z-10">
          <div className="p-6 pb-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="font-mono text-xs border-slate-300 bg-slate-50">
                    {benefit.option}
                  </Badge>
                  <Badge variant="outline" className={tier1Colors[benefit.tier1Category]}>
                    {benefit.tier1Category}
                  </Badge>
                  <Badge variant="outline" className={confidenceColors[benefit.confidence]}>
                    {benefit.confidence} Confidence
                  </Badge>
                </div>
                <h2 className="font-semibold text-slate-900">{benefit.benefitItem}</h2>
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
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Financial Summary Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <DollarSign className="h-4 w-4" style={{ color: '#742774' }} />
                Financial Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Total Benefit Forecast</p>
                  <p className="font-semibold text-slate-900">{formatCurrency(benefit.totalBenefitForecast)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Total Actual</p>
                  <p className="font-semibold text-green-700">{formatCurrency(totalActual)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Realization %</p>
                  <p className="font-semibold text-slate-900">{realizationPercent.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Tier-2 Category</p>
                  <p className="font-semibold text-slate-900">{benefit.tier2Category}</p>
                </div>
              </div>

              {/* Year Breakdown */}
              <div className="border-t pt-3 mt-3">
                <p className="text-xs text-slate-600 mb-2">Yearly Breakdown (Planned)</p>
                <div className="space-y-2">
                  {[
                    { year: 'Y1', value: benefit.y1, actual: benefit.y1Actual },
                    { year: 'Y2', value: benefit.y2, actual: benefit.y2Actual },
                    { year: 'Y3', value: benefit.y3, actual: benefit.y3Actual },
                    { year: 'Y4', value: benefit.y4, actual: benefit.y4Actual },
                    { year: 'Y5', value: benefit.y5, actual: benefit.y5Actual },
                  ].filter(y => y.value > 0 || (y.actual || 0) > 0).map(({ year, value, actual }) => (
                    <div key={year} className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 w-8">{year}</span>
                      <div className="flex-1 mx-3">
                        <div className="relative h-5 bg-slate-100 rounded overflow-hidden">
                          <div
                            className="absolute top-0 left-0 h-full rounded"
                            style={{
                              width: `${(value / benefit.totalBenefitForecast) * 100}%`,
                              backgroundColor: '#742774',
                              opacity: 0.3
                            }}
                          />
                          {actual && actual > 0 && (
                            <div
                              className="absolute top-0 left-0 h-full rounded"
                              style={{
                                width: `${(actual / benefit.totalBenefitForecast) * 100}%`,
                                backgroundColor: '#10b981',
                                opacity: 0.8
                              }}
                            />
                          )}
                        </div>
                      </div>
                      <span className="text-slate-900 font-medium w-24 text-right">
                        {formatCurrency(value)}
                      </span>
                      {actual && actual > 0 && (
                        <span className="text-green-700 font-medium w-24 text-right ml-2">
                          {formatCurrency(actual)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Risk & Certainty Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                Risk & Certainty
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Certainty Best %</p>
                  <p className="font-semibold text-green-700">{benefit.certaintyBest}%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Certainty Worst %</p>
                  <p className="font-semibold text-red-700">{benefit.certaintyWorst}%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Lag (months)</p>
                  <p className="font-semibold text-slate-900">{benefit.lagMonths} months</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Confidence</p>
                  <Badge variant="outline" className={confidenceColors[benefit.confidence]}>
                    {benefit.confidence}
                  </Badge>
                </div>
              </div>
              {benefit.riskNotes && (
                <div className="border-t pt-3 mt-3">
                  <p className="text-xs text-slate-500 mb-1">Risk Notes</p>
                  <p className="text-sm text-slate-700">{benefit.riskNotes}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* KPI & Measurement Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4" style={{ color: '#742774' }} />
                KPI & Measurement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 mb-1">KPI Name</p>
                <p className="text-sm font-semibold text-slate-900">{benefit.kpiName}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Baseline</p>
                  <p className="font-semibold text-slate-900">{benefit.baseline}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Target</p>
                  <p className="font-semibold text-green-700">{benefit.target}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Cadence</p>
                  <p className="font-semibold text-slate-900">{benefit.cadence}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Owner</p>
                  <p className="font-semibold text-slate-900">{benefit.owner}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar className="h-4 w-4 text-blue-600" />
                Realisation Timeline
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Realisation Start</p>
                  <p className="font-semibold text-slate-900">{formatDate(benefit.realisationStart)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Realisation End</p>
                  <p className="font-semibold text-slate-900">{formatDate(benefit.realisationEnd)}</p>
                </div>
              </div>
              
              {/* Visual Timeline */}
              <div className="border-t pt-3 mt-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-600 whitespace-nowrap">
                    {new Date(benefit.realisationStart).toLocaleDateString('en-AU', { month: 'short', year: 'numeric' })}
                  </span>
                  <div className="flex-1 h-2 rounded-full" style={{ backgroundColor: '#742774', opacity: 0.3 }} />
                  <span className="text-xs text-slate-600 whitespace-nowrap">
                    {new Date(benefit.realisationEnd).toLocaleDateString('en-AU', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}
