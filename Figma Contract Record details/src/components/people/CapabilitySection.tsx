import { useState } from 'react';
import { BusinessCapability } from '../../types/business-case';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Target, Plus, Edit2, Trash2 } from 'lucide-react';

interface CapabilitySectionProps {
  capabilities: BusinessCapability[];
  onUpdateCapabilities: (capabilities: BusinessCapability[]) => void;
}

const IMPORTANCE_LEVELS = ['Commodity', 'Strategic Importance', 'Business Criticality', 'Mission Critical'] as const;
const MATURITY_LEVELS = ['Level 1 – Ad-hoc', 'Level 2 – Repeatable', 'Level 3 – Defined', 'Level 4 – Managed', 'Level 5 – Optimized'] as const;

export function CapabilitySection({
  capabilities,
  onUpdateCapabilities,
}: CapabilitySectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCapability, setEditingCapability] = useState<BusinessCapability | null>(null);
  const [formData, setFormData] = useState({
    capabilityName: '',
    capabilityDescription: '',
    importance: 'Commodity' as BusinessCapability['importance'],
    currentMaturity: 'Level 1 – Ad-hoc' as BusinessCapability['currentMaturity'],
    targetMaturity: 'Level 3 – Defined' as BusinessCapability['targetMaturity'],
  });

  const handleAdd = () => {
    setEditingCapability(null);
    setFormData({
      capabilityName: '',
      capabilityDescription: '',
      importance: 'Commodity',
      currentMaturity: 'Level 1 – Ad-hoc',
      targetMaturity: 'Level 3 – Defined',
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (capability: BusinessCapability) => {
    setEditingCapability(capability);
    setFormData({
      capabilityName: capability.capabilityName,
      capabilityDescription: capability.capabilityDescription,
      importance: capability.importance,
      currentMaturity: capability.currentMaturity,
      targetMaturity: capability.targetMaturity,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.capabilityName.trim()) return;

    if (editingCapability) {
      // Update existing
      onUpdateCapabilities(
        capabilities.map((cap) =>
          cap.id === editingCapability.id
            ? { ...cap, ...formData }
            : cap
        )
      );
    } else {
      // Add new
      onUpdateCapabilities([
        ...capabilities,
        {
          id: crypto.randomUUID(),
          ...formData,
        },
      ]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this capability?')) {
      onUpdateCapabilities(capabilities.filter((cap) => cap.id !== id));
    }
  };

  const getImportanceColor = (importance: BusinessCapability['importance']) => {
    switch (importance) {
      case 'Mission Critical':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Business Criticality':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Strategic Importance':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Commodity':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  return (
    <>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5" style={{ color: '#742774' }} />
            <h4 className="text-slate-900">Business Capabilities</h4>
            <Badge variant="outline" className="ml-2">
              {capabilities.length} {capabilities.length === 1 ? 'capability' : 'capabilities'}
            </Badge>
          </div>
          <Button
            onClick={handleAdd}
            size="sm"
            style={{ backgroundColor: '#742774' }}
            className="text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add Capability
          </Button>
        </div>

        {capabilities.length === 0 ? (
          <div className="border rounded-lg p-8 text-center bg-slate-50">
            <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
              <Target className="h-6 w-6 text-slate-400" />
            </div>
            <h4 className="text-slate-900 mb-1">No Capabilities Linked</h4>
            <p className="text-sm text-slate-600 mb-4 max-w-md mx-auto">
              Add business capabilities that this case will create, enhance, or impact
            </p>
            <Button
              onClick={handleAdd}
              size="sm"
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add First Capability
            </Button>
          </div>
        ) : (
          <div className="border rounded-lg overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                    Capability Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                    Importance
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                    Current Maturity
                  </th>
                  <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                    Target Maturity
                  </th>
                  <th className="px-4 py-3 text-right text-xs text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {capabilities.map((cap) => (
                  <tr key={cap.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="h-8 w-8 rounded-md flex items-center justify-center text-white text-sm"
                          style={{ backgroundColor: '#742774' }}
                        >
                          <Target className="h-4 w-4" />
                        </div>
                        <div className="text-sm text-slate-900 max-w-xs">{cap.capabilityName}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-slate-600 max-w-sm line-clamp-2">
                        {cap.capabilityDescription}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className={getImportanceColor(cap.importance)}>
                        {cap.importance}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-slate-600">{cap.currentMaturity}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-slate-600">{cap.targetMaturity}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          onClick={() => handleEdit(cap)}
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          onClick={() => handleDelete(cap.id)}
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
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCapability ? 'Edit Capability' : 'Add Capability'}
            </DialogTitle>
            <DialogDescription>
              {editingCapability
                ? 'Update the business capability details below.'
                : 'Add a business capability that this case will create, enhance, or impact.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="capabilityName">Capability Name *</Label>
              <Input
                id="capabilityName"
                value={formData.capabilityName}
                onChange={(e) =>
                  setFormData({ ...formData, capabilityName: e.target.value })
                }
                placeholder="e.g., Customer Data Management"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="capabilityDescription">Description</Label>
              <Textarea
                id="capabilityDescription"
                value={formData.capabilityDescription}
                onChange={(e) =>
                  setFormData({ ...formData, capabilityDescription: e.target.value })
                }
                placeholder="Describe this business capability..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="importance">Importance</Label>
                <Select
                  value={formData.importance}
                  onValueChange={(value) =>
                    setFormData({ ...formData, importance: value as BusinessCapability['importance'] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {IMPORTANCE_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="currentMaturity">Current Maturity</Label>
                <Select
                  value={formData.currentMaturity}
                  onValueChange={(value) =>
                    setFormData({ ...formData, currentMaturity: value as BusinessCapability['currentMaturity'] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MATURITY_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetMaturity">Target Maturity</Label>
                <Select
                  value={formData.targetMaturity}
                  onValueChange={(value) =>
                    setFormData({ ...formData, targetMaturity: value as BusinessCapability['targetMaturity'] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MATURITY_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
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
              disabled={!formData.capabilityName.trim()}
            >
              {editingCapability ? 'Update' : 'Add'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
