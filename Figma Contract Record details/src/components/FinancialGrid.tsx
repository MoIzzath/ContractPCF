import { useState, useRef, useEffect } from 'react';
import { FinancialLineItem, OptionItem } from '../types/business-case';
import { Plus, Trash2, ChevronDown, AlertTriangle, Filter, Copy, ArrowDown, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { cn } from './ui/utils';

interface FinancialGridProps {
  lineItems: FinancialLineItem[];
  onChange: (lineItems: FinancialLineItem[]) => void;
  discountRate: number;
  inflationRate: number;
  options?: OptionItem[];
}

type GroupBy = 'none' | 'option' | 'workstream' | 'expenseType';

interface EditingCell {
  rowId: string;
  columnId: string;
}

export function FinancialGrid({ lineItems, onChange, discountRate, inflationRate, options = [] }: FinancialGridProps) {
  const [editingCell, setEditingCell] = useState<EditingCell | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [groupBy, setGroupBy] = useState<GroupBy>('none');
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLInputElement) {
        inputRef.current.select();
      }
    }
  }, [editingCell]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateTotals = (items: FinancialLineItem[]) => {
    return {
      amount: items.reduce((sum, item) => sum + item.amount, 0),
      forecast: items.reduce((sum, item) => sum + item.forecastTotal, 0),
      y1: items.reduce((sum, item) => sum + item.y1, 0),
      y2: items.reduce((sum, item) => sum + item.y2, 0),
      y3: items.reduce((sum, item) => sum + item.y3, 0),
      y4: items.reduce((sum, item) => sum + item.y4, 0),
      y5: items.reduce((sum, item) => sum + item.y5, 0),
    };
  };

  const totals = calculateTotals(lineItems);
  const capexItems = lineItems.filter(item => item.expenseType === 'CAPEX');
  const opexItems = lineItems.filter(item => item.expenseType === 'OPEX');
  const capexTotal = calculateTotals(capexItems).amount;
  const opexTotal = calculateTotals(opexItems).amount;

  const addRow = () => {
    const newItem: FinancialLineItem = {
      id: `fi-${Date.now()}`,
      option: '',
      costPool: '',
      subCategory: '',
      item: '',
      expenseType: 'CAPEX',
      ongoing: false,
      amount: 0,
      contingencyPercent: 10,
      forecastTotal: 0,
      y1: 0,
      y2: 0,
      y3: 0,
      y4: 0,
      y5: 0,
      riskNotes: '',
    };
    onChange([...lineItems, newItem]);
  };

  const deleteRow = (id: string) => {
    onChange(lineItems.filter(item => item.id !== id));
  };

  const cloneRow = (id: string) => {
    const itemToClone = lineItems.find(item => item.id === id);
    if (!itemToClone) return;

    const clonedItem: FinancialLineItem = {
      ...itemToClone,
      id: `fi-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };

    // Insert the cloned item right after the original
    const index = lineItems.findIndex(item => item.id === id);
    const newItems = [...lineItems];
    newItems.splice(index + 1, 0, clonedItem);
    onChange(newItems);
  };

  const updateCell = (id: string, field: keyof FinancialLineItem, value: any) => {
    onChange(lineItems.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        // Auto-calculate forecast total
        if (field === 'amount' || field === 'contingencyPercent') {
          updated.forecastTotal = updated.amount * (1 + updated.contingencyPercent / 100);
        }
        return updated;
      }
      return item;
    }));
  };

  const handleCellClick = (item: FinancialLineItem, columnId: string) => {
    setEditingCell({ rowId: item.id, columnId });
    const value = item[columnId as keyof FinancialLineItem];
    setEditValue(String(value ?? ''));
  };

  const handleCellBlur = () => {
    if (editingCell) {
      const field = editingCell.columnId as keyof FinancialLineItem;
      const item = lineItems.find(i => i.id === editingCell.rowId);
      if (item) {
        let parsedValue: any = editValue;
        
        // Parse numbers
        if (['amount', 'contingencyPercent', 'y1', 'y2', 'y3', 'y4', 'y5'].includes(field)) {
          parsedValue = parseFloat(editValue) || 0;
        }
        
        // Parse boolean
        if (field === 'ongoing') {
          parsedValue = editValue === 'true' || editValue === 'Yes';
        }

        updateCell(item.id, field, parsedValue);
      }
      setEditingCell(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCellBlur();
    } else if (e.key === 'Escape') {
      setEditingCell(null);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      handleCellBlur();
      // Move to next cell
    }
  };

  const handleCopy = (value: string) => {
    setCopiedValue(value);
    navigator.clipboard.writeText(value);
  };

  const handleFillDown = (columnId: string) => {
    if (selectedRows.size < 2) return;
    const firstSelectedId = Array.from(selectedRows)[0];
    const firstItem = lineItems.find(i => i.id === firstSelectedId);
    if (!firstItem) return;

    const value = firstItem[columnId as keyof FinancialLineItem];
    onChange(lineItems.map(item => {
      if (selectedRows.has(item.id)) {
        return { ...item, [columnId]: value };
      }
      return item;
    }));
  };

  const getValidationIssues = (item: FinancialLineItem): string[] => {
    const issues: string[] = [];
    if (item.expenseType === 'CAPEX' && item.ongoing) {
      issues.push('Capital items should not be marked as Ongoing');
    }
    if (item.amount <= 0) {
      issues.push('Amount must be greater than 0');
    }
    return issues;
  };

  const renderCell = (item: FinancialLineItem, columnId: string, isFrozen: boolean = false) => {
    const isEditing = editingCell?.rowId === item.id && editingCell?.columnId === columnId;
    const value = item[columnId as keyof FinancialLineItem];
    const issues = getValidationIssues(item);

    const cellClass = cn(
      'px-2 py-1.5 border-r border-slate-200 cursor-pointer hover:bg-purple-50/50 whitespace-nowrap transition-colors overflow-hidden',
      isFrozen && 'sticky bg-inherit z-10'
    );
    
    const cellStyle: React.CSSProperties = isFrozen && frozenColumnOffsets[columnId as keyof typeof frozenColumnOffsets] !== undefined
      ? { left: `${frozenColumnOffsets[columnId as keyof typeof frozenColumnOffsets]}px` }
      : {};

    if (isEditing) {
      if (columnId === 'option') {
        return (
          <td className={cellClass} style={cellStyle}>
            <select
              ref={inputRef as any}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleCellBlur}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-transparent border-none outline-none text-xs"
            >
              <option value="">— Select Option —</option>
              {options.map((opt) => (
                <option key={opt.id} value={opt.name}>
                  {opt.name}
                </option>
              ))}
            </select>
          </td>
        );
      }

      if (columnId === 'costPool') {
        return (
          <td className={cellClass} style={cellStyle}>
            <select
              ref={inputRef as any}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleCellBlur}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-transparent border-none outline-none text-xs"
            >
              <option value="">— Select Cost Pool —</option>
              <option value="Labor/Personnel">Labor/Personnel</option>
              <option value="Technology/IT">Technology/IT</option>
              <option value="Infrastructure">Infrastructure</option>
              <option value="Professional Services">Professional Services</option>
              <option value="Marketing">Marketing</option>
              <option value="Operations">Operations</option>
              <option value="Facilities">Facilities</option>
              <option value="Training & Development">Training & Development</option>
              <option value="Equipment">Equipment</option>
              <option value="Software Licenses">Software Licenses</option>
              <option value="Hardware">Hardware</option>
              <option value="Security">Security</option>
              <option value="Compliance">Compliance</option>
              <option value="Research & Development">Research & Development</option>
              <option value="Other">Other</option>
            </select>
          </td>
        );
      }

      if (columnId === 'expenseType') {
        return (
          <td className={cellClass} style={cellStyle}>
            <select
              ref={inputRef as any}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleCellBlur}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-transparent border-none outline-none text-xs"
            >
              <option value="CAPEX">Capital</option>
              <option value="OPEX">Operating</option>
            </select>
          </td>
        );
      }

      if (columnId === 'ongoing') {
        return (
          <td className={cellClass} style={cellStyle}>
            <select
              ref={inputRef as any}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleCellBlur}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-transparent border-none outline-none text-xs"
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </td>
        );
      }

      if (columnId === 'riskNotes') {
        return (
          <td className={cellClass} style={cellStyle}>
            <textarea
              ref={inputRef as any}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleCellBlur}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-transparent border-none outline-none text-xs resize-none"
              rows={1}
            />
          </td>
        );
      }

      return (
        <td className={cellClass} style={cellStyle}>
          <input
            ref={inputRef as any}
            type={['amount', 'contingencyPercent', 'y1', 'y2', 'y3', 'y4', 'y5'].includes(columnId) ? 'number' : 'text'}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleCellBlur}
            onKeyDown={handleKeyDown}
            className="w-full h-full bg-transparent border-none outline-none text-xs"
          />
        </td>
      );
    }

    let displayValue = value;
    if (columnId === 'ongoing') {
      displayValue = value ? 'Yes' : 'No';
    } else if (['amount', 'forecastTotal', 'y1', 'y2', 'y3', 'y4', 'y5'].includes(columnId)) {
      displayValue = formatCurrency(Number(value) || 0);
    } else if (columnId === 'contingencyPercent') {
      displayValue = `${value}%`;
    } else if (columnId === 'option' && value) {
      // Find the option in the options array to get its optionId
      const selectedOption = options.find(opt => opt.name === value);
      if (selectedOption) {
        const optionNumber = selectedOption.optionId.match(/\d+/)?.[0] || '00';
        const paddedNumber = optionNumber.padStart(2, '0');
        displayValue = `Option ${paddedNumber} - ${value}`;
      }
    }

    return (
      <td
        className={cn(cellClass, issues.length > 0 && columnId === 'option' && 'bg-red-50')}
        onClick={() => handleCellClick(item, columnId)}
        style={cellStyle}
      >
        <div className="flex items-center gap-1.5 overflow-hidden min-w-0">
          {columnId === 'option' && issues.length > 0 && (
            <AlertTriangle className="h-3 w-3 text-red-600 flex-shrink-0" />
          )}
          {columnId === 'expenseType' && displayValue ? (
            <Badge 
              variant={displayValue === 'CAPEX' ? 'secondary' : 'outline'}
              className="text-xs flex-shrink-0 h-5 px-2"
            >
              {displayValue === 'CAPEX' ? 'Capital' : 'Operating'}
            </Badge>
          ) : (
            <span className="text-xs truncate block min-w-0">{displayValue || '—'}</span>
          )}
        </div>
      </td>
    );
  };

  const frozenColumnOffsets = {
    option: 0,
    costPool: 140,
    subCategory: 280,
    item: 400,
  };

  return (
    <div className="flex-1 overflow-auto p-3">
      <div className="text-sm text-slate-600 mb-4">Excel-Style Financial Planning & Analysis Grid</div>
      
      {/* Card Container */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden" style={{ borderLeft: '4px solid #742774' }}>
        {/* Card Header - Compact */}
        <div className="px-4 py-2.5 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {/* Icon Badge */}
              <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                <DollarSign className="h-4 w-4 text-white" />
              </div>
              {/* Title & Description */}
              <div>
                <h3 className="text-slate-900 font-semibold text-sm">Financial Planning</h3>
                <p className="text-xs text-slate-500">Comprehensive investment breakdown and forecasting</p>
              </div>
            </div>
            {/* Count Badge */}
            <Badge variant="outline" className="text-xs border-purple-200 bg-purple-50 text-purple-700 h-6">
              {lineItems.length} line item{lineItems.length !== 1 ? 's' : ''}
            </Badge>
          </div>
        </div>

        {/* Summary Cards - More Compact */}
        <div className="border-b border-slate-200 px-4 py-3 bg-slate-50">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-slate-700 font-medium text-xs">Financial Summary</h4>
            <span className="text-xs text-slate-500">Financial Start Year 2026</span>
          </div>
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white p-2 rounded-lg border border-slate-200">
            <p className="text-xs text-slate-600 mb-0.5">Capital Total</p>
            <p className="text-slate-900 font-semibold text-sm">{formatCurrency(capexTotal)}</p>
          </div>
          <div className="bg-white p-2 rounded-lg border border-slate-200">
            <p className="text-xs text-slate-600 mb-0.5">Operating Total</p>
            <p className="text-slate-900 font-semibold text-sm">{formatCurrency(opexTotal)}</p>
          </div>
          <div className="bg-purple-50 p-2 rounded-lg border-2 border-purple-300">
            <p className="text-xs text-purple-900 mb-0.5">Total Investment 2026</p>
            <p className="text-purple-900 font-semibold text-sm">{formatCurrency(capexTotal + opexTotal)}</p>
          </div>
          <div className="bg-white p-2 rounded-lg border border-slate-200">
            <p className="text-xs text-slate-600 mb-0.5">Forecast Total</p>
            <p className="text-slate-900 font-semibold text-sm">{formatCurrency(totals.forecast)}</p>
          </div>
        </div>
        </div>

        {/* Toolbar Section - Compact */}
        <div className="px-4 py-2 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                onClick={addRow}
                size="sm"
                className="h-7 text-xs px-3"
                style={{ backgroundColor: '#742774' }}
              >
                <Plus className="h-3 w-3 mr-1" />
                Add Line Item
              </Button>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-600">Group by:</span>
                <select
                  value={groupBy}
                  onChange={(e) => setGroupBy(e.target.value as GroupBy)}
                  className="h-7 px-2 text-xs border border-slate-300 rounded-md bg-white"
                >
                  <option value="none">None</option>
                  <option value="option">Option</option>
                  <option value="workstream">Workstream</option>
                  <option value="expenseType">Expense Type</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Container - Maximized height */}
        <div className="bg-white">
          <div className="overflow-auto relative" style={{ maxHeight: 'calc(100vh - 340px)' }}>
            <table className="w-full border-collapse" style={{ minWidth: '2200px' }}>
              <thead className="sticky top-0 z-30">
                <tr className="border-b border-slate-300" style={{ background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                  <th className="px-2 py-2 border-r border-slate-300 sticky left-0 z-40 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ width: '140px', background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Option</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300 sticky z-40 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ width: '140px', left: '140px', background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Cost Pool</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300 sticky z-40 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ width: '120px', left: '280px', background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Sub Category</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300 sticky z-40 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]" style={{ width: '180px', left: '400px', background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Item</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '100px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Expense Type</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '70px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Ongoing?</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '110px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Amount (AUD)</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '90px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Contingency %</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300 bg-purple-50/50" style={{ width: '110px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Forecast Total</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '90px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Y1</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '90px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Y2</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '90px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Y3</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '90px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Y4</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '90px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Y5</span>
                  </th>
                  <th className="px-2 py-2 border-r border-slate-300" style={{ width: '180px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Risk Notes</span>
                  </th>
                  <th className="px-2 py-2" style={{ width: '70px' }}>
                    <span className="text-xs font-semibold" style={{ color: '#742774' }}>Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {lineItems.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 hover:bg-purple-50/30 transition-colors cursor-pointer"
                  >
                {renderCell(item, 'option', true)}
                {renderCell(item, 'costPool', true)}
                {renderCell(item, 'subCategory', true)}
                {renderCell(item, 'item', true)}
                {renderCell(item, 'expenseType')}
                {renderCell(item, 'ongoing')}
                {renderCell(item, 'amount')}
                {renderCell(item, 'contingencyPercent')}
                <td className="px-2 py-1.5 border-r border-slate-200 bg-slate-100" style={{ width: '110px' }}>
                  <span className="text-xs font-semibold">{formatCurrency(item.forecastTotal)}</span>
                </td>
                {renderCell(item, 'y1')}
                {renderCell(item, 'y2')}
                {renderCell(item, 'y3')}
                {renderCell(item, 'y4')}
                {renderCell(item, 'y5')}
                {renderCell(item, 'riskNotes')}
                <td className="px-2 py-1.5 border-r border-slate-200" style={{ width: '70px' }}>
                  <div className="flex items-center gap-0.5">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => cloneRow(item.id)}
                      className="h-6 w-6 p-0"
                      title="Clone this row"
                    >
                      <Copy className="h-3 w-3 text-purple-600" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteRow(item.id)}
                      className="h-6 w-6 p-0"
                      title="Delete this row"
                    >
                      <Trash2 className="h-3 w-3 text-red-600" />
                    </Button>
                  </div>
                </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="sticky bottom-0 z-20 border-t-2 border-slate-300" style={{ background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                <tr>
                  <td className="px-2 py-2 font-semibold border-r border-slate-300 sticky left-0 z-30" colSpan={4} style={{ color: '#742774', background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                    <span className="text-xs">TOTALS</span>
                  </td>
                  <td className="px-2 py-2 border-r border-slate-300" colSpan={2}></td>
                  <td className="px-2 py-2 border-r border-slate-300 font-semibold text-slate-900 text-xs">
                    {formatCurrency(totals.amount)}
                  </td>
                  <td className="px-2 py-2 border-r border-slate-300"></td>
                  <td className="px-2 py-2 border-r border-slate-300 font-semibold text-purple-900 bg-purple-50/50 text-xs">
                    {formatCurrency(totals.forecast)}
                  </td>
                  <td className="px-2 py-2 border-r border-slate-300 font-semibold text-slate-900 text-xs">{formatCurrency(totals.y1)}</td>
                  <td className="px-2 py-2 border-r border-slate-300 font-semibold text-slate-900 text-xs">{formatCurrency(totals.y2)}</td>
                  <td className="px-2 py-2 border-r border-slate-300 font-semibold text-slate-900 text-xs">{formatCurrency(totals.y3)}</td>
                  <td className="px-2 py-2 border-r border-slate-300 font-semibold text-slate-900 text-xs">{formatCurrency(totals.y4)}</td>
                  <td className="px-2 py-2 border-r border-slate-300 font-semibold text-slate-900 text-xs">{formatCurrency(totals.y5)}</td>
                  <td className="px-2 py-2 border-r border-slate-300" colSpan={2}></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
