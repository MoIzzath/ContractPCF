import { useState } from 'react';
import { EquipmentResource, EQUIPMENT_CATEGORIES, EQUIPMENT_STATUS } from '../../types/business-case';
import { Plus, Edit2, Trash2, Monitor, Calendar, MapPin } from 'lucide-react';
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

interface EquipmentResourcesSectionProps {
  resources: EquipmentResource[];
  onUpdate: (resources: EquipmentResource[]) => void;
}

export function EquipmentResourcesSection({
  resources,
  onUpdate,
}: EquipmentResourcesSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<EquipmentResource | null>(null);
  const [formData, setFormData] = useState<Partial<EquipmentResource>>({});

  const handleAdd = () => {
    setFormData({
      equipmentName: '',
      category: 'Laptop',
      description: '',
      manufacturer: '',
      model: '',
      serialNumber: '',
      quantity: 1,
      unitCost: 0,
      totalCost: 0,
      acquisitionDate: new Date().toISOString().split('T')[0],
      warrantyEndDate: '',
      status: 'Planned',
      location: '',
      remarks: '',
    });
    setEditingResource(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (resource: EquipmentResource) => {
    setFormData(resource);
    setEditingResource(resource);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this equipment?')) {
      onUpdate(resources.filter(r => r.id !== id));
    }
  };

  const calculateTotalCost = (unitCost: number, quantity: number) => {
    return (unitCost || 0) * (quantity || 0);
  };

  const handleSave = () => {
    if (!formData.equipmentName || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }

    const totalCost = calculateTotalCost(formData.unitCost || 0, formData.quantity || 1);

    const resource: EquipmentResource = {
      id: editingResource?.id || `equipment-${Date.now()}`,
      equipmentName: formData.equipmentName!,
      category: formData.category!,
      description: formData.description || '',
      manufacturer: formData.manufacturer || '',
      model: formData.model || '',
      serialNumber: formData.serialNumber,
      quantity: formData.quantity || 1,
      unitCost: formData.unitCost || 0,
      totalCost,
      acquisitionDate: formData.acquisitionDate || '',
      warrantyEndDate: formData.warrantyEndDate,
      status: (formData.status as typeof EQUIPMENT_STATUS[number]) || 'Planned',
      location: formData.location || '',
      remarks: formData.remarks || '',
    };

    if (editingResource) {
      onUpdate(resources.map(r => r.id === resource.id ? resource : r));
    } else {
      onUpdate([...resources, resource]);
    }

    setIsDialogOpen(false);
    setFormData({});
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Use': return 'bg-green-50 text-green-700 border-green-200';
      case 'Deployed': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Ordered': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Planned': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Retired': return 'bg-slate-50 text-slate-700 border-slate-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const totalCost = resources.reduce((sum, r) => sum + (r.totalCost || 0), 0);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-none border-b bg-slate-50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-slate-900">Equipment Resources</h3>
            <p className="text-sm text-slate-600 mt-1">
              Equipment, hardware, and assets • Total Cost: <span className="font-medium" style={{ color: '#742774' }}>{formatCurrency(totalCost)}</span>
            </p>
          </div>
          <Button
            onClick={handleAdd}
            size="sm"
            style={{ backgroundColor: '#742774' }}
            className="text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add Equipment
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        {resources.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Monitor className="h-8 w-8 text-slate-400" />
            </div>
            <h4 className="text-slate-900 mb-2">No Equipment Resources</h4>
            <p className="text-sm text-slate-600 max-w-md mb-6">
              Add equipment, hardware, or assets required for this business case.
            </p>
            <Button
              onClick={handleAdd}
              size="sm"
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add First Equipment
            </Button>
          </div>
        ) : (
          <div className="p-6">
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Equipment Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Manufacturer & Model
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Unit Cost
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Total Cost
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right text-xs text-slate-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {resources.map((resource) => (
                    <tr key={resource.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">{resource.equipmentName}</div>
                        {resource.serialNumber && (
                          <div className="text-xs text-slate-500 mt-0.5">
                            SN: {resource.serialNumber}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200">
                          {resource.category}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">{resource.manufacturer || '-'}</div>
                        {resource.model && (
                          <div className="text-xs text-slate-500 mt-0.5">{resource.model}</div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">{resource.quantity}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">{formatCurrency(resource.unitCost)}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900 font-medium">{formatCurrency(resource.totalCost)}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 text-sm text-slate-600">
                          {resource.location && (
                            <>
                              <MapPin className="h-3.5 w-3.5" />
                              {resource.location}
                            </>
                          )}
                          {!resource.location && '-'}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={getStatusColor(resource.status)}>
                          {resource.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            onClick={() => handleEdit(resource)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(resource.id)}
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
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingResource ? 'Edit' : 'Add'} Equipment Resource
            </DialogTitle>
            <DialogDescription>
              {editingResource ? 'Update' : 'Add'} equipment or hardware asset for this business case
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="equipmentName">
                Equipment Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="equipmentName"
                value={formData.equipmentName || ''}
                onChange={(e) => setFormData({ ...formData, equipmentName: e.target.value })}
                placeholder="Enter equipment name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="category">
                  Category <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {EQUIPMENT_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value as typeof EQUIPMENT_STATUS[number] })}
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {EQUIPMENT_STATUS.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description..."
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="manufacturer">Manufacturer</Label>
                <Input
                  id="manufacturer"
                  value={formData.manufacturer || ''}
                  onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
                  placeholder="e.g., Dell, HP, Cisco"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  value={formData.model || ''}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  placeholder="Model number"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="serialNumber">Serial Number</Label>
                <Input
                  id="serialNumber"
                  value={formData.serialNumber || ''}
                  onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                  placeholder="Optional"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={formData.quantity || 1}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="unitCost">Unit Cost (AUD)</Label>
                <Input
                  id="unitCost"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.unitCost || ''}
                  onChange={(e) => setFormData({ ...formData, unitCost: parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location || ''}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., Data Center, Building A"
                />
              </div>
            </div>

            {formData.unitCost && formData.quantity && (
              <div className="p-3 bg-slate-50 rounded-md">
                <p className="text-sm text-slate-700">
                  <strong>Total Cost:</strong> {formatCurrency(calculateTotalCost(formData.unitCost, formData.quantity))}
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="acquisitionDate">Acquisition Date</Label>
                <Input
                  id="acquisitionDate"
                  type="date"
                  value={formData.acquisitionDate || ''}
                  onChange={(e) => setFormData({ ...formData, acquisitionDate: e.target.value })}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="warrantyEndDate">Warranty End Date</Label>
                <Input
                  id="warrantyEndDate"
                  type="date"
                  value={formData.warrantyEndDate || ''}
                  onChange={(e) => setFormData({ ...formData, warrantyEndDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                value={formData.remarks || ''}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                placeholder="Additional notes..."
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
              {editingResource ? 'Save Changes' : 'Add Equipment'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
