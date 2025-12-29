import { useState } from 'react';
import { OptionItem } from '../types/business-case';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Star, Trash2, Edit3, Save, X, Calendar, AlertTriangle, CheckCircle2, Sliders, FileText, Clock } from 'lucide-react';
import { cn } from './ui/utils';

interface OptionsCardViewProps {
  options: OptionItem[];
  onChange: (options: OptionItem[]) => void;
}

const RISK_LEVELS = ['Low', 'Medium', 'High', 'Critical'] as const;
const CONFIDENCE_LEVELS = ['Low', 'Medium', 'High'] as const;

export function OptionsCardView({ options, onChange }: OptionsCardViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<OptionItem | null>(null);

  const handleAddOption = () => {
    const newOption: OptionItem = {
      id: `opt-${Date.now()}`,
      optionId: `OPT-${String(options.length + 1).padStart(3, '0')}`,
      name: 'New Option',
      scopeSummary: '',
      timeToValueMonths: 0,
      capex: 0,
      opexAnnual: 0,
      totalInvestment: 0,
      benefitsPlanned: 0,
      npv: 0,
      roiPercent: 0,
      paybackMonths: 0,
      risk: 'Medium',
      confidence: 'Medium',
      isPreferred: false,
      assumptions: '',
      pros: '',
      cons: '',
      dependencies: '',
      keyRisks: '',
      aiSummary: '',
    };
    onChange([...options, newOption]);
    setEditingId(newOption.id);
    setEditData(newOption);
  };

  const handleEdit = (option: OptionItem) => {
    setEditingId(option.id);
    setEditData({ ...option });
  };

  const handleSave = () => {
    if (!editData) return;
    
    const updatedOptions = options.map(opt =>
      opt.id === editData.id ? editData : opt
    );
    onChange(updatedOptions);
    setEditingId(null);
    setEditData(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData(null);
  };

  const handleDelete = (id: string) => {
    onChange(options.filter(opt => opt.id !== id));
  };

  const handleTogglePreferred = (id: string) => {
    const updatedOptions = options.map(opt => ({
      ...opt,
      isPreferred: opt.id === id ? !opt.isPreferred : opt.isPreferred
    }));
    onChange(updatedOptions);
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

  const OptionCard = ({ option, isEditing }: { option: OptionItem; isEditing: boolean }) => {
    const data = isEditing ? editData! : option;
    const optionNumber = option.optionId.match(/\d+/)?.[0] || '00';

    if (!isEditing) {
      // Compact row view
      return (
        <div 
          className="grid grid-cols-12 gap-3 px-4 py-3 hover:bg-slate-50 transition-colors items-center"
          style={{ borderLeft: option.isPreferred ? '3px solid #742774' : '3px solid transparent' }}
        >
          {/* Number */}
          <div className="col-span-1 flex items-center justify-center">
            <div className="flex items-center justify-center h-7 w-7 rounded text-xs font-semibold bg-slate-100 text-slate-700">
              {optionNumber}
            </div>
          </div>

          {/* Option Name */}
          <div className="col-span-3">
            <p className="text-sm font-medium text-slate-900 truncate">{option.name}</p>
            <p className="text-xs text-slate-500 font-mono">{option.optionId}</p>
          </div>

          {/* Time to Value */}
          <div className="col-span-1 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-sm text-slate-700">{option.timeToValueMonths}m</span>
          </div>

          {/* Risk */}
          <div className="col-span-1">
            <Badge variant="outline" className={cn('text-xs px-2 py-0.5 h-5 border-0', getRiskBadgeColor(option.risk))}>
              {option.risk}
            </Badge>
          </div>

          {/* Confidence */}
          <div className="col-span-1">
            <Badge variant="outline" className={cn('text-xs px-2 py-0.5 h-5 border-0', getConfidenceBadgeColor(option.confidence))}>
              {option.confidence}
            </Badge>
          </div>

          {/* Scope Summary */}
          <div className="col-span-4">
            <p className="text-xs text-slate-600 line-clamp-2">
              {option.scopeSummary || 'No scope summary available'}
            </p>
          </div>

          {/* Actions */}
          <div className="col-span-1 flex items-center justify-end gap-1">
            <button
              onClick={() => handleTogglePreferred(option.id)}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors"
              title={option.isPreferred ? "Remove as preferred" : "Mark as preferred"}
            >
              <Star
                className={cn(
                  'h-3.5 w-3.5',
                  option.isPreferred ? 'fill-[#742774] text-[#742774]' : 'text-slate-300 hover:text-slate-400'
                )}
              />
            </button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(option)}
              className="h-7 w-7 p-0"
            >
              <Edit3 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDelete(option.id)}
              className="h-7 w-7 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      );
    }

    // Expanded edit form
    return (
      <div className="bg-white">
        {/* Edit Header */}
        <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-[#742774] items-center">
          <div className="col-span-8 flex items-center gap-2">
            <Edit3 className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">Editing Option</span>
          </div>
          <div className="col-span-4 flex items-center justify-end gap-2">
            <Button
              size="sm"
              onClick={handleSave}
              className="h-8 px-4 text-xs bg-white text-[#742774] hover:bg-slate-100"
            >
              <Save className="h-3 w-3 mr-1.5" />
              Save Changes
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              className="h-8 px-3 text-xs text-white hover:bg-[#8a3d8a]"
            >
              <X className="h-3 w-3 mr-1.5" />
              Cancel
            </Button>
          </div>
        </div>

        {/* Edit Form - Compact Layout */}
        <div className="px-4 py-4 bg-white">
          {/* Row 1: Name & Time to Value */}
          <div className="grid grid-cols-12 gap-3 mb-3">
            <div className="col-span-6">
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Option Name</Label>
              <Input
                value={data.name}
                onChange={(e) => setEditData({ ...data, name: e.target.value })}
                className="h-8 text-sm border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
                placeholder="Option name..."
              />
            </div>
            <div className="col-span-2">
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Time to Value</Label>
              <div className="relative">
                <Input
                  type="number"
                  value={data.timeToValueMonths}
                  onChange={(e) => setEditData({ ...data, timeToValueMonths: parseFloat(e.target.value) || 0 })}
                  className="h-8 text-sm pr-8 border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">mo</span>
              </div>
            </div>
            <div className="col-span-2">
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Risk Level</Label>
              <Select
                value={data.risk}
                onValueChange={(value) => setEditData({ ...data, risk: value as any })}
              >
                <SelectTrigger className="h-8 text-sm border-slate-300 focus:border-[#742774] focus:ring-[#742774]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RISK_LEVELS.map(level => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Confidence</Label>
              <Select
                value={data.confidence}
                onValueChange={(value) => setEditData({ ...data, confidence: value as any })}
              >
                <SelectTrigger className="h-8 text-sm border-slate-300 focus:border-[#742774] focus:ring-[#742774]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CONFIDENCE_LEVELS.map(level => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 2: Scope Summary */}
          <div className="mb-3">
            <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Scope Summary</Label>
            <Textarea
              value={data.scopeSummary}
              onChange={(e) => setEditData({ ...data, scopeSummary: e.target.value })}
              placeholder="Describe the scope..."
              className="text-sm resize-none h-16 border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
            />
          </div>

          {/* Row 3: Pros & Cons */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Pros</Label>
              <Textarea
                value={data.pros || ''}
                onChange={(e) => setEditData({ ...data, pros: e.target.value })}
                placeholder="Benefits and advantages..."
                className="text-sm resize-none h-16 border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
              />
            </div>
            <div>
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Cons</Label>
              <Textarea
                value={data.cons || ''}
                onChange={(e) => setEditData({ ...data, cons: e.target.value })}
                placeholder="Drawbacks and disadvantages..."
                className="text-sm resize-none h-16 border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
              />
            </div>
          </div>

          {/* Row 4: Assumptions */}
          <div className="mb-3">
            <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Key Assumptions</Label>
            <Textarea
              value={data.assumptions || ''}
              onChange={(e) => setEditData({ ...data, assumptions: e.target.value })}
              placeholder="List key assumptions..."
              className="text-sm resize-none h-14 border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
            />
          </div>

          {/* Row 5: Dependencies & Key Risks */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Dependencies</Label>
              <Textarea
                value={data.dependencies || ''}
                onChange={(e) => setEditData({ ...data, dependencies: e.target.value })}
                placeholder="List dependencies..."
                className="text-sm resize-none h-14 border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
              />
            </div>
            <div>
              <Label className="text-xs font-medium text-slate-900 mb-1.5 block">Key Risks</Label>
              <Textarea
                value={data.keyRisks || ''}
                onChange={(e) => setEditData({ ...data, keyRisks: e.target.value })}
                placeholder="List key risks..."
                className="text-sm resize-none h-14 border-slate-300 focus:border-[#742774] focus:ring-[#742774]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full overflow-auto bg-slate-50">
      {/* Header Section */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
              <Sliders className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-slate-900">Options Analysis</h2>
              <p className="text-xs text-slate-500">Create or update solution options now!</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-xs border-purple-200 bg-purple-50 text-purple-700">
              {options.length} option{options.length !== 1 ? 's' : ''}
            </Badge>
            <Button
              onClick={handleAddOption}
              className="h-9"
              style={{ backgroundColor: '#742774' }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Option
            </Button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="p-6">
        {options.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="h-16 w-16 rounded-xl bg-purple-100 flex items-center justify-center mb-4 mx-auto">
                <Sliders className="h-8 w-8 text-[#742774]" />
              </div>
              <h3 className="text-slate-900 mb-2">No Options Yet</h3>
              <p className="text-sm text-slate-600 mb-4">Create your first implementation option</p>
              <Button
                onClick={handleAddOption}
                style={{ backgroundColor: '#742774' }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Create First Option
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 font-medium">
              <div className="col-span-1 text-center">
                <span>#</span>
              </div>
              <div className="col-span-3">Option Name</div>
              <div className="col-span-1">Time to Value</div>
              <div className="col-span-1">Risk</div>
              <div className="col-span-1">Confidence</div>
              <div className="col-span-4">Scope Summary</div>
              <div className="col-span-1 text-right">Actions</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-slate-200">
              {options.map((option) => (
                <OptionCard
                  key={option.id}
                  option={option}
                  isEditing={editingId === option.id}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}