import { useState } from 'react';
import { ProjectStakeholder, PROJECT_STAKEHOLDER_ROLES, PROJECT_STAKEHOLDER_STATUS } from '../../types/business-case';
import { Plus, Edit2, Trash2, Mail, Building2, Calendar, Briefcase, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet';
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

interface ProjectStakeholdersSectionProps {
  stakeholders: ProjectStakeholder[];
  onUpdate: (stakeholders: ProjectStakeholder[]) => void;
}

export function ProjectStakeholdersSection({
  stakeholders,
  onUpdate,
}: ProjectStakeholdersSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStakeholder, setEditingStakeholder] = useState<ProjectStakeholder | null>(null);
  const [formData, setFormData] = useState<Partial<ProjectStakeholder>>({});

  const handleAdd = () => {
    setFormData({
      userId: '',
      name: '',
      roleInOrg: '',
      roleInProject: 'Team Member',
      roleStartDate: new Date().toISOString().split('T')[0],
      roleEndDate: '',
      status: 'Planned',
      remarks: '',
      email: '',
      department: '',
    });
    setEditingStakeholder(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (stakeholder: ProjectStakeholder) => {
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
    if (!formData.name || !formData.roleInOrg || !formData.roleInProject || !formData.roleStartDate) {
      alert('Please fill in all required fields');
      return;
    }

    const stakeholder: ProjectStakeholder = {
      id: editingStakeholder?.id || `proj-sh-${Date.now()}`,
      userId: formData.userId || `user-${Date.now()}`,
      name: formData.name!,
      roleInOrg: formData.roleInOrg!,
      roleInProject: formData.roleInProject as typeof PROJECT_STAKEHOLDER_ROLES[number],
      roleStartDate: formData.roleStartDate!,
      roleEndDate: formData.roleEndDate || '',
      status: (formData.status as typeof PROJECT_STAKEHOLDER_STATUS[number]) || 'Planned',
      remarks: formData.remarks || '',
      email: formData.email,
      department: formData.department,
      fte: formData.fte || 0,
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
      case 'Inactive': return 'bg-red-50 text-red-700 border-red-200';
      case 'Planned': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-slate-50 text-slate-700 border-slate-200';
      case 'On Hold': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getRoleBadgeColor = (role: string) => {
    if (role === 'Project Manager' || role === 'Project Sponsor') return 'bg-purple-50 text-purple-700 border-purple-200';
    if (role === 'Team Lead' || role === 'Technical Lead') return 'bg-orange-50 text-orange-700 border-orange-200';
    if (role === 'Steering Committee') return 'bg-blue-50 text-blue-700 border-blue-200';
    return 'bg-slate-50 text-slate-700 border-slate-200';
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-AU', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const cn = (...classes: string[]) => {
    return classes.filter(Boolean).join(' ');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-none border-b bg-slate-50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-slate-900">Project/Initiative Stakeholders</h3>
            <p className="text-sm text-slate-600 mt-1">
              People who will be involved in executing this project or initiative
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
              <Briefcase className="h-8 w-8 text-slate-400" />
            </div>
            <h4 className="text-slate-900 mb-2">No Project Stakeholders</h4>
            <p className="text-sm text-slate-600 max-w-md mb-6">
              Add people who will be involved in the execution of this project or initiative.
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
            {/* Compact list view matching Requirements/Risk style */}
            {stakeholders.length > 0 ? (
              <div className="space-y-2.5">
                {stakeholders.map((stakeholder) => (
                  <div
                    key={stakeholder.id}
                    className="flex items-center gap-4 p-3.5 bg-white rounded-lg border border-slate-200 hover:border-purple-300 hover:bg-purple-50/30 transition-all group"
                  >
                    {/* Avatar & Name */}
                    <div className="flex items-center gap-3 min-w-[200px]">
                      <div className="h-9 w-9 rounded-full flex items-center justify-center text-white text-sm shrink-0" style={{ backgroundColor: '#742774' }}>
                        {stakeholder.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-900 truncate">{stakeholder.name}</div>
                        {stakeholder.email && (
                          <div className="text-xs text-slate-500 truncate mt-0.5">{stakeholder.email}</div>
                        )}
                      </div>
                    </div>

                    {/* Role in Org */}
                    <div className="min-w-[160px]">
                      <div className="text-sm text-slate-900">{stakeholder.roleInOrg}</div>
                      {stakeholder.department && (
                        <div className="text-xs text-slate-500 mt-0.5">{stakeholder.department}</div>
                      )}
                    </div>

                    {/* Project Role Badge */}
                    <Badge variant="outline" className={cn("text-xs shrink-0", getRoleBadgeColor(stakeholder.roleInProject))}>
                      {stakeholder.roleInProject}
                    </Badge>

                    {/* Dates */}
                    <div className="flex items-center gap-2 text-xs text-slate-600 shrink-0">
                      <span>{formatDate(stakeholder.roleStartDate)}</span>
                      <span className="text-slate-400">→</span>
                      <span>{formatDate(stakeholder.roleEndDate)}</span>
                    </div>

                    {/* Status Badge */}
                    <Badge variant="outline" className={cn("text-xs shrink-0", getStatusColor(stakeholder.status))}>
                      {stakeholder.status}
                    </Badge>

                    {/* Remarks */}
                    {stakeholder.remarks && (
                      <div className="text-xs text-slate-500 truncate flex-1 min-w-0">
                        {stakeholder.remarks}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-1.5 ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(stakeholder);
                        }}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 hover:bg-purple-100 hover:text-[#742774]"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(stakeholder.id);
                        }}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200">
                <Users className="h-8 w-8 mx-auto mb-2 text-slate-300" />
                <p className="text-sm text-slate-600">No team members added yet</p>
                <Button
                  onClick={() => setIsDialogOpen(true)}
                  size="sm"
                  className="mt-3 gap-2 text-white"
                  style={{ backgroundColor: '#742774' }}
                >
                  <Plus className="h-4 w-4" />
                  Add First Member
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Sheet open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <SheetContent className="max-w-2xl">
          <SheetHeader className="px-[20px] py-[15px]">
            <SheetTitle>
              {editingStakeholder ? 'Edit' : 'Add'} Project Stakeholder
            </SheetTitle>
            <SheetDescription>
              {editingStakeholder
                ? 'Update stakeholder information'
                : 'Add a person who will be involved in this project'}
            </SheetDescription>
          </SheetHeader>

          <div className="grid gap-4 py-6 overflow-y-auto p-[22px]">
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
                placeholder="e.g., Senior Developer"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="roleInProject">
                  Designated Role in Project <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.roleInProject}
                  onValueChange={(value) => setFormData({ ...formData, roleInProject: value as typeof PROJECT_STAKEHOLDER_ROLES[number] })}
                >
                  <SelectTrigger id="roleInProject">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_STAKEHOLDER_ROLES.map((role) => (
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
                  onValueChange={(value) => setFormData({ ...formData, status: value as typeof PROJECT_STAKEHOLDER_STATUS[number] })}
                >
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_STAKEHOLDER_STATUS.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="roleStartDate">
                  Role Start Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="roleStartDate"
                  type="date"
                  value={formData.roleStartDate || ''}
                  onChange={(e) => setFormData({ ...formData, roleStartDate: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="roleEndDate">Role End Date</Label>
                <Input
                  id="roleEndDate"
                  type="date"
                  value={formData.roleEndDate || ''}
                  onChange={(e) => setFormData({ ...formData, roleEndDate: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="fte">FTE</Label>
                <Input
                  id="fte"
                  type="number"
                  step="0.1"
                  min="0"
                  max="1"
                  value={formData.fte || ''}
                  onChange={(e) => setFormData({ ...formData, fte: parseFloat(e.target.value) || 0 })}
                  placeholder="e.g., 1.0"
                />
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

          <SheetFooter>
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
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}