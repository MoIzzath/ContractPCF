import { useState } from 'react';
import { StakeholderAnalysis, BusinessCaseStakeholder, ProjectStakeholder, POWER_LEVELS, INTEREST_LEVELS, STAKEHOLDER_POSITIONS } from '../../types/business-case';
import { Plus, Edit2, Trash2, Lock, Mail, TrendingUp, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Checkbox } from '../ui/checkbox';

interface StakeholderAnalysisSectionProps {
  analysis: StakeholderAnalysis[];
  businessCaseStakeholders: BusinessCaseStakeholder[];
  projectStakeholders: ProjectStakeholder[];
  onUpdate: (analysis: StakeholderAnalysis[]) => void;
}

export function StakeholderAnalysisSection({
  analysis,
  businessCaseStakeholders,
  projectStakeholders,
  onUpdate,
}: StakeholderAnalysisSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAnalysis, setEditingAnalysis] = useState<StakeholderAnalysis | null>(null);
  const [formData, setFormData] = useState<Partial<StakeholderAnalysis>>({});
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Combine all stakeholders for selection
  const allStakeholders = [
    ...businessCaseStakeholders.map(s => ({ id: s.userId, name: s.name, source: 'BC' })),
    ...projectStakeholders.map(s => ({ id: s.userId, name: s.name, source: 'Project' })),
  ];

  const handleAdd = () => {
    setFormData({
      stakeholderId: '',
      stakeholderName: '',
      powerLevel: 'Low',
      interestLevel: 'Low',
      position: 'Neutral',
      engagementStrategy: '',
      communicationPlan: '',
      notes: '',
      isPrivate: true,
      createdBy: 'Current User',
      lastUpdated: new Date().toISOString(),
    });
    setEditingAnalysis(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (item: StakeholderAnalysis) => {
    setFormData(item);
    setEditingAnalysis(item);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this analysis?')) {
      onUpdate(analysis.filter(a => a.id !== id));
    }
  };

  const handleSave = () => {
    if (!formData.stakeholderId || !formData.stakeholderName) {
      alert('Please select a stakeholder');
      return;
    }

    const item: StakeholderAnalysis = {
      id: editingAnalysis?.id || `analysis-${Date.now()}`,
      stakeholderId: formData.stakeholderId!,
      stakeholderName: formData.stakeholderName!,
      powerLevel: (formData.powerLevel as typeof POWER_LEVELS[number]) || 'Low',
      interestLevel: (formData.interestLevel as typeof INTEREST_LEVELS[number]) || 'Low',
      position: (formData.position as typeof STAKEHOLDER_POSITIONS[number]) || 'Neutral',
      engagementStrategy: formData.engagementStrategy || '',
      communicationPlan: formData.communicationPlan || '',
      notes: formData.notes || '',
      isPrivate: formData.isPrivate !== undefined ? formData.isPrivate : true,
      createdBy: formData.createdBy || 'Current User',
      lastUpdated: new Date().toISOString(),
    };

    if (editingAnalysis) {
      onUpdate(analysis.map(a => a.id === item.id ? item : a));
    } else {
      onUpdate([...analysis, item]);
    }

    setIsDialogOpen(false);
    setFormData({});
  };

  const getPositionColor = (position: string) => {
    switch (position) {
      case 'Champion': return 'bg-green-50 text-green-700 border-green-200';
      case 'Supporter': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Neutral': return 'bg-slate-50 text-slate-700 border-slate-200';
      case 'Skeptic': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Blocker': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  // Group stakeholders by quadrant for grid view
  const quadrants = {
    highPowerHighInterest: analysis.filter(a => a.powerLevel === 'High' && a.interestLevel === 'High'),
    highPowerLowInterest: analysis.filter(a => a.powerLevel === 'High' && a.interestLevel === 'Low'),
    lowPowerHighInterest: analysis.filter(a => a.powerLevel === 'Low' && a.interestLevel === 'High'),
    lowPowerLowInterest: analysis.filter(a => a.powerLevel === 'Low' && a.interestLevel === 'Low'),
  };

  const QuadrantCard = ({ title, description, stakeholders, color }: { title: string; description: string; stakeholders: StakeholderAnalysis[]; color: string }) => (
    <div className="border-2 rounded-lg p-4 h-full min-h-[300px]" style={{ borderColor: color }}>
      <div className="mb-3">
        <h4 className="text-slate-900">{title}</h4>
        <p className="text-xs text-slate-600 mt-1">{description}</p>
        <div className="mt-2">
          <Badge variant="outline" className="text-xs">
            {stakeholders.length} {stakeholders.length === 1 ? 'stakeholder' : 'stakeholders'}
          </Badge>
        </div>
      </div>
      <div className="space-y-2">
        {stakeholders.map(s => (
          <div
            key={s.id}
            onClick={() => handleEdit(s)}
            className="group p-3 bg-white border rounded-md hover:border-[#742774] hover:shadow-sm cursor-pointer transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-sm text-slate-900 mb-1">{s.stakeholderName}</div>
                <Badge variant="outline" className={`${getPositionColor(s.position)} text-xs`}>
                  {s.position}
                </Badge>
              </div>
              {s.isPrivate && (
                <Lock className="h-3.5 w-3.5 text-amber-600 flex-shrink-0" />
              )}
            </div>
            {s.engagementStrategy && (
              <p className="text-xs text-slate-600 mt-2 line-clamp-2">{s.engagementStrategy}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-none border-b bg-slate-50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-slate-900">Stakeholder Analysis</h3>
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                <Lock className="h-3 w-3 mr-1" />
                Private View
              </Badge>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Power/Influence mapping for strategic stakeholder management
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white border rounded-md p-1">
              <Button
                onClick={() => setViewMode('grid')}
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                className="h-7 px-3 text-xs"
                style={viewMode === 'grid' ? { backgroundColor: '#742774', color: 'white' } : {}}
              >
                Grid View
              </Button>
              <Button
                onClick={() => setViewMode('table')}
                variant={viewMode === 'table' ? 'default' : 'ghost'}
                size="sm"
                className="h-7 px-3 text-xs"
                style={viewMode === 'table' ? { backgroundColor: '#742774', color: 'white' } : {}}
              >
                Table View
              </Button>
            </div>
            <Button
              onClick={handleAdd}
              size="sm"
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add Analysis
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {analysis.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <TrendingUp className="h-8 w-8 text-slate-400" />
            </div>
            <h4 className="text-slate-900 mb-2">No Stakeholder Analysis</h4>
            <p className="text-sm text-slate-600 max-w-md mb-6">
              Analyze stakeholder power and interest levels to develop targeted engagement strategies.
            </p>
            <Button
              onClick={handleAdd}
              size="sm"
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Start Analysis
            </Button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="p-6">
            {/* Power/Interest Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* High Power, High Interest - Manage Closely */}
              <QuadrantCard
                title="Manage Closely"
                description="High Power, High Interest - Key players requiring close engagement"
                stakeholders={quadrants.highPowerHighInterest}
                color="#742774"
              />

              {/* High Power, Low Interest - Keep Satisfied */}
              <QuadrantCard
                title="Keep Satisfied"
                description="High Power, Low Interest - Keep informed but don't overburden"
                stakeholders={quadrants.highPowerLowInterest}
                color="#F59E0B"
              />

              {/* Low Power, High Interest - Keep Informed */}
              <QuadrantCard
                title="Keep Informed"
                description="Low Power, High Interest - Keep adequately informed"
                stakeholders={quadrants.lowPowerHighInterest}
                color="#3B82F6"
              />

              {/* Low Power, Low Interest - Monitor */}
              <QuadrantCard
                title="Monitor"
                description="Low Power, Low Interest - Monitor with minimal effort"
                stakeholders={quadrants.lowPowerLowInterest}
                color="#64748B"
              />
            </div>

            {/* Legend */}
            <div className="mt-6 p-4 bg-slate-50 rounded-lg border">
              <div className="flex items-center gap-1 mb-3">
                <AlertCircle className="h-4 w-4 text-slate-600" />
                <h5 className="text-sm text-slate-900">Engagement Strategy Guide</h5>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
                <div>
                  <span style={{ color: '#742774' }}>●</span> <strong>Manage Closely:</strong> Regular communication, involve in decisions
                </div>
                <div>
                  <span style={{ color: '#F59E0B' }}>●</span> <strong>Keep Satisfied:</strong> Meet their needs, avoid negative sentiment
                </div>
                <div>
                  <span style={{ color: '#3B82F6' }}>●</span> <strong>Keep Informed:</strong> Provide updates, gather feedback
                </div>
                <div>
                  <span style={{ color: '#64748B' }}>●</span> <strong>Monitor:</strong> Minimal contact, watch for changes
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="border rounded-lg overflow-x-auto">
              <table className="w-full min-w-max">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Stakeholder
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Power
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Interest
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Position
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Engagement Strategy
                    </th>
                    <th className="px-4 py-3 text-right text-xs text-slate-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {analysis.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="text-sm text-slate-900">{item.stakeholderName}</div>
                          {item.isPrivate && <Lock className="h-3.5 w-3.5 text-amber-600" />}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={item.powerLevel === 'High' ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-slate-50 text-slate-700 border-slate-200'}>
                          {item.powerLevel}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={item.interestLevel === 'High' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-slate-50 text-slate-700 border-slate-200'}>
                          {item.interestLevel}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={getPositionColor(item.position)}>
                          {item.position}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-600 max-w-xs truncate">
                          {item.engagementStrategy || '-'}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            onClick={() => handleEdit(item)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(item.id)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingAnalysis ? 'Edit' : 'Add'} Stakeholder Analysis
            </DialogTitle>
            <DialogDescription>
              Analyze stakeholder power and interest to develop engagement strategies
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="stakeholder">
                Stakeholder <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.stakeholderId}
                onValueChange={(value) => {
                  const stakeholder = allStakeholders.find(s => s.id === value);
                  setFormData({
                    ...formData,
                    stakeholderId: value,
                    stakeholderName: stakeholder?.name || '',
                  });
                }}
              >
                <SelectTrigger id="stakeholder">
                  <SelectValue placeholder="Select stakeholder" />
                </SelectTrigger>
                <SelectContent>
                  {allStakeholders.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name} ({s.source})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="powerLevel">Power Level</Label>
                <Select
                  value={formData.powerLevel}
                  onValueChange={(value) => setFormData({ ...formData, powerLevel: value as typeof POWER_LEVELS[number] })}
                >
                  <SelectTrigger id="powerLevel">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {POWER_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="interestLevel">Interest Level</Label>
                <Select
                  value={formData.interestLevel}
                  onValueChange={(value) => setFormData({ ...formData, interestLevel: value as typeof INTEREST_LEVELS[number] })}
                >
                  <SelectTrigger id="interestLevel">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {INTEREST_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="position">Position/Sentiment</Label>
              <Select
                value={formData.position}
                onValueChange={(value) => setFormData({ ...formData, position: value as typeof STAKEHOLDER_POSITIONS[number] })}
              >
                <SelectTrigger id="position">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STAKEHOLDER_POSITIONS.map((pos) => (
                    <SelectItem key={pos} value={pos}>
                      {pos}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="engagementStrategy">Engagement Strategy</Label>
              <Textarea
                id="engagementStrategy"
                value={formData.engagementStrategy || ''}
                onChange={(e) => setFormData({ ...formData, engagementStrategy: e.target.value })}
                placeholder="How will you engage this stakeholder?"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="communicationPlan">Communication Plan</Label>
              <Textarea
                id="communicationPlan"
                value={formData.communicationPlan || ''}
                onChange={(e) => setFormData({ ...formData, communicationPlan: e.target.value })}
                placeholder="Communication frequency and channels..."
                rows={2}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional analysis notes..."
                rows={2}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="isPrivate"
                checked={formData.isPrivate}
                onCheckedChange={(checked) => setFormData({ ...formData, isPrivate: checked as boolean })}
              />
              <label
                htmlFor="isPrivate"
                className="text-sm text-slate-700 cursor-pointer flex items-center gap-2"
              >
                <Lock className="h-3.5 w-3.5 text-amber-600" />
                Keep this analysis private (only visible to me)
              </label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              {editingAnalysis ? 'Save Changes' : 'Add Analysis'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
