import { useState } from 'react';
import { OrganisationUnit } from '../../types/business-case';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Building2, Plus, Edit2, Trash2 } from 'lucide-react';

interface OrganisationSectionProps {
  organisations: OrganisationUnit[];
  onUpdateOrganisations: (organisations: OrganisationUnit[]) => void;
}

export function OrganisationSection({
  organisations,
  onUpdateOrganisations,
}: OrganisationSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOrg, setEditingOrg] = useState<OrganisationUnit | null>(null);
  const [formData, setFormData] = useState({
    organisationName: '',
  });

  const handleAddOrganisation = () => {
    setEditingOrg(null);
    setFormData({ organisationName: '' });
    setIsDialogOpen(true);
  };

  const handleEditOrganisation = (org: OrganisationUnit) => {
    setEditingOrg(org);
    setFormData({
      organisationName: org.organisationName,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.organisationName.trim()) return;

    if (editingOrg) {
      // Update existing
      onUpdateOrganisations(
        organisations.map((org) =>
          org.id === editingOrg.id
            ? { ...org, organisationName: formData.organisationName }
            : org
        )
      );
    } else {
      // Add new
      onUpdateOrganisations([
        ...organisations,
        {
          id: crypto.randomUUID(),
          organisationName: formData.organisationName,
        },
      ]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this organisation?')) {
      onUpdateOrganisations(organisations.filter((org) => org.id !== id));
    }
  };

  return (
    <>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5" style={{ color: '#742774' }} />
            <h4 className="text-slate-900">Organisation Units</h4>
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
                          onClick={() => handleDelete(org.id)}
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
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingOrg ? 'Edit Organisation' : 'Add Organisation'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="organisationName">Organisation Name</Label>
              <Input
                id="organisationName"
                value={formData.organisationName}
                onChange={(e) =>
                  setFormData({ ...formData, organisationName: e.target.value })
                }
                placeholder="Enter organisation name"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
              disabled={!formData.organisationName.trim()}
            >
              {editingOrg ? 'Update' : 'Add'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
