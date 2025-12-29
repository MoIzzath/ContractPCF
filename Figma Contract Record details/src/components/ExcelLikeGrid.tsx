import { useState, useRef, useEffect } from 'react';
import { BusinessCase } from '../types/business-case';
import { ChevronDown, ChevronUp, Download, Pencil } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';
import { TriageStrip } from './TriageStrip';

interface ExcelLikeGridProps {
  businessCases: BusinessCase[];
  onUpdateBusinessCase: (updatedCase: BusinessCase) => void;
  onAddBusinessCase: () => void;
  onOpenFullScreen: (businessCase: BusinessCase) => void;
  searchTerm?: string;
  onTriageClick?: (triageType: string) => void;
  activeTriageFilter?: string | null;
  onExport?: () => void;
}

type EditingCell = {
  rowId: string;
  columnId: string;
} | null;

type SortConfig = {
  column: string;
  direction: 'asc' | 'desc';
} | null;

export function ExcelLikeGrid({
  businessCases,
  onUpdateBusinessCase,
  onAddBusinessCase,
  onOpenFullScreen,
  searchTerm = '',
  onTriageClick,
  activeTriageFilter,
  onExport
}: ExcelLikeGridProps) {
  const [editingCell, setEditingCell] = useState<EditingCell>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);
  const [selectedCell, setSelectedCell] = useState<{ rowId: string; columnId: string } | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{ rowId: string; columnId: string } | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(null);

  // Calculate cumulative totals
  const totals = {
    count: businessCases.length,
    totalInvestment: businessCases.reduce((sum, bc) => sum + (bc.capexTotal + bc.opexTotal), 0),
    totalCapex: businessCases.reduce((sum, bc) => sum + bc.capexTotal, 0),
    totalOpex: businessCases.reduce((sum, bc) => sum + bc.opexTotal, 0),
    totalNPV: businessCases.reduce((sum, bc) => sum + bc.npv, 0),
    totalBenefitPlanned: businessCases.reduce((sum, bc) => sum + bc.benefitPlannedTotal, 0),
    totalBenefitActual: businessCases.reduce((sum, bc) => sum + bc.benefitActualTotal, 0),
    avgROI: businessCases.length > 0 
      ? businessCases.reduce((sum, bc) => sum + bc.roiPercent, 0) / businessCases.length 
      : 0,
    avgPayback: businessCases.length > 0
      ? businessCases.reduce((sum, bc) => sum + bc.paybackMonths, 0) / businessCases.length
      : 0,
    // Year-specific investment totals
    investment2025: businessCases.reduce((sum, bc) => {
      if (!bc.financialLineItems) return sum;
      return sum + bc.financialLineItems.reduce((itemSum, item) => itemSum + (item.y1 || 0), 0);
    }, 0),
    investment2026: businessCases.reduce((sum, bc) => {
      if (!bc.financialLineItems) return sum;
      return sum + bc.financialLineItems.reduce((itemSum, item) => itemSum + (item.y2 || 0), 0);
    }, 0),
    investment2027: businessCases.reduce((sum, bc) => {
      if (!bc.financialLineItems) return sum;
      return sum + bc.financialLineItems.reduce((itemSum, item) => itemSum + (item.y3 || 0), 0);
    }, 0),
  };

  // Filter and sort
  const filteredCases = businessCases.filter(bc =>
    bc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (bc.sponsor || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (bc.lead || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedCases = [...filteredCases].sort((a, b) => {
    if (!sortConfig) return 0;

    const { column, direction } = sortConfig;
    let aVal: any = a[column as keyof BusinessCase];
    let bVal: any = b[column as keyof BusinessCase];

    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return direction === 'asc' ? aVal - bVal : bVal - aVal;
    }

    aVal = String(aVal).toLowerCase();
    bVal = String(bVal).toLowerCase();
    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (column: string) => {
    setSortConfig(prev => {
      if (prev?.column === column) {
        return prev.direction === 'asc'
          ? { column, direction: 'desc' }
          : null;
      }
      return { column, direction: 'asc' };
    });
  };

  const handleCellClick = (bc: BusinessCase, columnId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedCell({ rowId: bc.id, columnId });
    
    // Don't allow editing ID or actions columns
    if (columnId === 'id' || columnId === 'actions' || columnId === 'title' || columnId === 'totalInvestment') return;
    
    setEditingCell({ rowId: bc.id, columnId });
    setEditValue(String(bc[columnId as keyof BusinessCase] || ''));
  };

  const handleCellBlur = () => {
    if (editingCell) {
      const bc = businessCases.find(b => b.id === editingCell.rowId);
      if (bc) {
        const field = editingCell.columnId as keyof BusinessCase;
        let value: any = editValue;

        // Convert to appropriate type
        if (['capexTotal', 'opexTotal', 'npv', 'roiPercent', 'paybackMonths', 'benefitPlannedTotal', 'benefitActualTotal', 'estimatedEffort'].includes(field)) {
          value = parseFloat(editValue) || 0;
        }

        onUpdateBusinessCase({ ...bc, [field]: value });
      }
    }
    setEditingCell(null);
    setEditValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCellBlur();
    } else if (e.key === 'Escape') {
      setEditingCell(null);
      setEditValue('');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      handleCellBlur();
    }
  };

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

  // Check if column is editable
  const isEditableColumn = (columnId: string) => {
    return !['id', 'title', 'actions', 'totalInvestment'].includes(columnId);
  };

  const renderStatusBadge = (status: string) => {
    const statusColors: Record<string, string> = {
      'Initiating': 'bg-blue-100 text-blue-700 border-blue-200',
      'Planning': 'bg-purple-100 text-purple-700 border-purple-200',
      'Executing': 'bg-green-100 text-green-700 border-green-200',
      'Monitoring': 'bg-amber-100 text-amber-700 border-amber-200',
      'Closing': 'bg-slate-100 text-slate-700 border-slate-200',
      'Low': 'bg-green-100 text-green-700 border-green-200',
      'Medium': 'bg-amber-100 text-amber-700 border-amber-200',
      'High': 'bg-orange-100 text-orange-700 border-orange-200',
      'Critical': 'bg-red-100 text-red-700 border-red-200',
    };

    return (
      <span className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs border',
        statusColors[status] || 'bg-gray-100 text-gray-700 border-gray-200'
      )}>
        {status}
      </span>
    );
  };

  const renderCell = (bc: BusinessCase, columnId: string) => {
    const isEditing = editingCell?.rowId === bc.id && editingCell?.columnId === columnId;
    const isSelected = selectedCell?.rowId === bc.id && selectedCell?.columnId === columnId;
    const isHovered = hoveredCell?.rowId === bc.id && hoveredCell?.columnId === columnId;
    const value = bc[columnId as keyof BusinessCase];
    const editable = isEditableColumn(columnId);

    // Get width for specific columns
    const widthMap: Record<string, string> = {
      stage: '140px',
      lead: '180px',
      portfolio: '160px',
      totalInvestment: '140px',
      capexTotal: '120px',
      opexTotal: '120px',
      npv: '120px',
      roiPercent: '100px',
      paybackMonths: '100px',
      benefitPlannedTotal: '140px',
      benefitActualTotal: '140px',
      confidenceLevel: '110px',
      type: '120px',
    };

    const cellClass = cn(
      'px-3 py-2 border-r border-slate-200 relative group',
      editable && 'cursor-pointer hover:bg-blue-50/30',
      isSelected && !isEditing && 'bg-blue-50 ring-1 ring-inset ring-blue-300'
    );

    const cellStyle = {
      fontSize: '13px',
      width: widthMap[columnId] || 'auto',
      minWidth: widthMap[columnId] || 'auto',
    };

    if (isEditing) {
      // Render different input types based on column
      if (['stage', 'type', 'confidenceLevel', 'category', 'riskRating'].includes(columnId)) {
        const options: Record<string, string[]> = {
          stage: ['Initiating', 'Planning', 'Executing', 'Monitoring', 'Closing'],
          type: ['Infrastructure', 'Platform', 'Application', 'Process', 'Service'],
          confidenceLevel: ['Low', 'Medium', 'High'],
          category: ['Standard', 'Substantial', 'Major'],
          riskRating: ['Low', 'Medium', 'High', 'Critical'],
        };

        return (
          <td className={cellClass} style={cellStyle}>
            <select
              ref={inputRef as any}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleCellBlur}
              onKeyDown={handleKeyDown}
              className="w-full h-full bg-white border border-blue-400 rounded px-1 outline-none focus:ring-2 focus:ring-blue-500"
              style={{ fontSize: '13px' }}
            >
              {options[columnId]?.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </td>
        );
      }

      return (
        <td className={cellClass} style={cellStyle}>
          <input
            ref={inputRef as any}
            type={['capexTotal', 'opexTotal', 'npv', 'roiPercent', 'paybackMonths', 'benefitPlannedTotal', 'benefitActualTotal', 'estimatedEffort'].includes(columnId) ? 'number' : 'text'}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleCellBlur}
            onKeyDown={handleKeyDown}
            className="w-full h-full bg-white border border-blue-400 rounded px-1 outline-none focus:ring-2 focus:ring-blue-500"
            style={{ fontSize: '13px' }}
          />
        </td>
      );
    }

    // Display mode
    let displayValue: any = value;

    if (['capexTotal', 'opexTotal', 'npv', 'benefitPlannedTotal', 'benefitActualTotal'].includes(columnId)) {
      displayValue = formatCurrency(Number(value) || 0);
    } else if (columnId === 'roiPercent') {
      displayValue = `${Number(value || 0).toFixed(1)}%`;
    } else if (columnId === 'paybackMonths') {
      displayValue = `${Number(value || 0)} mo`;
    } else if (columnId === 'totalInvestment') {
      displayValue = formatCurrency((bc.capexTotal + bc.opexTotal));
    } else if (['stage', 'confidenceLevel', 'riskRating'].includes(columnId) && value) {
      return (
        <td 
          className={cellClass}
          style={cellStyle}
          onClick={(e) => handleCellClick(bc, columnId, e)}
          onMouseEnter={() => setHoveredCell({ rowId: bc.id, columnId })}
          onMouseLeave={() => setHoveredCell(null)}
        >
          <div className="flex items-center justify-between">
            {renderStatusBadge(String(value))}
            {editable && isHovered && (
              <Pencil className="h-3 w-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
        </td>
      );
    }

    return (
      <td
        className={cellClass}
        style={cellStyle}
        onClick={(e) => handleCellClick(bc, columnId, e)}
        onMouseEnter={() => setHoveredCell({ rowId: bc.id, columnId })}
        onMouseLeave={() => setHoveredCell(null)}
      >
        <div className="flex items-center justify-between">
          <span>{displayValue || '—'}</span>
          {editable && isHovered && (
            <Pencil className="h-3 w-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
      </td>
    );
  };

  const renderHeaderCell = (columnId: string, label: string, width?: string) => {
    const isSorted = sortConfig?.column === columnId;
    const sortDirection = sortConfig?.direction;

    return (
      <th
        className="px-3 py-2 border-r border-slate-300 bg-slate-50 cursor-pointer hover:bg-slate-100 select-none sticky top-0 z-10"
        style={{ 
          fontSize: '12px', 
          fontWeight: 600,
          width: width || 'auto',
          minWidth: width || 'auto'
        }}
        onClick={() => handleSort(columnId)}
      >
        <div className="flex items-center justify-between gap-1">
          <span className="text-slate-700">{label}</span>
          {isSorted && (
            sortDirection === 'asc' ? (
              <ChevronUp className="h-3 w-3 text-slate-600" />
            ) : (
              <ChevronDown className="h-3 w-3 text-slate-600" />
            )
          )}
        </div>
      </th>
    );
  };

  const handleExport = () => {
    const csv = [
      ['BC-ID', 'Title', 'Stage', 'Owner', 'Investment', 'NPV', 'ROI%', 'Payback', 'Benefit Plan', 'Benefit Actual'],
      ...sortedCases.map(bc => [
        bc.id,
        bc.title,
        bc.stage,
        bc.lead || '',
        bc.capexTotal + bc.opexTotal,
        bc.npv,
        bc.roiPercent,
        bc.paybackMonths,
        bc.benefitPlannedTotal,
        bc.benefitActualTotal,
      ])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `business-cases-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="h-full flex flex-col">
      {/* Triage Strip */}
      {onTriageClick && (
        <div className="border-b border-slate-200 bg-white">
          <TriageStrip
            businessCases={businessCases}
            onTriageClick={onTriageClick}
            activeTriageFilter={activeTriageFilter || null}
          />
        </div>
      )}

      {/* Scrollable Table Container */}
      <div className="flex-1 overflow-auto min-h-0">
        <div className="inline-block min-w-full">
          <table className="w-full border-collapse" style={{ fontSize: '13px' }}>
            <thead>
              <tr className="border-b-2 border-slate-300">
                {renderHeaderCell('id', 'BC-ID', '200px')}
                {renderHeaderCell('title', 'Title', '300px')}
                {renderHeaderCell('stage', 'Stage', '140px')}
                {renderHeaderCell('lead', 'Owner', '180px')}
                {renderHeaderCell('portfolio', 'Portfolio', '160px')}
                {renderHeaderCell('totalInvestment', 'Investment', '140px')}
                {renderHeaderCell('capexTotal', 'Capital', '120px')}
                {renderHeaderCell('opexTotal', 'Operating', '120px')}
                {renderHeaderCell('npv', 'NPV', '120px')}
                {renderHeaderCell('roiPercent', 'ROI %', '100px')}
                {renderHeaderCell('paybackMonths', 'Payback', '100px')}
                {renderHeaderCell('benefitPlannedTotal', 'Benefit Plan', '140px')}
                {renderHeaderCell('benefitActualTotal', 'Benefit Actual', '140px')}
                {renderHeaderCell('confidenceLevel', 'Confidence', '110px')}
                {renderHeaderCell('type', 'Type', '120px')}
              </tr>
            </thead>
            <tbody>
              {sortedCases.map((bc, idx) => (
                <tr
                  key={bc.id}
                  onClick={() => onOpenFullScreen(bc)}
                  className={cn(
                    'border-b border-slate-200 cursor-pointer transition-colors hover:bg-slate-50'
                  )}
                >
                  <td
                    className="px-3 py-2 border-r border-slate-200"
                    style={{ fontSize: '12px', width: '200px', minWidth: '200px' }}
                  >
                    <span className="text-blue-600 font-mono">{bc.id}</span>
                  </td>
                  <td
                    className="px-3 py-2 border-r border-slate-200"
                    style={{ fontSize: '13px', width: '300px', minWidth: '300px' }}
                  >
                    <span className="text-slate-900">{bc.title}</span>
                  </td>
                  {renderCell(bc, 'stage')}
                  {renderCell(bc, 'lead')}
                  {renderCell(bc, 'portfolio')}
                  {renderCell(bc, 'totalInvestment')}
                  {renderCell(bc, 'capexTotal')}
                  {renderCell(bc, 'opexTotal')}
                  {renderCell(bc, 'npv')}
                  {renderCell(bc, 'roiPercent')}
                  {renderCell(bc, 'paybackMonths')}
                  {renderCell(bc, 'benefitPlannedTotal')}
                  {renderCell(bc, 'benefitActualTotal')}
                  {renderCell(bc, 'confidenceLevel')}
                  {renderCell(bc, 'type')}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Totals */}
      <div className="border-t-2 border-slate-300 px-4 py-3 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-6 text-xs">
          <div>
            <span className="text-slate-600">Capital: </span>
            <span className="text-slate-900">{formatCurrency(totals.totalCapex)}</span>
          </div>
          <div>
            <span className="text-slate-600">Operating: </span>
            <span className="text-slate-900">{formatCurrency(totals.totalOpex)}</span>
          </div>
          <div>
            <span className="text-slate-600">Total Investment: </span>
            <span className="text-slate-900">{formatCurrency(totals.totalInvestment)}</span>
          </div>
          <div>
            <span className="text-slate-600">Total NPV: </span>
            <span className="text-slate-900">{formatCurrency(totals.totalNPV)}</span>
          </div>
        </div>
        <div className="text-xs text-slate-500">
          Hover editable cells to see <Pencil className="inline h-3 w-3" /> edit icon
        </div>
      </div>
    </div>
  );
}