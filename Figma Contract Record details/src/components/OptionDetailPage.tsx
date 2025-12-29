import { useState } from 'react';
import { OptionItem } from '../types/business-case';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, Save, DollarSign, TrendingUp, AlertTriangle, 
  Target, Clock, Layers, CheckCircle2, XCircle, Star,
  Calendar, Zap, Shield, ThumbsUp, ThumbsDown, FileText,
  BarChart3, Settings, Link2
} from 'lucide-react';
import { cn } from './ui/utils';

interface OptionDetailPageProps {
  option: OptionItem;
  onClose: () => void;
  onSave: (updated: OptionItem) => void;
}

export function OptionDetailPage({ option, onClose, onSave }: OptionDetailPageProps) {
  const [editedOption, setEditedOption] = useState(option);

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

  const getComplexity = () => {
    if (editedOption.totalInvestment > 5000000 || editedOption.timeToValueMonths > 24) return 'High';
    if (editedOption.totalInvestment > 1000000 || editedOption.timeToValueMonths > 12) return 'Medium';
    return 'Low';
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'High': return 'bg-red-100 text-red-800 border-red-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const handleSave = () => {
    onSave(editedOption);
    onClose();
  };

  const optionNumber = option.optionId.match(/\d+/)?.[0] || '00';
  const paddedNumber = optionNumber.padStart(2, '0');
  const complexity = getComplexity();

  // Parse assumptions and categorize them
  const allAssumptions = editedOption.assumptions?.split('\n').filter(a => a.trim()) || [];
  const categorizedAssumptions = {
    general: allAssumptions.filter(a => 
      !a.toLowerCase().includes('financial') && 
      !a.toLowerCase().includes('technical') && 
      !a.toLowerCase().includes('dependency') &&
      !a.toLowerCase().includes('$') &&
      !a.toLowerCase().includes('cost') &&
      !a.toLowerCase().includes('budget')
    ),
    financial: allAssumptions.filter(a => 
      a.toLowerCase().includes('financial') || 
      a.toLowerCase().includes('$') ||
      a.toLowerCase().includes('cost') ||
      a.toLowerCase().includes('budget') ||
      a.toLowerCase().includes('revenue')
    ),
    technical: allAssumptions.filter(a => 
      a.toLowerCase().includes('technical') || 
      a.toLowerCase().includes('technology') ||
      a.toLowerCase().includes('system') ||
      a.toLowerCase().includes('platform')
    ),
    dependencies: allAssumptions.filter(a => 
      a.toLowerCase().includes('dependency') || 
      a.toLowerCase().includes('dependent') ||
      a.toLowerCase().includes('requires') ||
      a.toLowerCase().includes('depends on')
    ),
  };

  const keyRisks = editedOption.keyRisks?.split('\n').filter(r => r.trim()) || [];
  const pros = editedOption.pros?.split('\n').filter(p => p.trim()) || [];
  const cons = editedOption.cons?.split('\n').filter(c => c.trim()) || [];

  // Mock phase data (in real app, this would come from option data)
  const deliveryPhases = [
    { name: 'Planning & Design', duration: '2-3 months', status: 'Pending' },
    { name: 'Development & Build', duration: `${Math.floor(editedOption.timeToValueMonths * 0.5)} months`, status: 'Pending' },
    { name: 'Testing & UAT', duration: '1-2 months', status: 'Pending' },
    { name: 'Deployment & Go-Live', duration: '1 month', status: 'Pending' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between mb-2">
            <Button variant="ghost" onClick={onClose} className="gap-2 h-8 text-xs">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="text-slate-600">Back to Options</span>
            </Button>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={handleSave} className="h-8 text-xs">
                <Save className="h-3.5 w-3.5 mr-1.5" />
                Save Changes
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-lg font-semibold">Option {paddedNumber} - {editedOption.name}</h1>
            <Badge variant="secondary" className="font-mono text-xs h-6">
              {editedOption.optionId}
            </Badge>
            {editedOption.isPreferred && (
              <Badge className="text-xs h-6 gap-1" style={{ backgroundColor: '#742774', color: 'white' }}>
                <Star className="h-3 w-3 fill-white" />
                Preferred Option
              </Badge>
            )}
          </div>
        </div>
      </header>

      {/* Main Content - 12 Column Grid */}
      <div className="p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-4">
          
          {/* Option Summary Card - Full Width */}
          <Card className="col-span-12 border-l-4 shadow-sm" style={{ borderLeftColor: '#742774' }}>
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                  <Target className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Option Summary</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Core information and scope definition</p>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Option ID</label>
                  <p className="text-sm text-slate-900 font-mono">{editedOption.optionId}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Option Name</label>
                  <p className="text-sm text-slate-900">{editedOption.name}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Status</label>
                  <Badge variant="outline" className="text-xs">
                    {editedOption.isPreferred ? 'Preferred - Active' : 'Under Review'}
                  </Badge>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Confidence Level</label>
                  <Badge variant="outline" className="text-xs">
                    {editedOption.confidence}
                  </Badge>
                </div>
              </div>

              <Separator className="my-4" />

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-2">Scope Summary</label>
                <Textarea
                  value={editedOption.scopeSummary}
                  onChange={(e) => setEditedOption({ ...editedOption, scopeSummary: e.target.value })}
                  className="min-h-[80px] text-sm"
                  placeholder="Describe the scope and key deliverables of this option..."
                />
              </div>
            </div>
          </Card>

          {/* Financial Summary Card - 8 columns */}
          <Card className="col-span-8 border-l-4 border-l-green-600 shadow-sm">
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-600">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Financial Summary</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Investment requirements and return metrics</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-600 mb-1">CAPEX</p>
                  <p className="text-sm font-semibold text-slate-900">{formatCurrency(editedOption.capex)}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-600 mb-1">Annual OPEX</p>
                  <p className="text-sm font-semibold text-slate-900">{formatCurrency(editedOption.opexAnnual)}</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg border-2 border-purple-300">
                  <p className="text-xs text-purple-900 mb-1">Total Investment</p>
                  <p className="text-sm font-semibold text-purple-900">{formatCurrency(editedOption.totalInvestment)}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border-2 border-green-300">
                  <p className="text-xs text-green-900 mb-1">NPV</p>
                  <p className="text-sm font-semibold text-green-900">{formatCurrency(editedOption.npv)}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg border-2 border-blue-300">
                  <p className="text-xs text-blue-900 mb-1">ROI</p>
                  <p className="text-sm font-semibold text-blue-900">{editedOption.roiPercent}%</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-600 mb-1">Payback Period</p>
                  <p className="text-sm font-semibold text-slate-900">{editedOption.paybackMonths} months</p>
                </div>
              </div>

              <div className="mt-3 bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="h-4 w-4 text-indigo-600" />
                  <p className="text-xs font-medium text-indigo-900">Benefits Forecast</p>
                </div>
                <p className="text-sm font-semibold text-indigo-900">{formatCurrency(editedOption.benefitsPlanned)}</p>
              </div>
            </div>
          </Card>

          {/* Complexity & Delivery Card - 4 columns */}
          <Card className="col-span-4 border-l-4 border-l-orange-600 shadow-sm">
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-orange-600">
                  <Layers className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Delivery Profile</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Timeline and complexity</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-600 mb-1.5">Complexity Rating</p>
                  <Badge className={cn('text-xs border', getComplexityColor(complexity))}>
                    {complexity} Complexity
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1.5">Time-to-Value</p>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <p className="text-sm font-semibold text-slate-900">{editedOption.timeToValueMonths} months</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-xs font-medium text-slate-700 mb-2">High-Level Phases</p>
                  <div className="space-y-1.5">
                    {deliveryPhases.map((phase, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs bg-slate-50 p-2 rounded border border-slate-200">
                        <span className="text-slate-700">{phase.name}</span>
                        <span className="text-slate-500">{phase.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Assumptions Card with Grouping - 12 columns */}
          <Card className="col-span-12 border-l-4 border-l-blue-600 shadow-sm">
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-600">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Key Assumptions</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Critical planning assumptions grouped by category</p>
                </div>
                <Badge variant="outline" className="text-xs">{allAssumptions.length} total</Badge>
              </div>

              <Tabs defaultValue="all" className="w-full">
                <TabsList className="mb-4">
                  <TabsTrigger value="all" className="text-xs">All ({allAssumptions.length})</TabsTrigger>
                  <TabsTrigger value="general" className="text-xs">General ({categorizedAssumptions.general.length})</TabsTrigger>
                  <TabsTrigger value="financial" className="text-xs">Financial ({categorizedAssumptions.financial.length})</TabsTrigger>
                  <TabsTrigger value="technical" className="text-xs">Technical ({categorizedAssumptions.technical.length})</TabsTrigger>
                  <TabsTrigger value="dependencies" className="text-xs">Dependencies ({categorizedAssumptions.dependencies.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="all">
                  <Textarea
                    value={editedOption.assumptions || ''}
                    onChange={(e) => setEditedOption({ ...editedOption, assumptions: e.target.value })}
                    className="min-h-[180px] text-sm"
                    placeholder="List key assumptions (one per line)..."
                  />
                  {allAssumptions.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-4">
                      {allAssumptions.map((assumption, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2 rounded">
                          <CheckCircle2 className="h-3 w-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{assumption}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="general">
                  {categorizedAssumptions.general.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {categorizedAssumptions.general.map((assumption, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-200">
                          <CheckCircle2 className="h-3 w-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{assumption}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 text-center py-8">No general assumptions documented</p>
                  )}
                </TabsContent>

                <TabsContent value="financial">
                  {categorizedAssumptions.financial.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {categorizedAssumptions.financial.map((assumption, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-green-50 p-2.5 rounded border border-green-200">
                          <DollarSign className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{assumption}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 text-center py-8">No financial assumptions documented</p>
                  )}
                </TabsContent>

                <TabsContent value="technical">
                  {categorizedAssumptions.technical.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {categorizedAssumptions.technical.map((assumption, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-purple-50 p-2.5 rounded border border-purple-200">
                          <Settings className="h-3 w-3 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>{assumption}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 text-center py-8">No technical assumptions documented</p>
                  )}
                </TabsContent>

                <TabsContent value="dependencies">
                  {categorizedAssumptions.dependencies.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {categorizedAssumptions.dependencies.map((assumption, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-orange-50 p-2.5 rounded border border-orange-200">
                          <Link2 className="h-3 w-3 text-orange-600 mt-0.5 flex-shrink-0" />
                          <span>{assumption}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 text-center py-8">No dependency assumptions documented</p>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </Card>

          {/* Key Risks Card - 6 columns */}
          <Card className="col-span-6 border-l-4 border-l-red-600 shadow-sm">
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-red-600">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Key Risks</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Identified risks and mitigation strategies</p>
                </div>
                <Badge className={cn('text-xs border', getRiskBadgeColor(editedOption.risk))}>
                  {editedOption.risk} Risk
                </Badge>
              </div>

              <Textarea
                value={editedOption.keyRisks || ''}
                onChange={(e) => setEditedOption({ ...editedOption, keyRisks: e.target.value })}
                className="min-h-[200px] text-sm"
                placeholder="List key risks and mitigation strategies (one per line)..."
              />

              {keyRisks.length > 0 && (
                <div className="mt-3 space-y-2">
                  {keyRisks.map((risk, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-red-50 p-2.5 rounded border border-red-200">
                      <AlertTriangle className="h-3 w-3 text-red-600 mt-0.5 flex-shrink-0" />
                      <span>{risk}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Strategic Alignment Card - 6 columns */}
          <Card className="col-span-6 border-l-4 border-l-indigo-600 shadow-sm">
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-indigo-600">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Strategic Alignment</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Connection to organizational goals</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-indigo-600" />
                    <p className="text-xs font-medium text-indigo-900">Linked Strategic Goals</p>
                  </div>
                  <p className="text-sm text-slate-700">Digital Transformation, Operational Excellence, Customer Experience Enhancement</p>
                </div>
                <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-indigo-600" />
                    <p className="text-xs font-medium text-indigo-900">Key Performance Indicators</p>
                  </div>
                  <p className="text-sm text-slate-700">Revenue Growth +15%, Cost Reduction -20%, Customer Satisfaction +25%</p>
                </div>
                <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-indigo-600" />
                    <p className="text-xs font-medium text-indigo-900">Organizational Themes</p>
                  </div>
                  <p className="text-sm text-slate-700">Innovation, Agility, Sustainability</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Pros Section - 6 columns */}
          <Card className="col-span-6 border-l-4 border-l-green-500 shadow-sm">
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-500">
                  <ThumbsUp className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Pros & Benefits</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Key advantages of this option</p>
                </div>
                <Badge variant="outline" className="text-xs">{pros.length}</Badge>
              </div>

              <Textarea
                value={editedOption.pros || ''}
                onChange={(e) => setEditedOption({ ...editedOption, pros: e.target.value })}
                className="min-h-[180px] text-sm"
                placeholder="List pros and benefits (one per line)..."
              />

              {pros.length > 0 && (
                <div className="mt-3 space-y-2">
                  {pros.map((pro, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-green-50 p-2.5 rounded border border-green-200">
                      <ThumbsUp className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{pro}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Cons Section - 6 columns */}
          <Card className="col-span-6 border-l-4 border-l-red-500 shadow-sm">
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-red-500">
                  <ThumbsDown className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Cons & Concerns</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Key disadvantages and concerns</p>
                </div>
                <Badge variant="outline" className="text-xs">{cons.length}</Badge>
              </div>

              <Textarea
                value={editedOption.cons || ''}
                onChange={(e) => setEditedOption({ ...editedOption, cons: e.target.value })}
                className="min-h-[180px] text-sm"
                placeholder="List cons and concerns (one per line)..."
              />

              {cons.length > 0 && (
                <div className="mt-3 space-y-2">
                  {cons.map((con, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-red-50 p-2.5 rounded border border-red-200">
                      <ThumbsDown className="h-3 w-3 text-red-600 mt-0.5 flex-shrink-0" />
                      <span>{con}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          {/* Conclusion Card - Full Width */}
          <Card className="col-span-12 border-l-4 shadow-sm" style={{ borderLeftColor: '#742774' }}>
            <div className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">Conclusion & Recommendation</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Overall assessment and suitability rating</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <p className="text-xs font-medium text-slate-700 mb-2">Suitability Rating</p>
                  <div className="flex items-center gap-2">
                    {editedOption.isPreferred ? (
                      <Badge className="text-sm px-3 py-1.5" style={{ backgroundColor: '#742774', color: 'white' }}>
                        ★★★★★ Highly Recommended
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-sm px-3 py-1.5">
                        Under Evaluation
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <p className="text-xs font-medium text-slate-700 mb-2">Recommendation Flag</p>
                  <div className="flex items-center gap-2">
                    {editedOption.isPreferred ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        <span className="text-sm font-medium text-green-700">Recommended for Approval</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-slate-400" />
                        <span className="text-sm font-medium text-slate-600">Pending Review</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <p className="text-xs font-medium text-slate-700 mb-2">Business Case Impact</p>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-indigo-600" />
                    <span className="text-sm font-medium text-slate-700">
                      {editedOption.npv > 0 ? 'Positive' : 'Negative'} Business Value
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
