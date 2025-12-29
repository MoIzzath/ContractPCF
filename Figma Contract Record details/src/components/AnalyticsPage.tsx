import { useState, useMemo } from 'react';
import { BusinessCase } from '../types/business-case';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  DollarSign, 
  Target, 
  CheckCircle2,
  Clock,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ChevronDown,
  ChevronUp,
  Filter
} from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

interface AnalyticsPageProps {
  businessCases: BusinessCase[];
}

export function AnalyticsPage({ businessCases }: AnalyticsPageProps) {
  const [filterStage, setFilterStage] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterRisk, setFilterRisk] = useState<string>('all');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Filter business cases
  const filteredCases = useMemo(() => {
    return businessCases.filter(bc => {
      if (filterStage !== 'all' && bc.stage !== filterStage) return false;
      if (filterPriority !== 'all' && bc.priority !== filterPriority) return false;
      if (filterRisk !== 'all' && bc.riskRating !== filterRisk) return false;
      return true;
    });
  }, [businessCases, filterStage, filterPriority, filterRisk]);

  // Calculate Portfolio Metrics
  const metrics = useMemo(() => {
    const totalInvestment = filteredCases.reduce((sum, bc) => sum + bc.capexTotal + bc.opexTotal, 0);
    const totalBenefits = filteredCases.reduce((sum, bc) => sum + bc.benefitPlannedTotal, 0);
    const avgROI = filteredCases.length > 0 
      ? filteredCases.reduce((sum, bc) => sum + (bc.roiPercent || 0), 0) / filteredCases.length 
      : 0;
    const avgPayback = filteredCases.length > 0
      ? filteredCases.reduce((sum, bc) => sum + (bc.paybackMonths || 0), 0) / filteredCases.length
      : 0;

    // Status breakdown
    const approved = filteredCases.filter(bc => bc.status === 'Approved').length;
    const inReview = filteredCases.filter(bc => bc.status === 'In Review').length;
    const draft = filteredCases.filter(bc => bc.status === 'Draft').length;
    const onHold = filteredCases.filter(bc => bc.status === 'On Hold').length;

    // Risk breakdown
    const highRisk = filteredCases.filter(bc => bc.riskRating === 'High').length;
    const mediumRisk = filteredCases.filter(bc => bc.riskRating === 'Medium').length;
    const lowRisk = filteredCases.filter(bc => bc.riskRating === 'Low').length;

    // Priority breakdown
    const must = filteredCases.filter(bc => bc.priority === 'Must').length;
    const should = filteredCases.filter(bc => bc.priority === 'Should').length;
    const could = filteredCases.filter(bc => bc.priority === 'Could').length;

    // Value concentration
    const sortedByValue = [...filteredCases].sort((a, b) => 
      (b.benefitPlannedTotal || 0) - (a.benefitPlannedTotal || 0)
    );
    const topCaseValue = sortedByValue[0]?.benefitPlannedTotal || 0;
    const valueConcentration = totalBenefits > 0 ? (topCaseValue / totalBenefits * 100) : 0;

    // Calculate health score (0-100)
    let healthScore = 50; // Base score
    if (approved > filteredCases.length * 0.5) healthScore += 20;
    if (highRisk < filteredCases.length * 0.2) healthScore += 15;
    if (avgROI > 50) healthScore += 15;
    if (onHold < filteredCases.length * 0.1) healthScore += 10;
    healthScore = Math.min(100, Math.max(0, healthScore));

    return {
      totalCases: filteredCases.length,
      totalInvestment,
      totalBenefits,
      avgROI,
      avgPayback,
      approved,
      inReview,
      draft,
      onHold,
      highRisk,
      mediumRisk,
      lowRisk,
      must,
      should,
      could,
      valueConcentration,
      healthScore,
      topCases: sortedByValue.slice(0, 5)
    };
  }, [filteredCases]);

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount.toFixed(0)}`;
  };

  const getHealthColor = (score: number) => {
    if (score >= 75) return 'text-emerald-600';
    if (score >= 50) return 'text-amber-600';
    return 'text-red-600';
  };

  const getHealthLabel = (score: number) => {
    if (score >= 75) return 'Strong';
    if (score >= 50) return 'Moderate';
    return 'At Risk';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="px-8 py-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-slate-900" style={{ fontSize: '2rem', fontWeight: 500 }}>
                Portfolio Analytics
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                Performance insights across {metrics.totalCases} business cases
              </p>
            </div>
            
            {/* Filters */}
            <div className="flex items-center gap-3">
              <Filter className="h-4 w-4 text-slate-400" />
              <Select value={filterStage} onValueChange={setFilterStage}>
                <SelectTrigger className="w-36 h-9">
                  <SelectValue placeholder="Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  <SelectItem value="Idea">Idea</SelectItem>
                  <SelectItem value="Initiate">Initiate</SelectItem>
                  <SelectItem value="Assess">Assess</SelectItem>
                  <SelectItem value="Decide">Decide</SelectItem>
                  <SelectItem value="Post-Review">Post-Review</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-36 h-9">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="Must">Must Have</SelectItem>
                  <SelectItem value="Should">Should Have</SelectItem>
                  <SelectItem value="Could">Could Have</SelectItem>
                  <SelectItem value="Won't">Won't Have</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterRisk} onValueChange={setFilterRisk}>
                <SelectTrigger className="w-36 h-9">
                  <SelectValue placeholder="Risk" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Risk Levels</SelectItem>
                  <SelectItem value="Low">Low Risk</SelectItem>
                  <SelectItem value="Medium">Medium Risk</SelectItem>
                  <SelectItem value="High">High Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-8 space-y-8">
        {/* Portfolio Health Overview - 4 Cards */}
        <div>
          <h2 className="text-slate-900 mb-4" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
            Portfolio Health
          </h2>
          <div className="grid grid-cols-4 gap-6">
            {/* Health Score */}
            <Card className="p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className={`text-5xl ${getHealthColor(metrics.healthScore)}`} style={{ fontWeight: 300 }}>
                    {Math.round(metrics.healthScore)}
                  </span>
                  <span className="text-slate-400 text-xl">/100</span>
                </div>
                <div>
                  <div className="text-sm text-slate-900 mb-2" style={{ fontWeight: 500 }}>
                    Portfolio Health
                  </div>
                  <Badge 
                    variant="outline" 
                    className={
                      metrics.healthScore >= 75 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : metrics.healthScore >= 50
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-red-50 text-red-700 border-red-200'
                    }
                  >
                    {getHealthLabel(metrics.healthScore)}
                  </Badge>
                  <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                    Based on approval rate, risk profile, and ROI performance
                  </p>
                </div>
              </div>
            </Card>

            {/* Total Investment */}
            <Card className="p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <DollarSign className="h-6 w-6 text-slate-400" />
                  <span className="text-3xl text-slate-900" style={{ fontWeight: 300 }}>
                    {formatCurrency(metrics.totalInvestment)}
                  </span>
                </div>
                <div>
                  <div className="text-sm text-slate-900 mb-2" style={{ fontWeight: 500 }}>
                    Total Investment
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Combined CAPEX & OPEX across portfolio
                  </p>
                </div>
              </div>
            </Card>

            {/* Expected Benefits */}
            <Card className="p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <Target className="h-6 w-6 text-purple-500" />
                  <span className="text-3xl text-slate-900" style={{ fontWeight: 300 }}>
                    {formatCurrency(metrics.totalBenefits)}
                  </span>
                </div>
                <div>
                  <div className="text-sm text-slate-900 mb-2" style={{ fontWeight: 500 }}>
                    Expected Benefits
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-600 text-xs">
                    <TrendingUp className="h-3 w-3" />
                    <span style={{ fontWeight: 500 }}>
                      {((metrics.totalBenefits / metrics.totalInvestment - 1) * 100).toFixed(0)}% ROI
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Average Payback */}
            <Card className="p-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <Clock className="h-6 w-6 text-slate-400" />
                  <span className="text-3xl text-slate-900" style={{ fontWeight: 300 }}>
                    {Math.round(metrics.avgPayback)}
                  </span>
                  <span className="text-slate-500 text-sm">mo</span>
                </div>
                <div>
                  <div className="text-sm text-slate-900 mb-2" style={{ fontWeight: 500 }}>
                    Avg Payback
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Average time to recover investment
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Portfolio Status & Risk - 2 Cards Side by Side */}
        <div className="grid grid-cols-2 gap-6">
          {/* Status Distribution */}
          <Card className="p-8 shadow-sm">
            <h3 className="text-slate-900 mb-6" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
              Status Distribution
            </h3>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span className="text-sm text-slate-700">Approved</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${(metrics.approved / metrics.totalCases) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-900 w-8 text-right" style={{ fontWeight: 500 }}>
                    {metrics.approved}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-amber-500" />
                  <span className="text-sm text-slate-700">In Review</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(metrics.inReview / metrics.totalCases) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-900 w-8 text-right" style={{ fontWeight: 500 }}>
                    {metrics.inReview}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Minus className="h-5 w-5 text-slate-400" />
                  <span className="text-sm text-slate-700">Draft</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-slate-400 rounded-full"
                      style={{ width: `${(metrics.draft / metrics.totalCases) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-900 w-8 text-right" style={{ fontWeight: 500 }}>
                    {metrics.draft}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <span className="text-sm text-slate-700">On Hold</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500 rounded-full"
                      style={{ width: `${(metrics.onHold / metrics.totalCases) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-900 w-8 text-right" style={{ fontWeight: 500 }}>
                    {metrics.onHold}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Risk Profile */}
          <Card className="p-8 shadow-sm">
            <h3 className="text-slate-900 mb-6" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
              Risk Profile
            </h3>
            <div className="space-y-6">
              {/* Risk Gauge */}
              <div className="flex items-center justify-center">
                <div className="relative h-32 w-64">
                  <div className="absolute inset-0 flex items-end justify-center gap-1">
                    {Array.from({ length: metrics.lowRisk }).map((_, i) => (
                      <div key={`low-${i}`} className="w-3 h-20 bg-emerald-500 rounded-sm" />
                    ))}
                    {Array.from({ length: metrics.mediumRisk }).map((_, i) => (
                      <div key={`med-${i}`} className="w-3 h-24 bg-amber-500 rounded-sm" />
                    ))}
                    {Array.from({ length: metrics.highRisk }).map((_, i) => (
                      <div key={`high-${i}`} className="w-3 h-32 bg-red-500 rounded-sm" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Risk Legend */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div className="text-center">
                  <div className="text-2xl text-emerald-600" style={{ fontWeight: 300 }}>
                    {metrics.lowRisk}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Low Risk</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-amber-600" style={{ fontWeight: 300 }}>
                    {metrics.mediumRisk}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Medium Risk</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-red-600" style={{ fontWeight: 300 }}>
                    {metrics.highRisk}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">High Risk</div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Key Insights */}
        <Card className="p-8 shadow-sm">
          <h3 className="text-slate-900 mb-6" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
            Key Insights
          </h3>
          <div className="grid grid-cols-3 gap-6">
            {/* Value Concentration */}
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <div className="text-sm text-amber-900 mb-1" style={{ fontWeight: 500 }}>
                    Value Concentration
                  </div>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    {metrics.valueConcentration.toFixed(0)}% of portfolio value depends on top case
                  </p>
                </div>
              </div>
            </div>

            {/* High Priority Cases */}
            <div className="p-4 bg-purple-50 border border-purple-100 rounded-lg">
              <div className="flex items-start gap-3">
                <Target className="h-5 w-5 text-purple-600 mt-0.5" />
                <div>
                  <div className="text-sm text-purple-900 mb-1" style={{ fontWeight: 500 }}>
                    Must-Have Cases
                  </div>
                  <p className="text-xs text-purple-700 leading-relaxed">
                    {metrics.must} critical cases ({((metrics.must / metrics.totalCases) * 100).toFixed(0)}% of portfolio)
                  </p>
                </div>
              </div>
            </div>

            {/* At-Risk Cases */}
            {metrics.highRisk > 0 && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <div className="text-sm text-red-900 mb-1" style={{ fontWeight: 500 }}>
                      High Risk Cases
                    </div>
                    <p className="text-xs text-red-700 leading-relaxed">
                      {metrics.highRisk} cases require immediate attention
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Top Performing Cases */}
        <Card className="p-8 shadow-sm">
          <h3 className="text-slate-900 mb-6" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
            Top Performing Cases
          </h3>
          <div className="space-y-3">
            {metrics.topCases.map((bc, index) => (
              <div 
                key={bc.id}
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-purple-200 transition-colors"
              >
                <div 
                  className="flex items-center justify-center h-8 w-8 rounded-full text-white text-sm"
                  style={{ 
                    fontWeight: 600,
                    backgroundColor: index === 0 ? '#6A0DAD' : index === 1 ? '#8B35D6' : '#A65EE8'
                  }}
                >
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-slate-900 mb-0.5" style={{ fontWeight: 500 }}>
                    {bc.title}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span>{bc.businessCaseId}</span>
                    <span>•</span>
                    <Badge variant="outline" className="text-xs">
                      {bc.priority}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-8 text-xs">
                  <div className="text-right">
                    <div className="text-slate-500">Benefits</div>
                    <div className="text-slate-900" style={{ fontWeight: 500 }}>
                      {formatCurrency(bc.benefitPlannedTotal || 0)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-500">ROI</div>
                    <div className="text-emerald-600" style={{ fontWeight: 500 }}>
                      {bc.roiPercent?.toFixed(0)}%
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-500">Payback</div>
                    <div className="text-slate-900" style={{ fontWeight: 500 }}>
                      {bc.paybackMonths} mo
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Advanced Analytics - Collapsible */}
        <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
          <Card className="shadow-sm">
            <CollapsibleTrigger asChild>
              <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors">
                <div className="text-left">
                  <h3 className="text-slate-900" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                    Advanced Analytics
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Detailed breakdowns and trend analysis
                  </p>
                </div>
                {showAdvanced ? (
                  <ChevronUp className="h-5 w-5 text-slate-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-400" />
                )}
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="px-6 pb-6 pt-2">
                <div className="grid grid-cols-2 gap-6">
                  {/* Priority Breakdown */}
                  <div>
                    <h4 className="text-sm text-slate-900 mb-4" style={{ fontWeight: 500 }}>
                      Priority Distribution
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <span className="text-sm text-slate-700">Must Have</span>
                        <span className="text-sm text-slate-900" style={{ fontWeight: 600 }}>
                          {metrics.must}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                        <span className="text-sm text-slate-700">Should Have</span>
                        <span className="text-sm text-slate-900" style={{ fontWeight: 600 }}>
                          {metrics.should}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <span className="text-sm text-slate-700">Could Have</span>
                        <span className="text-sm text-slate-900" style={{ fontWeight: 600 }}>
                          {metrics.could}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Portfolio Summary */}
                  <div>
                    <h4 className="text-sm text-slate-900 mb-4" style={{ fontWeight: 500 }}>
                      Portfolio Summary
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm text-slate-700">Total Cases</span>
                        <span className="text-sm text-slate-900" style={{ fontWeight: 600 }}>
                          {metrics.totalCases}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm text-slate-700">Avg ROI</span>
                        <span className="text-sm text-emerald-600" style={{ fontWeight: 600 }}>
                          {metrics.avgROI.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm text-slate-700">Total Value</span>
                        <span className="text-sm text-slate-900" style={{ fontWeight: 600 }}>
                          {formatCurrency(metrics.totalBenefits - metrics.totalInvestment)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      </div>
    </div>
  );
}
