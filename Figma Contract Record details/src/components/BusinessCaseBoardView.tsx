import { useMemo } from 'react';
import { BusinessCase } from '../types/business-case';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from './ui/utils';
import { DollarSign, Calendar, TrendingUp } from 'lucide-react';

interface BusinessCaseBoardViewProps {
  businessCases: BusinessCase[];
  onSelectBusinessCase: (bc: BusinessCase) => void;
  selectedBusinessCase: BusinessCase | null;
}

const categoryColumns = [
  { id: 'Standard', label: 'Standard', color: 'bg-green-100 border-green-300', description: 'Low complexity, minimal risk' },
  { id: 'Substantial', label: 'Substantial', color: 'bg-orange-100 border-orange-300', description: 'Medium complexity and impact' },
  { id: 'Major', label: 'Major', color: 'bg-red-100 border-red-300', description: 'High complexity, strategic importance' }
];

const stageColors: Record<string, string> = {
  'Idea': 'bg-purple-100 text-purple-700',
  'Initiate': 'bg-blue-100 text-blue-700',
  'Assess': 'bg-yellow-100 text-yellow-700',
  'Decide': 'bg-orange-100 text-orange-700',
  'Post-Review': 'bg-green-100 text-green-700',
};

const statusColors: Record<string, string> = {
  'Draft': 'bg-slate-100 text-slate-700',
  'In Review': 'bg-yellow-100 text-yellow-700',
  'Approved': 'bg-green-100 text-green-700',
  'On Hold': 'bg-orange-100 text-orange-700',
  'Rejected': 'bg-red-100 text-red-700',
  'Closed': 'bg-blue-100 text-blue-700',
};

export function BusinessCaseBoardView({ businessCases, onSelectBusinessCase, selectedBusinessCase }: BusinessCaseBoardViewProps) {
  const groupedBusinessCases = useMemo(() => {
    const grouped: Record<string, BusinessCase[]> = {};
    categoryColumns.forEach(col => {
      grouped[col.id] = businessCases.filter(bc => bc.category === col.id);
    });
    return grouped;
  }, [businessCases]);

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount}`;
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-280px)] overflow-x-auto pb-4">
      {categoryColumns.map((column) => {
        const columnCases = groupedBusinessCases[column.id] || [];
        const totalInvestment = columnCases.reduce((sum, bc) => sum + (bc.capexTotal + bc.opexTotal), 0);
        
        return (
          <div
            key={column.id}
            className="flex-shrink-0 w-96 flex flex-col"
          >
            {/* Column Header */}
            <div className={cn(
              "rounded-t-xl border-2 p-4",
              column.color
            )}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-base font-medium">{column.label}</h3>
                  <p className="text-xs text-slate-600 mt-0.5">{column.description}</p>
                </div>
                <Badge variant="secondary" className="text-sm">
                  {columnCases.length}
                </Badge>
              </div>
              {totalInvestment > 0 && (
                <div className="mt-2 pt-2 border-t border-slate-300">
                  <p className="text-xs text-slate-600">Total Investment</p>
                  <p className="font-medium">{formatCurrency(totalInvestment)}</p>
                </div>
              )}
            </div>

            {/* Column Content */}
            <div className="flex-1 bg-white border-x-2 border-b-2 border-slate-200 rounded-b-xl p-3 overflow-y-auto space-y-3">
              {columnCases.map((bc) => {
                const totalInvestment = bc.capexTotal + bc.opexTotal;
                
                return (
                  <div
                    key={bc.id}
                    onClick={() => onSelectBusinessCase(bc)}
                    className={cn(
                      "bg-white border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md group",
                      selectedBusinessCase?.id === bc.id
                        ? 'shadow-lg'
                        : 'border-slate-200'
                    )}
                    style={selectedBusinessCase?.id === bc.id ? { borderColor: '#742774' } : {}}
                  >
                    {/* Card Header */}
                    <div className="mb-3">
                      <p className="text-xs mb-1 font-mono" style={{ color: '#742774' }}>
                        {bc.id}
                      </p>
                      <h4 className="text-sm line-clamp-2 transition-colors font-medium">
                        {bc.title}
                      </h4>
                    </div>

                    {/* Status and Stage */}
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <Badge variant="outline" className={cn('text-xs', statusColors[bc.status])}>
                        {bc.status}
                      </Badge>
                      <Badge variant="outline" className={cn('text-xs', stageColors[bc.stage])}>
                        {bc.stage}
                      </Badge>
                    </div>

                    {/* Portfolio/Program */}
                    {bc.portfolio && (
                      <div className="mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {bc.portfolio}
                        </Badge>
                      </div>
                    )}

                    {/* Key Metrics */}
                    <div className="space-y-2 text-xs">
                      {totalInvestment > 0 && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <DollarSign className="h-3.5 w-3.5" />
                          <span>{formatCurrency(totalInvestment)}</span>
                        </div>
                      )}
                      
                      {bc.plannedStartDate && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{new Date(bc.plannedStartDate).toLocaleDateString('en-AU', { month: 'short', year: 'numeric' })}</span>
                        </div>
                      )}

                      {bc.roiPercent > 0 && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <TrendingUp className="h-3.5 w-3.5" />
                          <span>ROI: {bc.roiPercent.toFixed(1)}%</span>
                        </div>
                      )}
                    </div>

                    {/* Owner */}
                    {bc.sponsor && (
                      <div className="mt-3 pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarFallback className="text-xs" style={{ backgroundColor: '#F3E5F3', color: '#742774' }}>
                              {bc.sponsor.split(' ').map(n => n[0]).join('').substring(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="truncate text-xs text-slate-600">{bc.sponsor}</span>
                        </div>
                      </div>
                    )}

                    {/* Tags */}
                    {bc.tags && bc.tags.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1">
                        {bc.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                        {bc.tags.length > 3 && (
                          <span className="text-xs px-2 py-0.5 text-slate-400">
                            +{bc.tags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              
              {columnCases.length === 0 && (
                <div className="text-center py-12 text-slate-400 text-sm">
                  <p>No {column.label.toLowerCase()} cases</p>
                  <p className="text-xs mt-1">Drag cases here or create new ones</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
