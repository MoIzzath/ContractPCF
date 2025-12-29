import { BusinessCase, STATUSES, CONFIDENCE_LEVELS } from '../types/business-case';
import { X, FileText, DollarSign, Calendar, Users, Target, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useState, useEffect } from 'react';
import { cn } from './ui/utils';

interface RequirementSidePanelProps {
  requirement: BusinessCase | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (requirement: BusinessCase) => void;
}

export function RequirementSidePanel({
  requirement,
  isOpen,
  onClose,
  onUpdate
}: RequirementSidePanelProps) {
  const [editedReq, setEditedReq] = useState<BusinessCase | null>(requirement);
  const [newTag, setNewTag] = useState('');

  // Update editedReq when requirement changes
  useEffect(() => {
    if (requirement) {
      setEditedReq(requirement);
    }
  }, [requirement]);

  if (!isOpen || !requirement || !editedReq) return null;

  const handleSave = () => {
    onUpdate(editedReq);
  };

  const handleUpdate = (updates: Partial<BusinessCase>) => {
    const updated = { ...editedReq, ...updates };
    setEditedReq(updated);
    onUpdate(updated);
  };

  const addTag = () => {
    if (newTag.trim() && !editedReq.tags?.includes(newTag.trim())) {
      const updatedTags = [...(editedReq.tags || []), newTag.trim()];
      handleUpdate({ tags: updatedTags });
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    const updatedTags = editedReq.tags?.filter(tag => tag !== tagToRemove) || [];
    handleUpdate({ tags: updatedTags });
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'Draft': 'bg-slate-100 text-slate-700',
      'In Review': 'bg-blue-100 text-blue-700',
      'Approved': 'bg-green-100 text-green-700',
      'Rejected': 'bg-red-100 text-red-700',
      'Closed': 'bg-purple-100 text-purple-700',
    };
    return colors[status as keyof typeof colors] || 'bg-slate-100 text-slate-700';
  };

  const getConfidenceColor = (confidence: string) => {
    const colors = {
      'Low': 'bg-red-100 text-red-700',
      'Medium': 'bg-yellow-100 text-yellow-700',
      'High': 'bg-green-100 text-green-700',
    };
    return colors[confidence as keyof typeof colors] || 'bg-slate-100 text-slate-700';
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={cn(
      "fixed right-0 top-0 h-screen w-[480px] bg-white border-l shadow-xl z-50 transition-transform duration-300",
      isOpen ? "translate-x-0" : "translate-x-full"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b bg-slate-50">
        <h2 className="text-sm">Business Case Details</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="h-[calc(100vh-65px)] overflow-y-auto">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full justify-start px-6 pt-4 bg-transparent border-b rounded-none h-auto pb-0">
            <TabsTrigger value="overview" className="gap-2 data-[state=active]:border-b-2 data-[state=active]:border-b-[#742774] rounded-none">
              <FileText className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="financials" className="gap-2 data-[state=active]:border-b-2 data-[state=active]:border-b-[#742774] rounded-none">
              <DollarSign className="h-4 w-4" />
              Financials
            </TabsTrigger>
            <TabsTrigger value="context" className="gap-2 data-[state=active]:border-b-2 data-[state=active]:border-b-[#742774] rounded-none">
              <Target className="h-4 w-4" />
              Context
            </TabsTrigger>
          </TabsList>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="px-6 py-4 space-y-6 mt-0">
            {/* ID */}
            <div className="space-y-1">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">BC-ID</Label>
              <div className="font-mono text-sm text-slate-900">{editedReq.id}</div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Title</Label>
              <Textarea
                value={editedReq.title}
                onChange={(e) => setEditedReq({ ...editedReq, title: e.target.value })}
                onBlur={handleSave}
                rows={2}
                className="resize-none border-slate-200"
              />
            </div>

            {/* Status & Confidence Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs text-slate-500 uppercase tracking-wide">Status</Label>
                <Select
                  value={editedReq.status}
                  onValueChange={(value: any) => handleUpdate({ status: value })}
                >
                  <SelectTrigger className="border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((status) => (
                      <SelectItem key={status} value={status}>
                        <div className="flex items-center gap-2">
                          <div className={cn('px-2 py-1 rounded text-xs', getStatusColor(status))}>
                            {status}
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-slate-500 uppercase tracking-wide">Confidence</Label>
                <Select
                  value={editedReq.confidenceLevel}
                  onValueChange={(value: any) => handleUpdate({ confidenceLevel: value })}
                >
                  <SelectTrigger className="border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CONFIDENCE_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        <div className="flex items-center gap-2">
                          <div className={cn('px-2 py-1 rounded text-xs', getConfidenceColor(level))}>
                            {level}
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Timeline */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs text-slate-500 uppercase tracking-wide flex items-center gap-2">
                  <Calendar className="h-3 w-3" />
                  Start Date
                </Label>
                <Input
                  type="date"
                  value={editedReq.plannedStartDate}
                  onChange={(e) => setEditedReq({ ...editedReq, plannedStartDate: e.target.value })}
                  onBlur={handleSave}
                  className="border-slate-200"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-slate-500 uppercase tracking-wide flex items-center gap-2">
                  <Calendar className="h-3 w-3" />
                  End Date
                </Label>
                <Input
                  type="date"
                  value={editedReq.plannedEndDate}
                  onChange={(e) => setEditedReq({ ...editedReq, plannedEndDate: e.target.value })}
                  onBlur={handleSave}
                  className="border-slate-200"
                />
              </div>
            </div>

            {/* Estimated Effort */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Estimated Effort (Days)</Label>
              <Input
                type="number"
                value={editedReq.estimatedEffort}
                onChange={(e) => setEditedReq({ ...editedReq, estimatedEffort: parseInt(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>

            <Separator />

            {/* Sponsor & Lead (legacy fields) */}
            {editedReq.sponsor && (
              <div className="space-y-2">
                <Label className="text-xs text-slate-500 uppercase tracking-wide">Sponsor</Label>
                <div className="flex items-center gap-2 p-2 border rounded-lg border-slate-200">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs bg-purple-100 text-purple-700" style={{ backgroundColor: '#e9d5f5', color: '#742774' }}>
                      {getInitials(editedReq.sponsor || 'SP')}
                    </AvatarFallback>
                  </Avatar>
                  <Input
                    value={editedReq.sponsor}
                    onChange={(e) => setEditedReq({ ...editedReq, sponsor: e.target.value })}
                    onBlur={handleSave}
                    placeholder="Enter sponsor name..."
                    className="border-0 p-0 h-auto focus-visible:ring-0 text-sm"
                  />
                </div>
              </div>
            )}

            {editedReq.lead && (
              <div className="space-y-2">
                <Label className="text-xs text-slate-500 uppercase tracking-wide">Lead</Label>
                <div className="flex items-center gap-2 p-2 border rounded-lg border-slate-200">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs bg-blue-100 text-blue-700">
                      {getInitials(editedReq.lead || 'LD')}
                    </AvatarFallback>
                  </Avatar>
                  <Input
                    value={editedReq.lead}
                    onChange={(e) => setEditedReq({ ...editedReq, lead: e.target.value })}
                    onBlur={handleSave}
                    placeholder="Enter lead name..."
                    className="border-0 p-0 h-auto focus-visible:ring-0 text-sm"
                  />
                </div>
              </div>
            )}

            {/* Tags */}
            {editedReq.tags && editedReq.tags.length > 0 && (
              <div className="space-y-2">
                <Label className="text-xs text-slate-500 uppercase tracking-wide">Tags</Label>
                <div className="flex gap-2 flex-wrap">
                  {editedReq.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    placeholder="Add new tag..."
                    className="border-slate-200"
                  />
                  <Button onClick={addTag} size="sm" style={{ backgroundColor: '#742774' }}>
                    Add
                  </Button>
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Notes</Label>
              <Textarea
                value={editedReq.notes}
                onChange={(e) => setEditedReq({ ...editedReq, notes: e.target.value })}
                onBlur={handleSave}
                rows={4}
                placeholder="Add any additional notes..."
                className="resize-none border-slate-200"
              />
            </div>
          </TabsContent>

          {/* FINANCIALS TAB */}
          <TabsContent value="financials" className="px-6 py-4 space-y-6 mt-0">
            {/* Investment Summary */}
            <div className="bg-slate-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-slate-600" />
                <h3 className="text-sm text-slate-700">Investment Summary</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-500">Capital</div>
                  <div className="text-lg text-slate-900">{formatCurrency(editedReq.capexTotal)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Operating (Annual)</div>
                  <div className="text-lg text-slate-900">{formatCurrency(editedReq.opexTotal)}</div>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <div className="text-xs text-slate-500">Total Investment</div>
                <div className="text-xl text-red-700">{formatCurrency(editedReq.capexTotal + editedReq.opexTotal)}</div>
              </div>
            </div>

            {/* Capital */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Capital Total (AUD)</Label>
              <Input
                type="number"
                value={editedReq.capexTotal}
                onChange={(e) => setEditedReq({ ...editedReq, capexTotal: parseFloat(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>

            {/* Operating */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Operating Total (AUD)</Label>
              <Input
                type="number"
                value={editedReq.opexTotal}
                onChange={(e) => setEditedReq({ ...editedReq, opexTotal: parseFloat(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>

            <Separator />

            {/* Benefits */}
            <div className="bg-green-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <h3 className="text-sm text-green-700">Benefits</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-green-600">Planned</div>
                  <div className="text-lg text-green-900">{formatCurrency(editedReq.benefitPlannedTotal)}</div>
                </div>
                <div>
                  <div className="text-xs text-green-600">Actual</div>
                  <div className="text-lg text-green-900">{formatCurrency(editedReq.benefitActualTotal)}</div>
                </div>
              </div>
            </div>

            {/* Benefit Planned */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Benefit Planned (AUD)</Label>
              <Input
                type="number"
                value={editedReq.benefitPlannedTotal}
                onChange={(e) => setEditedReq({ ...editedReq, benefitPlannedTotal: parseFloat(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>

            {/* Benefit Actual */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Benefit Actual (AUD)</Label>
              <Input
                type="number"
                value={editedReq.benefitActualTotal}
                onChange={(e) => setEditedReq({ ...editedReq, benefitActualTotal: parseFloat(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>

            <Separator />

            {/* ROI Metrics */}
            <div className="bg-purple-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" style={{ color: '#742774' }} />
                <h3 className="text-sm" style={{ color: '#742774' }}>ROI Metrics</h3>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="text-xs text-slate-500">NPV</div>
                  <div className="text-base" style={{ color: '#742774' }}>{formatCurrency(editedReq.npv)}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">ROI</div>
                  <div className="text-base" style={{ color: '#742774' }}>{editedReq.roiPercent.toFixed(1)}%</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Payback</div>
                  <div className="text-base" style={{ color: '#742774' }}>{editedReq.paybackMonths}m</div>
                </div>
              </div>
            </div>

            {/* NPV */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Net Present Value (AUD)</Label>
              <Input
                type="number"
                value={editedReq.npv}
                onChange={(e) => setEditedReq({ ...editedReq, npv: parseFloat(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>

            {/* ROI % */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">ROI %</Label>
              <Input
                type="number"
                step="0.1"
                value={editedReq.roiPercent}
                onChange={(e) => setEditedReq({ ...editedReq, roiPercent: parseFloat(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>

            {/* Payback Months */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Payback Period (Months)</Label>
              <Input
                type="number"
                value={editedReq.paybackMonths}
                onChange={(e) => setEditedReq({ ...editedReq, paybackMonths: parseInt(e.target.value) || 0 })}
                onBlur={handleSave}
                className="border-slate-200"
              />
            </div>
          </TabsContent>

          {/* CONTEXT TAB */}
          <TabsContent value="context" className="px-6 py-4 space-y-6 mt-0">
            {/* Background */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Background</Label>
              <Textarea
                value={editedReq.background}
                onChange={(e) => setEditedReq({ ...editedReq, background: e.target.value })}
                onBlur={handleSave}
                rows={4}
                placeholder="Describe the current state and context..."
                className="resize-none border-slate-200"
              />
            </div>

            {/* Purpose */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Purpose</Label>
              <Textarea
                value={editedReq.purpose}
                onChange={(e) => setEditedReq({ ...editedReq, purpose: e.target.value })}
                onBlur={handleSave}
                rows={4}
                placeholder="Define the strategic intent..."
                className="resize-none border-slate-200"
              />
            </div>

            {/* Key Challenges */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Key Challenges</Label>
              <Textarea
                value={editedReq.keyChallenges}
                onChange={(e) => setEditedReq({ ...editedReq, keyChallenges: e.target.value })}
                onBlur={handleSave}
                rows={4}
                placeholder="Capture critical issues or pain points..."
                className="resize-none border-slate-200"
              />
            </div>

            {/* Recommended Option Summary */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Recommended Option Summary</Label>
              <Textarea
                value={editedReq.recommendedOptionSummary}
                onChange={(e) => setEditedReq({ ...editedReq, recommendedOptionSummary: e.target.value })}
                onBlur={handleSave}
                rows={4}
                placeholder="Summarize the preferred option and rationale..."
                className="resize-none border-slate-200"
              />
            </div>

            {/* Expected Outcomes */}
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 uppercase tracking-wide">Expected Outcomes</Label>
              <Textarea
                value={editedReq.expectedOutcomes}
                onChange={(e) => setEditedReq({ ...editedReq, expectedOutcomes: e.target.value })}
                onBlur={handleSave}
                rows={4}
                placeholder="Define measurable success indicators..."
                className="resize-none border-slate-200"
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
