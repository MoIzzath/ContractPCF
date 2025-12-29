import { useState } from 'react';
import { BusinessCaseStakeholder, BC_STAKEHOLDER_ROLES, BC_STAKEHOLDER_STATUS } from '../../types/business-case';
import { Plus, Edit2, Trash2, Mail, Building2, Users } from 'lucide-react';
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

interface BusinessCaseStakeholdersSectionProps {
  stakeholders: BusinessCaseStakeholder[];
  onUpdate: (stakeholders: BusinessCaseStakeholder[]) => void;
}

export function BusinessCaseStakeholdersSection({
  stakeholders,
  onUpdate,
}: BusinessCaseStakeholdersSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStakeholder, setEditingStakeholder] = useState<BusinessCaseStakeholder | null>(null);
  const [formData, setFormData] = useState<Partial<BusinessCaseStakeholder>>({});

  const handleAdd = () => {
    setFormData({
      userId: '',
      name: '',
      roleInOrg: '',
      roleInBusinessCase: 'Contributor',
      status: 'Active',
      remarks: '',
      email: '',
      department: '',
    });
    setEditingStakeholder(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (stakeholder: BusinessCaseStakeholder) => {
    setFormData(stakeholder);
    setEditingStakeholder(stakeholder);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this stakeholder?')) {
      onUpdate(stakeholders.filter(s => s.id !== id));
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.roleInOrg || !formData.roleInBusinessCase) {
      alert('Please fill in all required fields');
      return;
    }

    const stakeholder: BusinessCaseStakeholder = {
      id: editingStakeholder?.id || `bc-sh-${Date.now()}`,
      userId: formData.userId || `user-${Date.now()}`,
      name: formData.name!,
      roleInOrg: formData.roleInOrg!,
      roleInBusinessCase: formData.roleInBusinessCase as typeof BC_STAKEHOLDER_ROLES[number],
      status: (formData.status as typeof BC_STAKEHOLDER_STATUS[number]) || 'Active',
      remarks: formData.remarks || '',
      email: formData.email,
      department: formData.department,
    };

    if (editingStakeholder) {
      onUpdate(stakeholders.map(s => s.id === stakeholder.id ? stakeholder : s));
    } else {
      onUpdate([...stakeholders, stakeholder]);
    }

    setIsDialogOpen(false);
    setFormData({});
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-50 text-green-700 border-green-200';
      case 'Inactive': return 'bg-slate-50 text-slate-700 border-slate-200';
      case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getRoleBadgeColor = (role: string) => {
    if (role === 'Author' || role === 'Co-Author') return 'bg-purple-50 text-purple-700 border-purple-200';
    if (role === 'Approver') return 'bg-blue-50 text-blue-700 border-blue-200';
    if (role === 'Reviewer') return 'bg-cyan-50 text-cyan-700 border-cyan-200';
    if (role === 'Sponsor') return 'bg-orange-50 text-orange-700 border-orange-200';
    return 'bg-slate-50 text-slate-700 border-slate-200';
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-none border-b bg-slate-50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-slate-900">Business Case Stakeholders</h3>
            <p className="text-sm text-slate-600 mt-1">
              People who participated in creating and reviewing this business case
            </p>
          </div>
          <Button
            onClick={handleAdd}
            size="sm"
            style={{ backgroundColor: '#742774' }}
            className="text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add Stakeholder
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        {stakeholders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-slate-400" />
            </div>
            <h4 className="text-slate-900 mb-2">No Business Case Stakeholders</h4>
            <p className="text-sm text-slate-600 max-w-md mb-6">
              Add people who participated in creating, reviewing, or approving this business case.
            </p>
            <Button
              onClick={handleAdd}
              size="sm"
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add First Stakeholder
            </Button>
          </div>
        ) : (
          <div className="p-6">
            <div className="border rounded-lg overflow-x-auto">
              <table className="w-full min-w-max">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Role in Org
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Designated Role in Business Case
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Remarks
                    </th>
                    <th className="px-4 py-3 text-right text-xs text-slate-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {stakeholders.map((stakeholder) => (
                    <tr key={stakeholder.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full flex items-center justify-center text-white text-sm" style={{ backgroundColor: '#742774' }}>
                            {stakeholder.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                          </div>
                          <div>
                            <div className="text-sm text-slate-900">{stakeholder.name}</div>
                            {stakeholder.email && (
                              <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                                <Mail className="h-3 w-3" />
                                {stakeholder.email}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">{stakeholder.roleInOrg}</div>
                        {stakeholder.department && (
                          <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                            <Building2 className="h-3 w-3" />
                            {stakeholder.department}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={`${getRoleBadgeColor(stakeholder.roleInBusinessCase)}`}>
                          {stakeholder.roleInBusinessCase}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={getStatusColor(stakeholder.status)}>
                          {stakeholder.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-600 max-w-xs truncate">
                          {stakeholder.remarks || '-'}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            onClick={() => handleEdit(stakeholder)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(stakeholder.id)}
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
              {editingStakeholder ? 'Edit' : 'Add'} Business Case Stakeholder
            </DialogTitle>
            <DialogDescription>
              {editingStakeholder
                ? 'Update stakeholder information'
                : 'Add a person who participated in this business case'}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter full name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  value={formData.department || ''}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="e.g., IT Services"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="roleInOrg">
                Role in Organization <span className="text-red-500">*</span>
              </Label>
              <Input
                id="roleInOrg"
                value={formData.roleInOrg || ''}
                onChange={(e) => setFormData({ ...formData, roleInOrg: e.target.value })}
                placeholder="e.g., Senior Business Analyst"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="roleInBusinessCase">
                  Designated Role in Business Case <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.roleInBusinessCase}
                  onValueChange={(value) => setFormData({ ...formData, roleInBusinessCase: value as typeof BC_STAKEHOLDER_ROLES[number] })}
                >
                  <SelectTrigger id="roleInBusinessCase">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {BC_STAKEHOLDER_ROLES.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value as typeof BC_STAKEHOLDER_STATUS[number] })}
                >
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {BC_STAKEHOLDER_STATUS.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                value={formData.remarks || ''}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                placeholder="Additional notes or comments..."
                rows={3}
              />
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
              {editingStakeholder ? 'Save Changes' : 'Add Stakeholder'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
