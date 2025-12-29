import { useState, useRef, useEffect } from 'react';
import * as React from 'react';
import { OptionItem } from '../types/business-case';
import { Plus, Trash2, ChevronDown, ChevronUp, ChevronsUpDown, AlertTriangle, Filter, Star, PanelRightClose, PanelRight, Sliders } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { OptionDetailsDrawer } from './OptionDetailsDrawer';
import { OptionsFilterSidebar, OptionsFilterState } from './OptionsFilterSidebar';
import { cn } from './ui/utils';

interface OptionsGridProps {
  options: OptionItem[];
  onChange: (options: OptionItem[]) => void;
}

type EditingCell = {
  itemId: string;
  columnId: string;
} | null;

const RISK_LEVELS = ['Low', 'Medium', 'High', 'Critical'] as const;
const CONFIDENCE_LEVELS = ['Low', 'Medium', 'High'] as const;

export function OptionsGrid({ options, onChange }: OptionsGridProps) {
  const [editingCell, setEditingCell] = useState<EditingCell>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [showFilterSidebar, setShowFilterSidebar] = useState(false);
  const [sidebarFilters, setSidebarFilters] = useState<OptionsFilterState>({
    risks: [],
    confidence: [],
    preferred: [],
    timeToValueRanges: [],
    npvRanges: [],
    roiRanges: [],
    paybackRanges: [],
    investmentRanges: [],
    benefitRanges: []
  });
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [selectedOption, setSelectedOption] = useState<OptionItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Focus input when editing starts
  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLInputElement || inputRef.current instanceof HTMLTextAreaElement) {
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

  const handleCellClick = (item: OptionItem, columnId: string) => {
    setEditingCell({ itemId: item.id, columnId });
    
    // Set initial edit value based on column type
    const value = item[columnId as keyof OptionItem];
    if (columnId === 'isPreferred') {
      setEditValue(value ? 'true' : 'false');
    } else {
      setEditValue(String(value ?? ''));
    }
  };

  const handleCellChange = (value: string) => {
    setEditValue(value);
  };

  const handleCellBlur = () => {
    if (!editingCell) return;

    const item = options.find(opt => opt.id === editingCell.itemId);
    if (!item) return;

    const columnId = editingCell.columnId;
    let newValue: any = editValue;

    // Parse value based on column type
    if (columnId === 'timeToValueMonths') {
      newValue = parseFloat(editValue) || 0;
    } else if (columnId === 'isPreferred') {
      newValue = editValue === 'true';
    }

    const updatedItem = { ...item, [columnId]: newValue };

    const updatedOptions = options.map(opt =>
      opt.id === editingCell.itemId ? updatedItem : opt
    );

    onChange(updatedOptions);
    setEditingCell(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, rowIndex: number, colIndex: number) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleCellBlur();
      
      // Move to next row, same column
      const nextRowIndex = rowIndex + 1;
      if (nextRowIndex < sortedAndFilteredOptions.length) {
        const nextItem = sortedAndFilteredOptions[nextRowIndex];
        const columnId = columns[colIndex].id;
        handleCellClick(nextItem, columnId);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      handleCellBlur();
      
      // Move to next cell
      const nextColIndex = e.shiftKey ? colIndex - 1 : colIndex + 1;
      if (nextColIndex >= 0 && nextColIndex < columns.length) {
        const item = sortedAndFilteredOptions[rowIndex];
        const columnId = columns[nextColIndex].id;
        handleCellClick(item, columnId);
      }
    } else if (e.key === 'Escape') {
      setEditingCell(null);
    }
  };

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
    };
    onChange([...options, newOption]);
  };

  const handleDeleteOption = (id: string) => {
    onChange(options.filter(opt => opt.id !== id));
  };

  const handleTogglePreferred = (id: string) => {
    const updatedOptions = options.map(opt => ({
      ...opt,
      isPreferred: opt.id === id ? !opt.isPreferred : opt.isPreferred
    }));
    onChange(updatedOptions);
  };

  const handleRowClick = (option: OptionItem, e: React.MouseEvent) => {
    // Don't open drawer if clicking on a cell that's being edited or a button
    if (editingCell || (e.target as HTMLElement).closest('button')) {
      return;
    }
    setSelectedOption(option);
    setIsDrawerOpen(true);
  };

  const handleSaveOption = (updatedOption: OptionItem) => {
    const updatedOptions = options.map(opt =>
      opt.id === updatedOption.id ? updatedOption : opt
    );
    onChange(updatedOptions);
  };

  const columns = [
    { id: 'optionId', label: 'Option ID', width: '120px', frozen: true },
    { id: 'name', label: 'Name', width: '200px', frozen: true },
    { id: 'scopeSummary', label: 'Scope Summary', width: '250px' },
    { id: 'timeToValueMonths', label: 'Time-to-Value (mths)', width: '140px', align: 'right' },
    { id: 'risk', label: 'Risk', width: '120px' },
    { id: 'confidence', label: 'Confidence', width: '120px' },
    { id: 'isPreferred', label: 'Is Preferred', width: '100px', align: 'center' },
  ];

  // Handle column sort
  const handleSort = (columnId: string) => {
    if (sortColumn === columnId) {
      // Toggle direction or clear sort
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else {
        setSortColumn(null);
        setSortDirection('asc');
      }
    } else {
      setSortColumn(columnId);
      setSortDirection('asc');
    }
  };

  // Helper functions for range checking
  const isInTimeToValueRange = (months: number, range: string): boolean => {
    switch (range) {
      case '0-3 months': return months >= 0 && months <= 3;
      case '3-6 months': return months > 3 && months <= 6;
      case '6-12 months': return months > 6 && months <= 12;
      case '12-24 months': return months > 12 && months <= 24;
      case '24+ months': return months > 24;
      default: return false;
    }
  };

  const isInNpvRange = (npv: number, range: string): boolean => {
    switch (range) {
      case 'Negative NPV': return npv < 0;
      case '$0 - $100K': return npv >= 0 && npv <= 100000;
      case '$100K - $500K': return npv > 100000 && npv <= 500000;
      case '$500K - $1M': return npv > 500000 && npv <= 1000000;
      case '$1M - $5M': return npv > 1000000 && npv <= 5000000;
      case '$5M+': return npv > 5000000;
      default: return false;
    }
  };

  const isInRoiRange = (roi: number, range: string): boolean => {
    switch (range) {
      case 'Negative ROI': return roi < 0;
      case '0% - 10%': return roi >= 0 && roi <= 10;
      case '10% - 25%': return roi > 10 && roi <= 25;
      case '25% - 50%': return roi > 25 && roi <= 50;
      case '50% - 100%': return roi > 50 && roi <= 100;
      case '100%+': return roi > 100;
      default: return false;
    }
  };

  const isInPaybackRange = (months: number, range: string): boolean => {
    switch (range) {
      case '0-6 months': return months >= 0 && months <= 6;
      case '6-12 months': return months > 6 && months <= 12;
      case '12-24 months': return months > 12 && months <= 24;
      case '24-36 months': return months > 24 && months <= 36;
      case '36+ months': return months > 36;
      default: return false;
    }
  };

  const isInInvestmentRange = (amount: number, range: string): boolean => {
    switch (range) {
      case '$0 - $100K': return amount >= 0 && amount <= 100000;
      case '$100K - $500K': return amount > 100000 && amount <= 500000;
      case '$500K - $1M': return amount > 500000 && amount <= 1000000;
      case '$1M - $5M': return amount > 1000000 && amount <= 5000000;
      case '$5M+': return amount > 5000000;
      default: return false;
    }
  };

  const isInBenefitRange = (amount: number, range: string): boolean => {
    switch (range) {
      case '$0 - $100K': return amount >= 0 && amount <= 100000;
      case '$100K - $500K': return amount > 100000 && amount <= 500000;
      case '$500K - $1M': return amount > 500000 && amount <= 1000000;
      case '$1M - $5M': return amount > 1000000 && amount <= 5000000;
      case '$5M+': return amount > 5000000;
      default: return false;
    }
  };

  // Apply column text filters
  const filteredOptions = options.filter(option => {
    return Object.entries(columnFilters).every(([columnId, filterValue]) => {
      if (!filterValue) return true;
      const value = String(option[columnId as keyof OptionItem] ?? '').toLowerCase();
      return value.includes(filterValue.toLowerCase());
    });
  });

  // Apply sidebar filters
  const sidebarFilteredOptions = filteredOptions.filter(option => {
    // Risk filter
    if (sidebarFilters.risks.length > 0 && !sidebarFilters.risks.includes(option.risk)) {
      return false;
    }

    // Confidence filter
    if (sidebarFilters.confidence.length > 0 && !sidebarFilters.confidence.includes(option.confidence)) {
      return false;
    }

    // Preferred filter
    if (sidebarFilters.preferred.length > 0) {
      const isPreferred = option.isPreferred;
      const matchesPreferred = sidebarFilters.preferred.includes('Preferred') && isPreferred;
      const matchesNotPreferred = sidebarFilters.preferred.includes('Not Preferred') && !isPreferred;
      if (!matchesPreferred && !matchesNotPreferred) {
        return false;
      }
    }

    // Time to Value filter
    if (sidebarFilters.timeToValueRanges.length > 0) {
      const matchesAnyRange = sidebarFilters.timeToValueRanges.some(range =>
        isInTimeToValueRange(option.timeToValueMonths, range)
      );
      if (!matchesAnyRange) {
        return false;
      }
    }

    // NPV filter
    if (sidebarFilters.npvRanges.length > 0) {
      const matchesAnyRange = sidebarFilters.npvRanges.some(range =>
        isInNpvRange(option.npv, range)
      );
      if (!matchesAnyRange) {
        return false;
      }
    }

    // ROI filter
    if (sidebarFilters.roiRanges.length > 0) {
      const matchesAnyRange = sidebarFilters.roiRanges.some(range =>
        isInRoiRange(option.roiPercent, range)
      );
      if (!matchesAnyRange) {
        return false;
      }
    }

    // Payback Period filter
    if (sidebarFilters.paybackRanges.length > 0) {
      const matchesAnyRange = sidebarFilters.paybackRanges.some(range =>
        isInPaybackRange(option.paybackMonths, range)
      );
      if (!matchesAnyRange) {
        return false;
      }
    }

    // Investment filter
    if (sidebarFilters.investmentRanges.length > 0) {
      const matchesAnyRange = sidebarFilters.investmentRanges.some(range =>
        isInInvestmentRange(option.totalInvestment, range)
      );
      if (!matchesAnyRange) {
        return false;
      }
    }

    // Benefits filter
    if (sidebarFilters.benefitRanges.length > 0) {
      const matchesAnyRange = sidebarFilters.benefitRanges.some(range =>
        isInBenefitRange(option.benefitsPlanned, range)
      );
      if (!matchesAnyRange) {
        return false;
      }
    }

    return true;
  });

  // Apply sorting
  const sortedAndFilteredOptions = [...sidebarFilteredOptions].sort((a, b) => {
    if (!sortColumn) return 0;

    const aValue = a[sortColumn as keyof OptionItem];
    const bValue = b[sortColumn as keyof OptionItem];

    // Handle null/undefined values
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;

    // Handle different types
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }

    if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
      return sortDirection === 'asc' 
        ? (aValue === bValue ? 0 : aValue ? 1 : -1)
        : (aValue === bValue ? 0 : aValue ? -1 : 1);
    }

    // String comparison
    const aStr = String(aValue).toLowerCase();
    const bStr = String(bValue).toLowerCase();
    
    return sortDirection === 'asc' 
      ? aStr.localeCompare(bStr)
      : bStr.localeCompare(aStr);
  });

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

  const renderCell = (item: OptionItem, columnId: string, isFrozen: boolean = false) => {
    const isEditing = editingCell?.itemId === item.id && editingCell?.columnId === columnId;
    const column = columns.find(col => col.id === columnId);
    const value = item[columnId as keyof OptionItem];
    
    let displayValue = value;
    if (columnId === 'isPreferred') {
      displayValue = value ? 'Yes' : 'No';
    }

    const cellClass = cn(
      'px-3 py-0 h-14 border-r border-slate-200 relative group',
      column?.align === 'right' && 'text-right',
      column?.align === 'center' && 'text-center',
      isFrozen && 'sticky bg-white z-10 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]',
      isEditing && 'bg-purple-50 ring-2 ring-purple-500 ring-inset z-20',
      !isEditing && 'hover:bg-slate-50 cursor-pointer',
      column?.calculated && 'bg-slate-50 cursor-default'
    );

    const frozenStyles = isFrozen
      ? { left: columnId === 'optionId' ? '40px' : '160px' }
      : {};

    if (isEditing) {
      if (columnId === 'risk') {
        return (
          <td
            key={columnId}
            className={cellClass}
            style={{ width: column?.width, minWidth: column?.width, maxWidth: column?.width, ...frozenStyles }}
          >
            <select
              ref={inputRef as React.RefObject<HTMLSelectElement>}
              value={editValue}
              onChange={(e) => handleCellChange(e.target.value)}
              onBlur={handleCellBlur}
              className="w-full h-full px-2 bg-white border-0 outline-none text-xs"
            >
              {RISK_LEVELS.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </td>
        );
      } else if (columnId === 'confidence') {
        return (
          <td
            key={columnId}
            className={cellClass}
            style={{ width: column?.width, minWidth: column?.width, maxWidth: column?.width, ...frozenStyles }}
          >
            <select
              ref={inputRef as React.RefObject<HTMLSelectElement>}
              value={editValue}
              onChange={(e) => handleCellChange(e.target.value)}
              onBlur={handleCellBlur}
              className="w-full h-full px-2 bg-white border-0 outline-none text-xs"
            >
              {CONFIDENCE_LEVELS.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </td>
        );
      } else if (columnId === 'isPreferred') {
        return (
          <td
            key={columnId}
            className={cellClass}
            style={{ width: column?.width, minWidth: column?.width, maxWidth: column?.width, ...frozenStyles }}
          >
            <select
              ref={inputRef as React.RefObject<HTMLSelectElement>}
              value={editValue}
              onChange={(e) => handleCellChange(e.target.value)}
              onBlur={handleCellBlur}
              className="w-full h-full px-2 bg-white border-0 outline-none text-xs"
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </td>
        );
      } else if (columnId === 'scopeSummary') {
        return (
          <td
            key={columnId}
            className={cellClass}
            style={{ width: column?.width, minWidth: column?.width, maxWidth: column?.width, ...frozenStyles }}
          >
            <textarea
              ref={inputRef as React.RefObject<HTMLTextAreaElement>}
              value={editValue}
              onChange={(e) => handleCellChange(e.target.value)}
              onBlur={handleCellBlur}
              className="w-full h-full px-2 py-2 bg-white border-0 outline-none resize-none text-xs"
              rows={3}
            />
          </td>
        );
      } else {
        return (
          <td
            key={columnId}
            className={cellClass}
            style={{ width: column?.width, minWidth: column?.width, maxWidth: column?.width, ...frozenStyles }}
          >
            <input
              ref={inputRef as React.RefObject<HTMLInputElement>}
              type={columnId === 'timeToValueMonths' ? 'number' : 'text'}
              value={editValue}
              onChange={(e) => handleCellChange(e.target.value)}
              onBlur={handleCellBlur}
              className={cn(
                'w-full h-full px-2 bg-white border-0 outline-none text-xs',
                column?.align === 'right' && 'text-right'
              )}
            />
          </td>
        );
      }
    }

    return (
      <td
        key={columnId}
        className={cellClass}
        style={{ width: column?.width, minWidth: column?.width, maxWidth: column?.width, ...frozenStyles }}
        onClick={(e) => {
          e.stopPropagation();
          handleCellClick(item, columnId);
        }}
      >
        <div className="flex items-center gap-2 h-full">
          {columnId === 'risk' ? (
            <Badge className={cn('text-xs border', getRiskBadgeColor(String(value)))}>
              {String(value)}
            </Badge>
          ) : columnId === 'confidence' ? (
            <Badge className={cn('text-xs border', getConfidenceBadgeColor(String(value)))}>
              {String(value)}
            </Badge>
          ) : columnId === 'isPreferred' ? (
            <div 
              className="flex items-center justify-center w-full cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                handleTogglePreferred(item.id);
              }}
            >
              <Star 
                className={cn(
                  'h-5 w-5',
                  value ? 'fill-[#742774] text-[#742774]' : 'text-slate-300'
                )}
              />
            </div>
          ) : columnId === 'name' ? (
            <span className="text-xs truncate">
              {(() => {
                const optionNumber = item.optionId.match(/\d+/)?.[0] || '00';
                const paddedNumber = optionNumber.padStart(2, '0');
                return `Option ${paddedNumber} - ${displayValue || '—'}`;
              })()}
            </span>
          ) : (
            <span className="text-xs truncate">{String(displayValue || '—')}</span>
          )}
        </div>
      </td>
    );
  };

  const totalActiveFilters = 
    sidebarFilters.risks.length +
    sidebarFilters.confidence.length +
    sidebarFilters.preferred.length +
    sidebarFilters.timeToValueRanges.length +
    sidebarFilters.npvRanges.length +
    sidebarFilters.roiRanges.length +
    sidebarFilters.paybackRanges.length +
    sidebarFilters.investmentRanges.length +
    sidebarFilters.benefitRanges.length;

  return (
    <div className="flex h-full bg-gradient-to-br from-slate-50 to-white">
      {/* Filter Sidebar */}
      {showFilterSidebar && (
        <OptionsFilterSidebar
          options={options}
          activeFilters={sidebarFilters}
          onFilterChange={setSidebarFilters}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto p-6">
        {/* Card Container */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden" style={{ borderLeft: '4px solid #742774' }}>
          {/* Card Header */}
          <div className="px-6 py-4 border-b border-slate-200 bg-white">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                {/* Icon Badge */}
                <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                  <Sliders className="h-5 w-5 text-white" />
                </div>
                {/* Title & Description */}
                <div>
                  <h3 className="text-slate-900 font-semibold">Options Analysis</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Manage and compare project implementation options</p>
                </div>
              </div>
              {/* Count Badge */}
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs border-purple-200 bg-purple-50 text-purple-700">
                  {sortedAndFilteredOptions.length} option{sortedAndFilteredOptions.length !== 1 ? 's' : ''}
                </Badge>
              </div>
            </div>
          </div>

          {/* Toolbar Section */}
          <div className="px-6 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleAddOption}
                  size="sm"
                  className="h-8 text-xs"
                  style={{ backgroundColor: '#742774' }}
                >
                  <Plus className="h-3.5 w-3.5 mr-1.5" />
                  Add Option
                </Button>
                <Button
                  onClick={() => setShowFilterRow(!showFilterRow)}
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs border-slate-300"
                >
                  <Filter className="h-3.5 w-3.5 mr-1.5" />
                  {showFilterRow ? 'Hide' : 'Show'} Quick Filters
                </Button>
                <Button
                  onClick={() => setShowFilterSidebar(!showFilterSidebar)}
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs border-slate-300"
                >
                  {showFilterSidebar ? (
                    <PanelRightClose className="h-3.5 w-3.5 mr-1.5" />
                  ) : (
                    <PanelRight className="h-3.5 w-3.5 mr-1.5" />
                  )}
                  Filter Panel
                  {totalActiveFilters > 0 && (
                    <Badge className="ml-1.5 h-4 px-1 text-xs" style={{ backgroundColor: '#742774', color: 'white' }}>
                      {totalActiveFilters}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Grid Container */}
          <div className="bg-white">
            <div ref={gridRef} className="overflow-auto relative" style={{ maxHeight: 'calc(100vh - 400px)' }}>
              <table className="w-full border-collapse">
                <thead className="sticky top-0 z-30">
                  {/* Header Row */}
                  <tr className="border-b border-slate-300" style={{ background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}>
                    {/* Action column */}
                    <th
                      className="sticky left-0 z-40 border-r border-slate-300 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]"
                      style={{ width: '40px', minWidth: '40px', maxWidth: '40px', background: 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' }}
                    />
                    
                    {columns.map((column, index) => (
                      <th
                        key={column.id}
                        className={cn(
                          'px-3 py-3 border-r border-slate-300 cursor-pointer hover:bg-slate-200 transition-colors',
                          column.align === 'right' && 'text-right',
                          column.align === 'center' && 'text-center',
                          column.frozen && 'sticky z-40 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]'
                        )}
                        style={{
                          width: column.width,
                          minWidth: column.width,
                          maxWidth: column.width,
                          left: column.frozen ? (column.id === 'optionId' ? '40px' : '160px') : undefined,
                          background: column.frozen ? 'linear-gradient(to bottom, #f8f9fa, #f1f3f5)' : undefined,
                        }}
                        onClick={() => handleSort(column.id)}
                      >
                        <div className={cn(
                          "flex items-center gap-1.5",
                          column.align === 'right' && 'justify-end',
                          column.align === 'center' && 'justify-center'
                        )}>
                          <span className="text-xs font-semibold truncate" style={{ color: '#742774' }}>
                            {column.label}
                          </span>
                          {sortColumn === column.id ? (
                            sortDirection === 'asc' ? (
                              <ChevronUp className="h-3.5 w-3.5 text-[#742774]" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 text-[#742774]" />
                            )
                          ) : (
                            <ChevronsUpDown className="h-3.5 w-3.5 text-slate-400 opacity-0 group-hover:opacity-100" />
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>

                  {/* Filter Row */}
                  {showFilterRow && (
                    <tr className="bg-purple-50 border-b border-slate-200">
                      {/* Action column filter */}
                      <th
                        className="sticky left-0 z-40 bg-purple-50 border-r border-slate-200 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]"
                        style={{ width: '40px', minWidth: '40px', maxWidth: '40px' }}
                      />
                      
                      {columns.map((column) => (
                        <th
                          key={`filter-${column.id}`}
                          className={cn(
                            'px-2 py-1.5 border-r border-slate-200',
                            column.frozen && 'sticky bg-purple-50 z-40 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]'
                          )}
                          style={{
                            width: column.width,
                            minWidth: column.width,
                            maxWidth: column.width,
                            left: column.frozen ? (column.id === 'optionId' ? '40px' : '160px') : undefined,
                          }}
                        >
                          <input
                            type="text"
                            placeholder="Filter..."
                            value={columnFilters[column.id] || ''}
                            onChange={(e) => setColumnFilters({ ...columnFilters, [column.id]: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-purple-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                        </th>
                      ))}
                    </tr>
                  )}
                </thead>

                <tbody>
                  {sortedAndFilteredOptions.map((item, rowIndex) => (
                    <tr
                      key={item.id}
                      className={cn(
                        'border-b border-slate-200 hover:bg-purple-50/30 cursor-pointer transition-colors',
                        hoveredRow === item.id && 'bg-purple-50/30'
                      )}
                      onMouseEnter={() => setHoveredRow(item.id)}
                      onMouseLeave={() => setHoveredRow(null)}
                      onClick={(e) => handleRowClick(item, e)}
                    >
                      {/* Action column */}
                      <td
                        className={cn(
                          "sticky left-0 z-10 bg-white border-r border-slate-200 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)] transition-colors",
                          hoveredRow === item.id && 'bg-purple-50/30'
                        )}
                        style={{ width: '40px', minWidth: '40px', maxWidth: '40px' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-center h-14">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteOption(item.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 hover:bg-red-50 rounded p-1 transition-all"
                            title="Delete option"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-red-600" />
                          </button>
                        </div>
                      </td>

                      {/* Data columns */}
                      {columns.map((column, colIndex) => {
                        const cellElement = renderCell(item, column.id, column.frozen);
                        
                        // Add keyboard navigation
                        if (editingCell?.itemId === item.id && editingCell?.columnId === column.id) {
                          const existingProps = (cellElement as any).props;
                          const inputElement = (cellElement as any).props.children;
                          const inputProps = inputElement?.props || {};
                          
                          return React.cloneElement(cellElement as React.ReactElement, {
                            ...existingProps,
                            children: React.cloneElement(inputElement, {
                              ...inputProps,
                              onKeyDown: (e: React.KeyboardEvent) => {
                                if (inputProps.onKeyDown) inputProps.onKeyDown(e);
                                handleKeyDown(e, rowIndex, colIndex);
                              }
                            })
                          });
                        }
                        
                        return cellElement;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>

              {sortedAndFilteredOptions.length === 0 && (
                <div className="flex items-center justify-center h-64 text-slate-500 bg-white">
                  <div className="text-center">
                    <Sliders className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                    <p className="text-sm font-medium text-slate-600">No options found</p>
                    <p className="text-xs mt-1 text-slate-500">Click "Add Option" to create your first option</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Option Details Drawer */}
      <OptionDetailsDrawer
        option={selectedOption}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedOption(null);
        }}
        onSave={handleSaveOption}
      />
    </div>
  );
}
