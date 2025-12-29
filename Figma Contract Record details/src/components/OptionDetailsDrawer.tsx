import { useState, useEffect } from 'react';
import { OptionItem } from '../types/business-case';
import { X, Save, AlertTriangle, CheckCircle2, XCircle, Link as LinkIcon, ListChecks, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { cn } from './ui/utils';

interface OptionDetailsDrawerProps {
  option: OptionItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedOption: OptionItem) => void;
}

export function OptionDetailsDrawer({ option, isOpen, onClose, onSave }: OptionDetailsDrawerProps) {
  const [formData, setFormData] = useState<OptionItem | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (option) {
      setFormData(option);
      setHasChanges(false);
    }
  }, [option]);

  const handleChange = (field: keyof OptionItem, value: any) => {
    if (!formData) return;
    setFormData({ ...formData, [field]: value });
    setHasChanges(true);
  };

  const handleSave = () => {
    if (formData) {
      onSave(formData);
      setHasChanges(false);
      onClose();
    }
  };

  const handleCancel = () => {
    setHasChanges(false);
    onClose();
  };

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

  const getConfidenceBadgeColor = (confidence: string) => {
    switch (confidence) {
      case 'High': return 'bg-green-100 text-green-800 border-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  if (!isOpen || !formData) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-40 transition-opacity"
        onClick={handleCancel}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[600px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200" style={{ backgroundColor: '#742774' }}>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#5C1F5C' }}>
              <Lightbulb className="h-4 w-4 text-white" />
            </div>
            <div>
              <h2 className="text-white font-medium">{formData.name}</h2>
              <p className="text-purple-200 text-xs">{formData.optionId}</p>
            </div>
          </div>
          <button
            onClick={handleCancel}
            className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors"
          >
            <X className="h-4 w-4 text-white" />
          </button>
        </div>

        {/* Summary Cards */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-lg p-3 border border-slate-200">
              <div className="text-xs text-slate-600 mb-1">Total Investment</div>
              <div className="text-slate-900 font-medium">{formatCurrency(formData.totalInvestment)}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-slate-200">
              <div className="text-xs text-slate-600 mb-1">NPV</div>
              <div className={cn(
                "font-medium",
                formData.npv > 0 ? "text-green-700" : "text-red-700"
              )}>
                {formatCurrency(formData.npv)}
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-slate-200">
              <div className="text-xs text-slate-600 mb-1">ROI</div>
              <div className="text-slate-900 font-medium">{formData.roiPercent.toFixed(1)}%</div>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600">Risk:</span>
              <Badge className={cn('text-xs border', getRiskBadgeColor(formData.risk))}>
                {formData.risk}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600">Confidence:</span>
              <Badge className={cn('text-xs border', getConfidenceBadgeColor(formData.confidence))}>
                {formData.confidence}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600">Time to Value:</span>
              <span className="text-xs text-slate-900 font-medium">{formData.timeToValueMonths} months</span>
            </div>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-6">
            {/* Assumptions */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" style={{ color: '#742774' }} />
                <Label className="text-slate-900">Assumptions</Label>
              </div>
              <Textarea
                value={formData.assumptions || ''}
                onChange={(e) => handleChange('assumptions', e.target.value)}
                className="min-h-24 bg-slate-50 border-slate-300 resize-none"
                placeholder="List key assumptions underlying this option..."
              />
            </div>

            {/* Pros */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <Label className="text-slate-900">Pros</Label>
              </div>
              <Textarea
                value={formData.pros || ''}
                onChange={(e) => handleChange('pros', e.target.value)}
                className="min-h-24 bg-slate-50 border-slate-300 resize-none"
                placeholder="List the advantages and benefits of this option..."
              />
            </div>

            {/* Cons */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <XCircle className="h-4 w-4 text-red-600" />
                <Label className="text-slate-900">Cons</Label>
              </div>
              <Textarea
                value={formData.cons || ''}
                onChange={(e) => handleChange('cons', e.target.value)}
                className="min-h-24 bg-slate-50 border-slate-300 resize-none"
                placeholder="List the disadvantages and challenges of this option..."
              />
            </div>

            {/* Dependencies */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <ListChecks className="h-4 w-4" style={{ color: '#742774' }} />
                <Label className="text-slate-900">Dependencies</Label>
              </div>
              <Textarea
                value={formData.dependencies || ''}
                onChange={(e) => handleChange('dependencies', e.target.value)}
                className="min-h-24 bg-slate-50 border-slate-300 resize-none"
                placeholder="List dependencies, prerequisites, or requirements..."
              />
            </div>

            {/* Key Risks & Mitigations */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
                <Label className="text-slate-900">Key Risks & Mitigations</Label>
              </div>
              <Textarea
                value={formData.keyRisks || ''}
                onChange={(e) => handleChange('keyRisks', e.target.value)}
                className="min-h-32 bg-slate-50 border-slate-300 resize-none"
                placeholder="Describe key risks and their mitigation strategies..."
              />
            </div>

            {/* Links */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <LinkIcon className="h-4 w-4" style={{ color: '#742774' }} />
                <Label className="text-slate-900">Links</Label>
              </div>
              <Textarea
                value={formData.links || ''}
                onChange={(e) => handleChange('links', e.target.value)}
                className="min-h-20 bg-slate-50 border-slate-300 resize-none"
                placeholder="Add related links, documents, or references (one per line)..."
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-600">
              {hasChanges && (
                <span className="flex items-center gap-1.5 text-amber-700">
                  <AlertTriangle className="h-3 w-3" />
                  Unsaved changes
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
                className="h-8"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={!hasChanges}
                className="h-8"
                style={{ 
                  backgroundColor: hasChanges ? '#742774' : undefined,
                  opacity: hasChanges ? 1 : 0.5
                }}
              >
                <Save className="h-3.5 w-3.5 mr-1.5" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
