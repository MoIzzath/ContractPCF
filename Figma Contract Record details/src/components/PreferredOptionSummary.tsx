import { OptionItem } from '../types/business-case';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Star, DollarSign, TrendingUp, Target, Clock, 
  AlertTriangle, ExternalLink, Sparkles, CheckCircle2
} from 'lucide-react';
import { cn } from './ui/utils';

interface PreferredOptionSummaryProps {
  options: OptionItem[];
  onViewDetails?: (option: OptionItem) => void;
}

export function PreferredOptionSummary({ options, onViewDetails }: PreferredOptionSummaryProps) {
  const preferredOption = options.find(opt => opt.isPreferred);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  if (!preferredOption) {
    return (
      <div className="p-3 pb-0">
        <Card className="border-l-4 border-l-slate-400 shadow-sm">
          <div className="p-4">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-200">
                <Star className="h-4 w-4 text-slate-500" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">Preferred Option</h3>
                <p className="text-xs text-slate-500 mt-0.5">No preferred option selected</p>
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-center">
              <p className="text-sm text-slate-600">
                Select a preferred option from the list below by clicking the star icon.
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const optionNumber = preferredOption.optionId.match(/\d+/)?.[0] || '00';
  const paddedNumber = optionNumber.padStart(2, '0');

  // Generate recommendation reason based on option data
  const generateRecommendationReason = () => {
    const reasons: string[] = [];
    
    // Financial strength
    if (preferredOption.npv > 1000000) {
      reasons.push(`strong net present value of ${formatCurrency(preferredOption.npv)}`);
    }
    
    // ROI appeal
    if (preferredOption.roiPercent > 50) {
      reasons.push(`exceptional return on investment of ${preferredOption.roiPercent}%`);
    } else if (preferredOption.roiPercent > 25) {
      reasons.push(`solid return on investment of ${preferredOption.roiPercent}%`);
    }
    
    // Timeline consideration
    if (preferredOption.timeToValueMonths <= 12) {
      reasons.push(`rapid ${preferredOption.timeToValueMonths}-month time-to-value`);
    }
    
    // Risk profile
    if (preferredOption.risk === 'Low') {
      reasons.push('low risk profile');
    } else if (preferredOption.risk === 'Medium') {
      reasons.push('manageable risk profile');
    }
    
    if (reasons.length === 0) {
      return `Option ${paddedNumber} has been selected as the preferred implementation approach based on comprehensive analysis and stakeholder alignment.`;
    }
    
    return `Option ${paddedNumber} is recommended due to its ${reasons.slice(0, 3).join(', ')}, making it the optimal choice for achieving strategic objectives while balancing investment, risk, and delivery timeline.`;
  };

  const recommendationReason = generateRecommendationReason();
  const assumptionsCount = preferredOption.assumptions ? preferredOption.assumptions.split('\n').filter(a => a.trim()).length : 0;
  const risksCount = preferredOption.keyRisks ? preferredOption.keyRisks.split('\n').filter(r => r.trim()).length : 0;

  return (
    <div className="p-3 pb-0">
      <Card className="border-l-4 shadow-lg border" style={{ borderLeftColor: '#742774' }}>
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                <Star className="h-4 w-4 text-white fill-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">Preferred Option</h3>
                <p className="text-xs text-slate-500 mt-0.5">Recommended implementation approach</p>
              </div>
            </div>
            <Badge className="text-xs px-2 py-0.5 gap-1 h-6" style={{ backgroundColor: '#742774', color: 'white' }}>
              <Sparkles className="h-3 w-3" />
              Recommended
            </Badge>
          </div>

          {/* Option Title */}
          <div className="mb-3 pb-3 border-b border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-slate-900 mb-0.5 text-sm">
                  Option {paddedNumber} - {preferredOption.name}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">{preferredOption.scopeSummary || 'No scope summary provided'}</p>
              </div>
              {onViewDetails && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs ml-3 flex-shrink-0"
                  onClick={() => onViewDetails(preferredOption)}
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  View Details
                </Button>
              )}
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-5 gap-2 mb-3">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-2.5 rounded-lg border border-purple-200">
              <div className="flex items-center gap-1.5 mb-1">
                <DollarSign className="h-3.5 w-3.5 text-purple-700" />
                <p className="text-xs font-medium text-purple-900">Total Cost</p>
              </div>
              <p className="text-sm font-semibold text-purple-900">{formatCurrency(preferredOption.totalInvestment)}</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-2.5 rounded-lg border border-green-200">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp className="h-3.5 w-3.5 text-green-700" />
                <p className="text-xs font-medium text-green-900">Benefits</p>
              </div>
              <p className="text-sm font-semibold text-green-900">{formatCurrency(preferredOption.benefitsPlanned)}</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-2.5 rounded-lg border border-blue-200">
              <div className="flex items-center gap-1.5 mb-1">
                <Target className="h-3.5 w-3.5 text-blue-700" />
                <p className="text-xs font-medium text-blue-900">ROI</p>
              </div>
              <p className="text-sm font-semibold text-blue-900">{preferredOption.roiPercent}%</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-2.5 rounded-lg border border-orange-200">
              <div className="flex items-center gap-1.5 mb-1">
                <AlertTriangle className="h-3.5 w-3.5 text-orange-700" />
                <p className="text-xs font-medium text-orange-900">Risk Level</p>
              </div>
              <Badge className={cn('text-xs border h-5 px-2', getRiskBadgeColor(preferredOption.risk))}>
                {preferredOption.risk}
              </Badge>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-2.5 rounded-lg border border-indigo-200">
              <div className="flex items-center gap-1.5 mb-1">
                <Clock className="h-3.5 w-3.5 text-indigo-700" />
                <p className="text-xs font-medium text-indigo-900">Timeline</p>
              </div>
              <p className="text-sm font-semibold text-indigo-900">{preferredOption.timeToValueMonths}m</p>
            </div>
          </div>

          {/* Reason for Recommendation */}
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mb-3">
            <div className="flex items-start gap-2 mb-1.5">
              <Sparkles className="h-3.5 w-3.5 text-purple-600 mt-0.5 flex-shrink-0" />
              <h4 className="text-xs font-semibold text-slate-900">Reason for Recommendation</h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{recommendationReason}</p>
          </div>

          {/* Bottom Row - Financial + Metadata */}
          <div className="grid grid-cols-2 gap-3">
            {/* Financial Highlights */}
            <div className="bg-white p-3 rounded-lg border border-slate-200">
              <h4 className="text-xs font-semibold text-slate-900 mb-2">Financial Highlights</h4>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">NPV</p>
                  <p className="text-sm font-semibold text-green-700">{formatCurrency(preferredOption.npv)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">Payback</p>
                  <p className="text-sm font-semibold text-slate-900">{preferredOption.paybackMonths}m</p>
                </div>
              </div>
            </div>

            {/* Planning Metadata */}
            <div className="bg-white p-3 rounded-lg border border-slate-200">
              <h4 className="text-xs font-semibold text-slate-900 mb-2">Planning Data</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-600">Assumptions</p>
                    <p className="text-sm font-semibold text-slate-900">{assumptionsCount}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-orange-600 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-600">Key Risks</p>
                    <p className="text-sm font-semibold text-slate-900">{risksCount}</p>
                  </div>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-100">
                <Badge variant="outline" className="text-xs">
                  Confidence: {preferredOption.confidence}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
