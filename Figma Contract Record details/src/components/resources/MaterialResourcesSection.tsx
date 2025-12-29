import { useState } from 'react';
import { MaterialResource, MATERIAL_CATEGORIES, MATERIAL_STATUS } from '../../types/business-case';
import { Plus, Edit2, Trash2, Package, Calendar, DollarSign } from 'lucide-react';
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

interface MaterialResourcesSectionProps {
  resources: MaterialResource[];
  onUpdate: (resources: MaterialResource[]) => void;
}

export function MaterialResourcesSection({
  resources,
  onUpdate,
}: MaterialResourcesSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<MaterialResource | null>(null);
  const [formData, setFormData] = useState<Partial<MaterialResource>>({});

  const handleAdd = () => {
    setFormData({
      materialName: '',
      category: 'Software License',
      description: '',
      supplier: '',
      quantity: 1,
      unit: 'units',
      unitCost: 0,
      totalCost: 0,
      deliveryDate: new Date().toISOString().split('T')[0],
      status: 'Requested',
      remarks: '',
    });
    setEditingResource(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (resource: MaterialResource) => {
    setFormData(resource);
    setEditingResource(resource);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this material?')) {
      onUpdate(resources.filter(r => r.id !== id));
    }
  };

  const calculateTotalCost = (unitCost: number, quantity: number) => {
    return (unitCost || 0) * (quantity || 0);
  };

  const handleSave = () => {
    if (!formData.materialName || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }

    const totalCost = calculateTotalCost(formData.unitCost || 0, formData.quantity || 1);

    const resource: MaterialResource = {
      id: editingResource?.id || `material-${Date.now()}`,
      materialName: formData.materialName!,
      category: formData.category!,
      description: formData.description || '',
      supplier: formData.supplier || '',
      quantity: formData.quantity || 1,
      unit: formData.unit || 'units',
      unitCost: formData.unitCost || 0,
      totalCost,
      deliveryDate: formData.deliveryDate || '',
      status: (formData.status as typeof MATERIAL_STATUS[number]) || 'Requested',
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
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-200';
      case 'Ordered': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Requested': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Consumed': return 'bg-slate-50 text-slate-700 border-slate-200';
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
            <h3 className="text-slate-900">Material Resources</h3>
            <p className="text-sm text-slate-600 mt-1">
              Materials, supplies, and consumables • Total Cost: <span className="font-medium" style={{ color: '#742774' }}>{formatCurrency(totalCost)}</span>
            </p>
          </div>
          <Button
            onClick={handleAdd}
            size="sm"
            style={{ backgroundColor: '#742774' }}
            className="text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add Material
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        {resources.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Package className="h-8 w-8 text-slate-400" />
            </div>
            <h4 className="text-slate-900 mb-2">No Material Resources</h4>
            <p className="text-sm text-slate-600 max-w-md mb-6">
              Add materials, supplies, or consumables required for this business case.
            </p>
            <Button
              onClick={handleAdd}
              size="sm"
              style={{ backgroundColor: '#742774' }}
              className="text-white hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add First Material
            </Button>
          </div>
        ) : (
          <div className="p-6">
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Material Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-slate-600 uppercase tracking-wider">
                      Supplier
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
                      Delivery Date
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
                        <div className="text-sm text-slate-900">{resource.materialName}</div>
                        {resource.description && (
                          <div className="text-xs text-slate-500 mt-0.5 max-w-xs truncate">
                            {resource.description}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200">
                          {resource.category}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">{resource.supplier || '-'}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">
                          {resource.quantity} {resource.unit}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900">{formatCurrency(resource.unitCost)}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-slate-900 font-medium">{formatCurrency(resource.totalCost)}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 text-sm text-slate-600">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(resource.deliveryDate)}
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
              {editingResource ? 'Edit' : 'Add'} Material Resource
            </DialogTitle>
            <DialogDescription>
              {editingResource ? 'Update' : 'Add'} material, supply, or consumable for this business case
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="materialName">
                Material Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="materialName"
                value={formData.materialName || ''}
                onChange={(e) => setFormData({ ...formData, materialName: e.target.value })}
                placeholder="Enter material name"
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
                    {MATERIAL_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Input
                  id="supplier"
                  value={formData.supplier || ''}
                  onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                  placeholder="Supplier name"
                />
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

            <div className="grid grid-cols-3 gap-4">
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

              <div className="grid gap-2">
                <Label htmlFor="unit">Unit</Label>
                <Input
                  id="unit"
                  value={formData.unit || ''}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  placeholder="e.g., licenses, kg"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value as typeof MATERIAL_STATUS[number] })}
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MATERIAL_STATUS.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                <Label htmlFor="deliveryDate">Delivery Date</Label>
                <Input
                  id="deliveryDate"
                  type="date"
                  value={formData.deliveryDate || ''}
                  onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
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
              {editingResource ? 'Save Changes' : 'Add Material'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
