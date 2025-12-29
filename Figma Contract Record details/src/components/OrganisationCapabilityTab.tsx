import { useState } from 'react';
import { OrganisationUnit, BusinessCapability } from '../types/business-case';
import { Plus, Edit2, Trash2, Building2, Layers } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface OrganisationCapabilityTabProps {
  organisations: OrganisationUnit[];
  capabilities: BusinessCapability[];
  onUpdateOrganisations: (organisations: OrganisationUnit[]) => void;
  onUpdateCapabilities: (capabilities: BusinessCapability[]) => void;
}

const IMPORTANCE_LEVELS = ['Commodity', 'Strategic Importance', 'Business Criticality', 'Mission Critical'] as const;
const MATURITY_LEVELS = ['Level 1 – Ad-hoc', 'Level 2 – Repeatable', 'Level 3 – Defined', 'Level 4 – Managed', 'Level 5 – Optimized'] as const;

export function OrganisationCapabilityTab({
  organisations,
  capabilities,
  onUpdateOrganisations,
  onUpdateCapabilities,
}: OrganisationCapabilityTabProps) {
  const [isOrgDialogOpen, setIsOrgDialogOpen] = useState(false);
  const [isCapabilityDialogOpen, setIsCapabilityDialogOpen] = useState(false);
  const [editingOrg, setEditingOrg] = useState<OrganisationUnit | null>(null);
  const [editingCapability, setEditingCapability] = useState<BusinessCapability | null>(null);

  // Organisation form state
  const [orgFormData, setOrgFormData] = useState({
    organisationName: '',
  });

  // Capability form state
  const [capFormData, setCapFormData] = useState({
    capabilityName: '',
    capabilityDescription: '',
    importance: 'Commodity' as BusinessCapability['importance'],
    currentMaturity: 'Level 1 – Ad-hoc' as BusinessCapability['currentMaturity'],
    targetMaturity: 'Level 1 – Ad-hoc' as BusinessCapability['targetMaturity'],
  });

  // Organisation Handlers
  const handleAddOrganisation = () => {
    setEditingOrg(null);
    setOrgFormData({ organisationName: '' });
    setIsOrgDialogOpen(true);
  };

  const handleEditOrganisation = (org: OrganisationUnit) => {
    setEditingOrg(org);
    setOrgFormData({ organisationName: org.organisationName });
    setIsOrgDialogOpen(true);
  };

  const handleSaveOrganisation = () => {
    if (!orgFormData.organisationName.trim()) return;

    if (editingOrg) {
      // Update existing
      onUpdateOrganisations(
        organisations.map(org =>
          org.id === editingOrg.id
            ? { ...org, organisationName: orgFormData.organisationName }
            : org
        )
      );
    } else {
      // Add new
      const newOrg: OrganisationUnit = {
        id: `org-${Date.now()}`,
        organisationName: orgFormData.organisationName,
        createdOn: new Date().toISOString(),
      };
      onUpdateOrganisations([...organisations, newOrg]);
    }
    setIsOrgDialogOpen(false);
  };

  const handleDeleteOrganisation = (id: string) => {
    if (confirm('Are you sure you want to remove this organisation?')) {
      onUpdateOrganisations(organisations.filter(org => org.id !== id));
    }
  };

  // Capability Handlers
  const handleAddCapability = () => {
    setEditingCapability(null);
    setCapFormData({
      capabilityName: '',
      capabilityDescription: '',
      importance: 'Commodity',
      currentMaturity: 'Level 1 – Ad-hoc',
      targetMaturity: 'Level 1 – Ad-hoc',
    });
    setIsCapabilityDialogOpen(true);
  };

  const handleEditCapability = (cap: BusinessCapability) => {
    setEditingCapability(cap);
    setCapFormData({
      capabilityName: cap.capabilityName,
      capabilityDescription: cap.capabilityDescription,
      importance: cap.importance,
      currentMaturity: cap.currentMaturity,
      targetMaturity: cap.targetMaturity,
    });
    setIsCapabilityDialogOpen(true);
  };

  const handleSaveCapability = () => {
    if (!capFormData.capabilityName.trim()) return;

    if (editingCapability) {
      // Update existing
      onUpdateCapabilities(
        capabilities.map(cap =>
          cap.id === editingCapability.id ? { ...cap, ...capFormData } : cap
        )
      );
    } else {
      // Add new
      const newCapability: BusinessCapability = {
        id: `cap-${Date.now()}`,
        ...capFormData,
      };
      onUpdateCapabilities([...capabilities, newCapability]);
    }
    setIsCapabilityDialogOpen(false);
  };

  const handleDeleteCapability = (id: string) => {
    if (confirm('Are you sure you want to remove this capability?')) {
      onUpdateCapabilities(capabilities.filter(cap => cap.id !== id));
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
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b bg-slate-50">
        <div>
          <h3 className="text-slate-900">Organisation & Capability</h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Link organisational units and business capabilities to this business case
          </p>
        </div>
      </div>

      {/* Content - Two Sections */}
      <div className="flex-1 overflow-auto p-6 space-y-8">
        {/* Organisation Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5" style={{ color: '#742774' }} />
              <h4 className="text-slate-900">Organisation</h4>
              <Badge variant="outline" className="ml-2">
                {organisations.length} {organisations.length === 1 ? 'unit' : 'units'}
              </Badge>
            </div>
            <Button
              onClick={handleAddOrganisation}
              size="sm"
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add Organisation
            </Button>
          </div>

          {organisations.length === 0 ? (
            <div className="border rounded-lg p-8 text-center bg-slate-50">
              <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                <Building2 className="h-6 w-6 text-slate-400" />
              </div>
              <h4 className="text-slate-900 mb-1">No Organisations Linked</h4>
              <p className="text-sm text-slate-600 mb-4 max-w-md mx-auto">
                Add organisational units that are responsible for or impacted by this business case
              </p>
              <Button
                onClick={handleAddOrganisation}
                size="sm"
                style={{ backgroundColor: '#742774' }}
                className="text-white hover:opacity-90"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Add First Organisation
              </Button>
            </div>
          ) : (
            <div className="border rounded-lg overflow-x-auto">
              <table className="w-full min-w-max">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Organisation Name
                    </th>

                    <th className="px-4 py-3 text-right text-xs text-slate-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {organisations.map((org) => (
                    <tr key={org.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="h-8 w-8 rounded-md flex items-center justify-center text-white text-sm"
                            style={{ backgroundColor: '#742774' }}
                          >
                            <Building2 className="h-4 w-4" />
                          </div>
                          <div className="text-sm text-slate-900">{org.organisationName}</div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            onClick={() => handleEditOrganisation(org)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteOrganisation(org.id)}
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

        {/* Business Capability Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5" style={{ color: '#742774' }} />
              <h4 className="text-slate-900">Business Capability</h4>
              <Badge variant="outline" className="ml-2">
                {capabilities.length} {capabilities.length === 1 ? 'capability' : 'capabilities'}
              </Badge>
            </div>
            <Button
              onClick={handleAddCapability}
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
                <Layers className="h-6 w-6 text-slate-400" />
              </div>
              <h4 className="text-slate-900 mb-1">No Capabilities Linked</h4>
              <p className="text-sm text-slate-600 mb-4 max-w-md mx-auto">
                Add business capabilities that this case will create, enhance, or impact
              </p>
              <Button
                onClick={handleAddCapability}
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
                            <Layers className="h-4 w-4" />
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
                            onClick={() => handleEditCapability(cap)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteCapability(cap.id)}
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
      </div>

      {/* Organisation Dialog */}
      <Dialog open={isOrgDialogOpen} onOpenChange={setIsOrgDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingOrg ? 'Edit Organisation' : 'Add Organisation'}
            </DialogTitle>
            <DialogDescription>
              {editingOrg
                ? 'Update the organisation details below.'
                : 'Add an organisational unit that is responsible for or impacted by this business case.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="organisationName">Organisation Name *</Label>
              <Input
                id="organisationName"
                value={orgFormData.organisationName}
                onChange={(e) =>
                  setOrgFormData({ ...orgFormData, organisationName: e.target.value })
                }
                placeholder="e.g., Information Technology Services"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOrgDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveOrganisation}
              disabled={!orgFormData.organisationName.trim()}
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              {editingOrg ? 'Update' : 'Add'} Organisation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Capability Dialog */}
      <Dialog open={isCapabilityDialogOpen} onOpenChange={setIsCapabilityDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCapability ? 'Edit Business Capability' : 'Add Business Capability'}
            </DialogTitle>
            <DialogDescription>
              {editingCapability
                ? 'Update the capability details, importance, and maturity levels below.'
                : 'Add a business capability that this case will create, enhance, or impact.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="capabilityName">Capability Name *</Label>
              <Input
                id="capabilityName"
                value={capFormData.capabilityName}
                onChange={(e) =>
                  setCapFormData({ ...capFormData, capabilityName: e.target.value })
                }
                placeholder="e.g., Identity & Access Management"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="capabilityDescription">Description *</Label>
              <Textarea
                id="capabilityDescription"
                value={capFormData.capabilityDescription}
                onChange={(e) =>
                  setCapFormData({ ...capFormData, capabilityDescription: e.target.value })
                }
                placeholder="Describe the capability and its purpose..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="importance">Importance *</Label>
              <Select
                value={capFormData.importance}
                onValueChange={(value) =>
                  setCapFormData({
                    ...capFormData,
                    importance: value as BusinessCapability['importance'],
                  })
                }
              >
                <SelectTrigger id="importance">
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="currentMaturity">Current Maturity *</Label>
                <Select
                  value={capFormData.currentMaturity}
                  onValueChange={(value) =>
                    setCapFormData({
                      ...capFormData,
                      currentMaturity: value as BusinessCapability['currentMaturity'],
                    })
                  }
                >
                  <SelectTrigger id="currentMaturity">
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
                <Label htmlFor="targetMaturity">Target Maturity *</Label>
                <Select
                  value={capFormData.targetMaturity}
                  onValueChange={(value) =>
                    setCapFormData({
                      ...capFormData,
                      targetMaturity: value as BusinessCapability['targetMaturity'],
                    })
                  }
                >
                  <SelectTrigger id="targetMaturity">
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
            <Button variant="outline" onClick={() => setIsCapabilityDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveCapability}
              disabled={
                !capFormData.capabilityName.trim() || !capFormData.capabilityDescription.trim()
              }
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              {editingCapability ? 'Update' : 'Add'} Capability
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
