import { useState, useMemo } from 'react';
import { RiskItem } from '../types/business-case';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet';
import { AlertTriangle, ChevronDown, ChevronUp, Shield, TrendingUp, X, Plus, Pencil, Check } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { cn } from './ui/utils';
import { CommentableSection } from './CommentableSection';

interface RisksTabProps {
  risks?: RiskItem[];
  deliveryTimelineRisks?: string;
  strategicOrganisationalRisks?: string;
  onRisksChange?: (risks: RiskItem[]) => void;
  onDeliveryTimelineRisksChange?: (text: string) => void;
  onStrategicOrganisationalRisksChange?: (text: string) => void;
  onAddComment?: (sectionId: string, sectionName: string, content: string) => void;
  onViewComments?: () => void;
  commentCount?: (sectionId: string) => number;
}

export function RisksTab({
  risks = [],
  deliveryTimelineRisks = '',
  strategicOrganisationalRisks = '',
  onRisksChange,
  onDeliveryTimelineRisksChange,
  onStrategicOrganisationalRisksChange,
  onAddComment,
  onViewComments,
  commentCount
}: RisksTabProps) {
  
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const [strategicOpen, setStrategicOpen] = useState(false);
  const [heatmapOpen, setHeatmapOpen] = useState(false);
  const [isAddRiskPanelOpen, setIsAddRiskPanelOpen] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(null);
  const [isEditPanelOpen, setIsEditPanelOpen] = useState(false);
  
  // Edit mode state for text sections
  const [isEditingDelivery, setIsEditingDelivery] = useState(false);
  const [isEditingStrategic, setIsEditingStrategic] = useState(false);
  
  // Temporary state for editing
  const [deliveryDraft, setDeliveryDraft] = useState(deliveryTimelineRisks);
  const [strategicDraft, setStrategicDraft] = useState(strategicOrganisationalRisks);
  
  // New risk form state
  const [newRisk, setNewRisk] = useState<Partial<RiskItem>>({
    riskTitle: '',
    category: 'Delivery',
    impact: 'Medium',
    likelihood: 'Medium',
    mitigationStrategy: '',
    owner: '',
    status: 'Open',
    dateIdentified: new Date().toISOString().split('T')[0],
    targetCloseDate: ''
  });

  // Calculate risk rating
  const calculateRating = (impact: string, likelihood: string): number => {
    const impactScore = impact === 'High' ? 3 : impact === 'Medium' ? 2 : 1;
    const likelihoodScore = likelihood === 'High' ? 3 : likelihood === 'Medium' ? 2 : 1;
    return impactScore * likelihoodScore;
  };

  // Get badge color for impact/likelihood
  const getImpactColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  // Get rating color
  const getRatingColor = (rating: number) => {
    if (rating >= 7) return 'bg-red-600 text-white';
    if (rating >= 4) return 'bg-amber-500 text-white';
    return 'bg-green-600 text-white';
  };

  // Calculate heatmap data
  const heatmapData = useMemo(() => {
    const grid: { [key: string]: number } = {
      'High-High': 0,
      'High-Medium': 0,
      'High-Low': 0,
      'Medium-High': 0,
      'Medium-Medium': 0,
      'Medium-Low': 0,
      'Low-High': 0,
      'Low-Medium': 0,
      'Low-Low': 0,
    };

    risks.forEach(risk => {
      const key = `${risk.impact}-${risk.likelihood}`;
      if (grid[key] !== undefined) {
        grid[key]++;
      }
    });

    return grid;
  }, [risks]);

  // Get heatmap cell color
  const getHeatmapColor = (impact: string, likelihood: string) => {
    const rating = calculateRating(impact, likelihood);
    if (rating >= 7) return 'bg-red-500';
    if (rating >= 4) return 'bg-amber-400';
    return 'bg-green-500';
  };

  // Get status badge color
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'Open': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Mitigated': return 'bg-green-100 text-green-700 border-green-200';
      case 'Accepted': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Closed': return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  // Handle add new risk
  const handleAddRisk = () => {
    if (!newRisk.riskTitle || !newRisk.owner) {
      return; // Basic validation
    }

    const rating = calculateRating(newRisk.impact || 'Medium', newRisk.likelihood || 'Medium');
    
    const riskToAdd: RiskItem = {
      id: `risk-${Date.now()}`,
      riskTitle: newRisk.riskTitle,
      category: newRisk.category as RiskItem['category'],
      impact: newRisk.impact as RiskItem['impact'],
      likelihood: newRisk.likelihood as RiskItem['likelihood'],
      rating,
      mitigationStrategy: newRisk.mitigationStrategy || '',
      owner: newRisk.owner,
      status: newRisk.status as RiskItem['status'],
      dateIdentified: newRisk.dateIdentified,
      targetCloseDate: newRisk.targetCloseDate
    };

    if (onRisksChange) {
      onRisksChange([...risks, riskToAdd]);
    }

    // Reset form and close panel
    setNewRisk({
      riskTitle: '',
      category: 'Delivery',
      impact: 'Medium',
      likelihood: 'Medium',
      mitigationStrategy: '',
      owner: '',
      status: 'Open',
      dateIdentified: new Date().toISOString().split('T')[0],
      targetCloseDate: ''
    });
    setIsAddRiskPanelOpen(false);
  };

  // Handle cancel
  const handleCancelAddRisk = () => {
    setNewRisk({
      riskTitle: '',
      category: 'Delivery',
      impact: 'Medium',
      likelihood: 'Medium',
      mitigationStrategy: '',
      owner: '',
      status: 'Open',
      dateIdentified: new Date().toISOString().split('T')[0],
      targetCloseDate: ''
    });
    setIsAddRiskPanelOpen(false);
  };

  // Calculate current rating for preview
  const currentRating = useMemo(() => {
    return calculateRating(newRisk.impact || 'Medium', newRisk.likelihood || 'Medium');
  }, [newRisk.impact, newRisk.likelihood]);

  // Handlers for editing text sections
  const handleStartEditDelivery = () => {
    setDeliveryDraft(deliveryTimelineRisks);
    setIsEditingDelivery(true);
    setDeliveryOpen(true);
  };

  const handleSaveDelivery = () => {
    if (onDeliveryTimelineRisksChange) {
      onDeliveryTimelineRisksChange(deliveryDraft);
    }
    setIsEditingDelivery(false);
  };

  const handleCancelDelivery = () => {
    setDeliveryDraft(deliveryTimelineRisks);
    setIsEditingDelivery(false);
  };

  const handleStartEditStrategic = () => {
    setStrategicDraft(strategicOrganisationalRisks);
    setIsEditingStrategic(true);
    setStrategicOpen(true);
  };

  const handleSaveStrategic = () => {
    if (onStrategicOrganisationalRisksChange) {
      onStrategicOrganisationalRisksChange(strategicDraft);
    }
    setIsEditingStrategic(false);
  };

  const handleCancelStrategic = () => {
    setStrategicDraft(strategicOrganisationalRisks);
    setIsEditingStrategic(false);
  };

  // Handle edit existing risk
  const handleUpdateRisk = () => {
    if (!selectedRisk || !selectedRisk.riskTitle || !selectedRisk.owner) {
      return;
    }

    const updatedRisks = risks.map(r => 
      r.id === selectedRisk.id ? selectedRisk : r
    );

    if (onRisksChange) {
      onRisksChange(updatedRisks);
    }

    setIsEditPanelOpen(false);
    setSelectedRisk(null);
  };

  const handleDeleteRisk = () => {
    if (!selectedRisk) return;

    const updatedRisks = risks.filter(r => r.id !== selectedRisk.id);

    if (onRisksChange) {
      onRisksChange(updatedRisks);
    }

    setIsEditPanelOpen(false);
    setSelectedRisk(null);
  };

  const handleCancelEditRisk = () => {
    setIsEditPanelOpen(false);
    setSelectedRisk(null);
  };

  const handleRiskFieldChange = (field: keyof RiskItem, value: any) => {
    if (!selectedRisk) return;
    
    let updatedRisk = { ...selectedRisk, [field]: value };
    
    // Recalculate rating if impact or likelihood changes
    if (field === 'impact' || field === 'likelihood') {
      updatedRisk.rating = calculateRating(updatedRisk.impact, updatedRisk.likelihood);
    }
    
    setSelectedRisk(updatedRisk);
  };

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-slate-50 to-white">
      <div className="p-6 space-y-6">
        {/* Introduction */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            This section outlines the key risks that may affect timelines, delivery, benefits realisation, or organisational outcomes. 
            Ratings and mitigations support investment assessment and executive decision-making.
          </p>
        </div>

        {/* Key Risks */}
        <CommentableSection
          sectionId="risks-register"
          sectionName="Key Risks"
          commentCount={commentCount ? commentCount('risks-register') : 0}
          onAddComment={onAddComment || (() => {})}
          onViewComments={onViewComments || (() => {})}
        >
          <Card className="border border-slate-200 shadow-sm">
            <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-slate-900" style={{ fontSize: '1.125rem' }}>Key Risks</h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Comprehensive risk register with impact, likelihood, and mitigation strategies
                  </p>
                </div>
              </div>
            </div>

            {/* Risk List */}
            <div className="px-6 py-4 space-y-3">
              {/* Summary Stats */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">{risks.length}</span> total • 
                    <span className="font-semibold text-red-700 ml-1">{risks.filter(r => r.rating >= 7).length}</span> High Risk • 
                    <span className="font-semibold text-green-700 ml-1">{risks.filter(r => r.status === 'Mitigated').length}</span> Mitigated • 
                    <span className="font-semibold text-blue-700 ml-1">{risks.filter(r => r.status === 'Open').length}</span> Open
                  </p>
                </div>
                <Button
                  onClick={() => setIsAddRiskPanelOpen(true)}
                  size="sm"
                  className="gap-2 text-white h-7 text-xs"
                  style={{ backgroundColor: '#742774' }}
                >
                  <Plus className="h-3 w-3" />
                  Add Risk
                </Button>
              </div>

              {/* Risks List */}
              {risks.length > 0 ? (
                <div className="space-y-1.5">
                  {risks.map((risk) => (
                    <div
                      key={risk.id}
                      onClick={() => {
                        setSelectedRisk(risk);
                        setIsEditPanelOpen(true);
                      }}
                      className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 hover:border-purple-300 hover:bg-purple-50/30 cursor-pointer transition-all group"
                    >
                      <Badge variant="outline" className="text-[10px] shrink-0 bg-slate-100 text-slate-700 border-slate-300">
                        {risk.category}
                      </Badge>
                      <p className="text-xs font-medium text-slate-900 group-hover:text-purple-900 flex-1 min-w-0 truncate">
                        {risk.riskTitle}
                      </p>
                      {risk.owner && (
                        <span className="text-[11px] text-slate-500 shrink-0">
                          {risk.owner}
                        </span>
                      )}
                      <Badge 
                        variant="outline" 
                        className={cn("text-[10px] shrink-0", getImpactColor(risk.impact))}
                      >
                        {risk.impact}
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={cn("text-[10px] shrink-0", getImpactColor(risk.likelihood))}
                      >
                        {risk.likelihood}
                      </Badge>
                      <div className={cn(
                        "h-6 w-6 rounded flex items-center justify-center text-[10px] font-semibold shrink-0",
                        getRatingColor(risk.rating)
                      )}>
                        {risk.rating}
                      </div>
                      <Badge 
                        variant="outline" 
                        className={cn("text-[10px] shrink-0", getStatusColor(risk.status))}
                      >
                        {risk.status || 'Open'}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200">
                  <Shield className="h-8 w-8 mx-auto mb-2 text-slate-300" />
                  <p className="text-sm text-slate-600">No risks identified yet</p>
                  <Button
                    onClick={() => setIsAddRiskPanelOpen(true)}
                    size="sm"
                    className="mt-3 gap-2 text-white"
                    style={{ backgroundColor: '#742774' }}
                  >
                    <Plus className="h-4 w-4" />
                    Add First Risk
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </CommentableSection>

        {/* Risk Heatmap */}
        <Collapsible open={heatmapOpen} onOpenChange={setHeatmapOpen}>
          <Card className="border border-slate-200 shadow-sm">
            <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
              <div className="flex items-center justify-between">
                <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
                  <h3 className="text-slate-900" style={{ fontSize: '1.125rem' }}>Risk Heatmap</h3>
                </CollapsibleTrigger>
                <CollapsibleTrigger className="p-1.5">
                  {heatmapOpen ? (
                    <ChevronUp className="h-5 w-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400" />
                  )}
                </CollapsibleTrigger>
              </div>
              <p className="text-sm text-slate-600 mt-0.5">
                Visual distribution of risks by impact and likelihood
              </p>
            </div>

            <CollapsibleContent>
              <div className="p-6">
                {/* Label */}
                <div className="mb-6 inline-block">
                  <span 
                    className="px-3 py-1.5 rounded"
                    style={{ 
                      backgroundColor: '#C7CD33', 
                      color: '#E32525', 
                      fontWeight: 700,
                      fontSize: '13px'
                    }}
                  >
                    2D Matrix Heatmap with Values
                  </span>
                </div>
                
                <div className="flex items-center justify-center gap-8">
                  {/* Heatmap Grid */}
                  <div className="relative">
                    <div className="grid grid-cols-4 gap-3">
                      {/* Header row */}
                      <div></div>
                      <div className="text-center text-sm text-slate-600 pb-2">Low</div>
                      <div className="text-center text-sm text-slate-600 pb-2">Medium</div>
                      <div className="text-center text-sm text-slate-600 pb-2">High</div>

                      {/* High Impact Row */}
                      <div className="flex items-center justify-end pr-3 text-sm text-slate-600">High</div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('High', 'Low'),
                        heatmapData['High-Low'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['High-Low'] || '—'}</span>
                      </div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('High', 'Medium'),
                        heatmapData['High-Medium'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['High-Medium'] || '—'}</span>
                      </div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('High', 'High'),
                        heatmapData['High-High'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['High-High'] || '—'}</span>
                      </div>

                      {/* Medium Impact Row */}
                      <div className="flex items-center justify-end pr-3 text-sm text-slate-600">Medium</div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('Medium', 'Low'),
                        heatmapData['Medium-Low'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['Medium-Low'] || '—'}</span>
                      </div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('Medium', 'Medium'),
                        heatmapData['Medium-Medium'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['Medium-Medium'] || '—'}</span>
                      </div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('Medium', 'High'),
                        heatmapData['Medium-High'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['Medium-High'] || '—'}</span>
                      </div>

                      {/* Low Impact Row */}
                      <div className="flex items-center justify-end pr-3 text-sm text-slate-600">Low</div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('Low', 'Low'),
                        heatmapData['Low-Low'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['Low-Low'] || '—'}</span>
                      </div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('Low', 'Medium'),
                        heatmapData['Low-Medium'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['Low-Medium'] || '—'}</span>
                      </div>
                      <div className={cn(
                        "w-24 h-24 rounded-lg flex items-center justify-center text-white transition-all",
                        getHeatmapColor('Low', 'High'),
                        heatmapData['Low-High'] > 0 ? 'shadow-md' : 'opacity-40'
                      )}>
                        <span className="text-2xl">{heatmapData['Low-High'] || '—'}</span>
                      </div>
                    </div>

                    {/* Axis Labels */}
                    <div className="mt-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <TrendingUp className="h-4 w-4 text-slate-400" />
                        <span className="text-sm text-slate-600">Likelihood</span>
                      </div>
                    </div>
                    <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-center">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-slate-400" />
                        <span className="text-sm text-slate-600">Impact</span>
                      </div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="space-y-3">
                    <div className="text-sm text-slate-600 mb-3">Risk Rating Scale</div>
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded bg-green-500"></div>
                      <span className="text-sm text-slate-700">Low (1-3)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded bg-amber-400"></div>
                      <span className="text-sm text-slate-700">Medium (4-6)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded bg-red-500"></div>
                      <span className="text-sm text-slate-700">High (7-9)</span>
                    </div>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Grid Layout for Collapsible Cards */}
        <div className="grid grid-cols-1 gap-6">
          {/* Delivery & Timeline Risks */}
          <Collapsible open={deliveryOpen} onOpenChange={setDeliveryOpen}>
            <Card className="border border-slate-200 shadow-sm">
              <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-center justify-between px-[22px] py-[15px]">
                  <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-slate-900" style={{ fontSize: '1rem' }}>Delivery & Timeline Risks</h3>
                  </CollapsibleTrigger>
                  <div className="flex items-center gap-2">
                    {isEditingDelivery ? (
                      <>
                        <button
                          onClick={handleSaveDelivery}
                          className="p-1.5 rounded-md hover:bg-green-50 text-green-600 transition-colors"
                          title="Save changes"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={handleCancelDelivery}
                          className="p-1.5 rounded-md hover:bg-red-50 text-red-600 transition-colors"
                          title="Cancel"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={handleStartEditDelivery}
                        className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 transition-colors"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                    )}
                    <CollapsibleTrigger className="p-1.5">
                      {deliveryOpen ? (
                        <ChevronUp className="h-5 w-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                      )}
                    </CollapsibleTrigger>
                  </div>
                </div>
              </div>

              <CollapsibleContent>
                <div className="p-6">
                  {isEditingDelivery ? (
                    <Textarea
                      value={deliveryDraft}
                      onChange={(e) => setDeliveryDraft(e.target.value)}
                      placeholder="Document delivery and timeline risks..."
                      className="min-h-32 bg-white border-slate-300"
                    />
                  ) : (
                    <>
                      {deliveryTimelineRisks ? (
                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                          {deliveryTimelineRisks}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-500 italic">No delivery or timeline risks documented.</p>
                      )}
                    </>
                  )}
                </div>
              </CollapsibleContent>
            </Card>
          </Collapsible>

          {/* Strategic & Organisational Risks */}
          <Collapsible open={strategicOpen} onOpenChange={setStrategicOpen}>
            <Card className="border border-slate-200 shadow-sm">
              <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                <div className="flex items-center justify-between">
                  <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#6A2DE6] to-purple-700 flex items-center justify-center">
                      <Shield className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-slate-900" style={{ fontSize: '1rem' }}>Strategic & Organisational Risks</h3>
                  </CollapsibleTrigger>
                  <div className="flex items-center gap-2">
                    {isEditingStrategic ? (
                      <>
                        <button
                          onClick={handleSaveStrategic}
                          className="p-1.5 rounded-md hover:bg-green-50 text-green-600 transition-colors"
                          title="Save changes"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={handleCancelStrategic}
                          className="p-1.5 rounded-md hover:bg-red-50 text-red-600 transition-colors"
                          title="Cancel"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={handleStartEditStrategic}
                        className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 transition-colors"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                    )}
                    <CollapsibleTrigger className="p-1.5">
                      {strategicOpen ? (
                        <ChevronUp className="h-5 w-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                      )}
                    </CollapsibleTrigger>
                  </div>
                </div>
              </div>

              <CollapsibleContent>
                <div className="p-6">
                  {isEditingStrategic ? (
                    <Textarea
                      value={strategicDraft}
                      onChange={(e) => setStrategicDraft(e.target.value)}
                      placeholder="Document strategic and organisational risks..."
                      className="min-h-32 bg-white border-slate-300"
                    />
                  ) : (
                    <>
                      {strategicOrganisationalRisks ? (
                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                          {strategicOrganisationalRisks}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-500 italic">No strategic or organisational risks documented.</p>
                      )}
                    </>
                  )}
                </div>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        </div>
      </div>

      {/* Add Risk Side Panel */}
      <Sheet open={isAddRiskPanelOpen} onOpenChange={setIsAddRiskPanelOpen}>
        <SheetContent className="w-[600px] sm:max-w-[600px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#742774] to-purple-700 flex items-center justify-center">
                <AlertTriangle className="h-4 w-4 text-white" />
              </div>
              Add New Risk
            </SheetTitle>
            <SheetDescription>
              Document a new risk with impact assessment and mitigation strategy
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-6 py-6">
            {/* Risk Title */}
            <div className="space-y-2">
              <Label htmlFor="riskTitle" className="text-slate-700">
                Risk Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="riskTitle"
                value={newRisk.riskTitle}
                onChange={(e) => setNewRisk({ ...newRisk, riskTitle: e.target.value })}
                placeholder="e.g., Vendor dependency for critical component"
                className="bg-white border-slate-300"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-slate-700">
                Risk Category
              </Label>
              <Select
                value={newRisk.category}
                onValueChange={(value) => setNewRisk({ ...newRisk, category: value as RiskItem['category'] })}
              >
                <SelectTrigger className="bg-white border-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Delivery">Delivery</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="People">People</SelectItem>
                  <SelectItem value="Financial">Financial</SelectItem>
                  <SelectItem value="Strategic">Strategic</SelectItem>
                  <SelectItem value="Compliance">Compliance</SelectItem>
                  <SelectItem value="Vendor">Vendor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Impact and Likelihood */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="impact" className="text-slate-700">
                  Impact
                </Label>
                <Select
                  value={newRisk.impact}
                  onValueChange={(value) => setNewRisk({ ...newRisk, impact: value as RiskItem['impact'] })}
                >
                  <SelectTrigger className="bg-white border-slate-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="likelihood" className="text-slate-700">
                  Likelihood
                </Label>
                <Select
                  value={newRisk.likelihood}
                  onValueChange={(value) => setNewRisk({ ...newRisk, likelihood: value as RiskItem['likelihood'] })}
                >
                  <SelectTrigger className="bg-white border-slate-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Risk Rating Preview */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Calculated Risk Rating</p>
                  <p className="text-xs text-slate-500">
                    Based on impact × likelihood
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={cn("text-xs border", getImpactColor(newRisk.impact || 'Medium'))}
                  >
                    {newRisk.impact} Impact
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn("text-xs border", getImpactColor(newRisk.likelihood || 'Medium'))}
                  >
                    {newRisk.likelihood} Likelihood
                  </Badge>
                  <div className={cn(
                    "h-12 w-12 rounded-lg flex items-center justify-center text-lg",
                    getRatingColor(currentRating)
                  )}>
                    {currentRating}
                  </div>
                </div>
              </div>
            </div>

            {/* Mitigation Strategy */}
            <div className="space-y-2">
              <Label htmlFor="mitigationStrategy" className="text-slate-700">
                Mitigation Strategy
              </Label>
              <Textarea
                id="mitigationStrategy"
                value={newRisk.mitigationStrategy}
                onChange={(e) => setNewRisk({ ...newRisk, mitigationStrategy: e.target.value })}
                placeholder="Describe the mitigation approach and actions to reduce risk impact or likelihood..."
                className="bg-white border-slate-300 min-h-24"
              />
            </div>

            {/* Owner */}
            <div className="space-y-2">
              <Label htmlFor="owner" className="text-slate-700">
                Risk Owner <span className="text-red-500">*</span>
              </Label>
              <Input
                id="owner"
                value={newRisk.owner}
                onChange={(e) => setNewRisk({ ...newRisk, owner: e.target.value })}
                placeholder="e.g., Project Manager, Technical Lead"
                className="bg-white border-slate-300"
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label htmlFor="status" className="text-slate-700">
                Status
              </Label>
              <Select
                value={newRisk.status}
                onValueChange={(value) => setNewRisk({ ...newRisk, status: value as RiskItem['status'] })}
              >
                <SelectTrigger className="bg-white border-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="Mitigated">Mitigated</SelectItem>
                  <SelectItem value="Accepted">Accepted</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateIdentified" className="text-slate-700">
                  Date Identified
                </Label>
                <Input
                  id="dateIdentified"
                  type="date"
                  value={newRisk.dateIdentified}
                  onChange={(e) => setNewRisk({ ...newRisk, dateIdentified: e.target.value })}
                  className="bg-white border-slate-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetCloseDate" className="text-slate-700">
                  Target Close Date
                </Label>
                <Input
                  id="targetCloseDate"
                  type="date"
                  value={newRisk.targetCloseDate}
                  onChange={(e) => setNewRisk({ ...newRisk, targetCloseDate: e.target.value })}
                  className="bg-white border-slate-300"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-200">
            <Button
              variant="outline"
              onClick={handleCancelAddRisk}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              Cancel
            </Button>
            <Button
              onClick={handleAddRisk}
              disabled={!newRisk.riskTitle || !newRisk.owner}
              className="gap-2 bg-[#742774] hover:bg-[#5a1d5a]"
            >
              <Plus className="h-4 w-4" />
              Add Risk
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Edit Risk Side Panel */}
      <Sheet open={isEditPanelOpen} onOpenChange={setIsEditPanelOpen}>
        <SheetContent className="w-[600px] sm:max-w-[600px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#742774] to-purple-700 flex items-center justify-center">
                <AlertTriangle className="h-4 w-4 text-white" />
              </div>
              Edit Risk
            </SheetTitle>
            <SheetDescription>
              Update the risk details and mitigation strategy
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-6 py-6">
            {/* Risk Title */}
            <div className="space-y-2">
              <Label htmlFor="riskTitle" className="text-slate-700">
                Risk Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="riskTitle"
                value={selectedRisk?.riskTitle || ''}
                onChange={(e) => handleRiskFieldChange('riskTitle', e.target.value)}
                placeholder="e.g., Vendor dependency for critical component"
                className="bg-white border-slate-300"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-slate-700">
                Risk Category
              </Label>
              <Select
                value={selectedRisk?.category || 'Delivery'}
                onValueChange={(value) => handleRiskFieldChange('category', value as RiskItem['category'])}
              >
                <SelectTrigger className="bg-white border-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Delivery">Delivery</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="People">People</SelectItem>
                  <SelectItem value="Financial">Financial</SelectItem>
                  <SelectItem value="Strategic">Strategic</SelectItem>
                  <SelectItem value="Compliance">Compliance</SelectItem>
                  <SelectItem value="Vendor">Vendor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Impact and Likelihood */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="impact" className="text-slate-700">
                  Impact
                </Label>
                <Select
                  value={selectedRisk?.impact || 'Medium'}
                  onValueChange={(value) => handleRiskFieldChange('impact', value as RiskItem['impact'])}
                >
                  <SelectTrigger className="bg-white border-slate-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="likelihood" className="text-slate-700">
                  Likelihood
                </Label>
                <Select
                  value={selectedRisk?.likelihood || 'Medium'}
                  onValueChange={(value) => handleRiskFieldChange('likelihood', value as RiskItem['likelihood'])}
                >
                  <SelectTrigger className="bg-white border-slate-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Risk Rating Preview */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Calculated Risk Rating</p>
                  <p className="text-xs text-slate-500">
                    Based on impact × likelihood
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={cn("text-xs border", getImpactColor(selectedRisk?.impact || 'Medium'))}
                  >
                    {selectedRisk?.impact} Impact
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn("text-xs border", getImpactColor(selectedRisk?.likelihood || 'Medium'))}
                  >
                    {selectedRisk?.likelihood} Likelihood
                  </Badge>
                  <div className={cn(
                    "h-12 w-12 rounded-lg flex items-center justify-center text-lg",
                    getRatingColor(selectedRisk?.rating || 0)
                  )}>
                    {selectedRisk?.rating || 0}
                  </div>
                </div>
              </div>
            </div>

            {/* Mitigation Strategy */}
            <div className="space-y-2">
              <Label htmlFor="mitigationStrategy" className="text-slate-700">
                Mitigation Strategy
              </Label>
              <Textarea
                id="mitigationStrategy"
                value={selectedRisk?.mitigationStrategy || ''}
                onChange={(e) => handleRiskFieldChange('mitigationStrategy', e.target.value)}
                placeholder="Describe the mitigation approach and actions to reduce risk impact or likelihood..."
                className="bg-white border-slate-300 min-h-24"
              />
            </div>

            {/* Owner */}
            <div className="space-y-2">
              <Label htmlFor="owner" className="text-slate-700">
                Risk Owner <span className="text-red-500">*</span>
              </Label>
              <Input
                id="owner"
                value={selectedRisk?.owner || ''}
                onChange={(e) => handleRiskFieldChange('owner', e.target.value)}
                placeholder="e.g., Project Manager, Technical Lead"
                className="bg-white border-slate-300"
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label htmlFor="status" className="text-slate-700">
                Status
              </Label>
              <Select
                value={selectedRisk?.status || 'Open'}
                onValueChange={(value) => handleRiskFieldChange('status', value as RiskItem['status'])}
              >
                <SelectTrigger className="bg-white border-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="Mitigated">Mitigated</SelectItem>
                  <SelectItem value="Accepted">Accepted</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateIdentified" className="text-slate-700">
                  Date Identified
                </Label>
                <Input
                  id="dateIdentified"
                  type="date"
                  value={selectedRisk?.dateIdentified || ''}
                  onChange={(e) => handleRiskFieldChange('dateIdentified', e.target.value)}
                  className="bg-white border-slate-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetCloseDate" className="text-slate-700">
                  Target Close Date
                </Label>
                <Input
                  id="targetCloseDate"
                  type="date"
                  value={selectedRisk?.targetCloseDate || ''}
                  onChange={(e) => handleRiskFieldChange('targetCloseDate', e.target.value)}
                  className="bg-white border-slate-300"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-200">
            <Button
              variant="outline"
              onClick={handleCancelEditRisk}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              Cancel
            </Button>
            <Button
              onClick={handleDeleteRisk}
              className="gap-2 bg-red-500 hover:bg-red-600"
            >
              <X className="h-4 w-4" />
              Delete
            </Button>
            <Button
              onClick={handleUpdateRisk}
              disabled={!selectedRisk?.riskTitle || !selectedRisk?.owner}
              className="gap-2 bg-[#742774] hover:bg-[#5a1d5a]"
            >
              <Check className="h-4 w-4" />
              Update Risk
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}