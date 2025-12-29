import { useMemo } from 'react';
import { Requirement } from '../types/requirements';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from './ui/utils';
import { AlertTriangle } from 'lucide-react';

interface BoardViewProps {
  requirements: Requirement[];
  onSelectRequirement: (req: Requirement) => void;
  selectedRequirement: Requirement | null;
}

const statusColumns = [
  { id: 'Draft', label: 'Draft', color: 'bg-slate-100 border-slate-300' },
  { id: 'In Review', label: 'In Review', color: 'bg-yellow-100 border-yellow-300' },
  { id: 'Approved', label: 'Approved', color: 'bg-green-100 border-green-300' },
  { id: 'Deprecated', label: 'Deprecated', color: 'bg-gray-100 border-gray-300' }
];

const typeColors: Record<string, string> = {
  'Stakeholder': 'bg-purple-500',
  'Functional': 'bg-blue-500',
  'Non-Functional': 'bg-orange-500',
  'Interface': 'bg-cyan-500'
};

export function BoardView({ requirements, onSelectRequirement, selectedRequirement }: BoardViewProps) {
  const groupedRequirements = useMemo(() => {
    const grouped: Record<string, Requirement[]> = {};
    statusColumns.forEach(col => {
      grouped[col.id] = requirements.filter(req => req.status === col.id);
    });
    return grouped;
  }, [requirements]);

  return (
    <div className="flex gap-4 h-[calc(100vh-240px)] overflow-x-auto pb-4">
      {statusColumns.map((column) => {
        const columnReqs = groupedRequirements[column.id] || [];
        
        return (
          <div
            key={column.id}
            className="flex-shrink-0 w-80 flex flex-col"
          >
            {/* Column Header */}
            <div className={cn(
              "rounded-t-xl border-2 p-4",
              column.color
            )}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm">{column.label}</h3>
                <Badge variant="secondary" className="text-xs">
                  {columnReqs.length}
                </Badge>
              </div>
            </div>

            {/* Column Content */}
            <div className="flex-1 bg-white border-x-2 border-b-2 border-slate-200 rounded-b-xl p-3 overflow-y-auto space-y-3">
              {columnReqs.map((req) => (
                <div
                  key={req.id}
                  onClick={() => onSelectRequirement(req)}
                  className={cn(
                    "bg-white border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md group",
                    selectedRequirement?.id === req.id
                      ? 'shadow-lg'
                      : 'border-slate-200'
                  )}
                  style={selectedRequirement?.id === req.id ? { borderColor: '#742774' } : {}}
                >
                  {/* Card Header */}
                  <div className="flex items-start gap-2 mb-3">
                    <div className={cn(
                      "h-1.5 w-1.5 rounded-full mt-2",
                      typeColors[req.type] || 'bg-slate-400'
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs mb-1 font-mono" style={{ color: '#742774' }}>
                        {req.id}
                      </p>
                      <h4 className="text-sm line-clamp-2 transition-colors">
                        {req.title}
                      </h4>
                    </div>
                  </div>

                  {/* Module */}
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {req.module}
                    </Badge>
                  </div>

                  {/* Metadata */}
                  <div className="space-y-2 text-xs text-slate-600">
                    {req.owner && (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-xs" style={{ backgroundColor: '#F3E5F3', color: '#742774' }}>
                            {req.owner.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="truncate">{req.owner}</span>
                      </div>
                    )}
                    
                    {req.release && (
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400">Release:</span>
                        <span>{req.release}</span>
                      </div>
                    )}

                    {req.complexity && (
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400">Complexity:</span>
                        <span>{req.complexity}</span>
                      </div>
                    )}
                  </div>

                  {/* Risk Score */}
                  {req.riskScore !== undefined && req.riskScore > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
                      <AlertTriangle className="h-3 w-3 text-orange-500" />
                      <span className="text-xs text-slate-600">
                        Risk: {req.riskScore}
                      </span>
                    </div>
                  )}

                  {/* Tags */}
                  {req.tags && req.tags.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1">
                      {req.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                      {req.tags.length > 3 && (
                        <span className="text-xs px-2 py-0.5 text-slate-400">
                          +{req.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
              
              {columnReqs.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-sm">
                  No requirements
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
