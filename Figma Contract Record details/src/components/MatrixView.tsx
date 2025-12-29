import { useMemo } from 'react';
import { Requirement } from '../types/requirements';
import { testCases, riskItems } from '../data/test-cases';
import { Check, X, AlertTriangle } from 'lucide-react';
import { cn } from './ui/utils';
import { Badge } from './ui/badge';

interface MatrixViewProps {
  requirements: Requirement[];
}

export function MatrixView({ requirements }: MatrixViewProps) {
  const coverageStats = useMemo(() => {
    const totalReqs = requirements.length;
    const coveredReqs = new Set<string>();
    
    testCases.forEach(tc => {
      tc.linkedRequirements.forEach(reqId => coveredReqs.add(reqId));
    });
    
    const coveragePercent = totalReqs > 0 
      ? Math.round((coveredReqs.size / totalReqs) * 100) 
      : 0;
    
    let coverageLevel = '≥80% coverage';
    let levelColor = 'text-green-600';
    
    if (coveragePercent < 50) {
      coverageLevel = '<50% coverage';
      levelColor = 'text-red-600';
    } else if (coveragePercent < 80) {
      coverageLevel = '50-79% coverage';
      levelColor = 'text-orange-600';
    }
    
    return { coveragePercent, coverageLevel, levelColor };
  }, [requirements]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg mb-2" style={{ color: '#742774' }}>Traceability Matrix</h2>
        <p className="text-sm text-slate-600 mb-4">
          Shows relationships between requirements and test cases/risks
        </p>
        
        {/* Coverage Indicators */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span className={coverageStats.levelColor}>≥80% coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-orange-500" />
            <span className="text-orange-600">50-79% coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <span className="text-red-600">&lt;50% coverage</span>
          </div>
        </div>
      </div>

      {/* Requirements × Test Cases Matrix */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200" style={{ backgroundColor: '#F3E5F3' }}>
          <h3 className="text-sm" style={{ color: '#742774' }}>Requirements × Test Cases</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left p-4 sticky left-0 bg-slate-50 z-10 min-w-[280px]">
                  Requirement
                </th>
                {testCases.map((tc) => (
                  <th key={tc.id} className="text-center p-4 min-w-[140px]">
                    <div className="text-xs font-mono mb-1" style={{ color: '#742774' }}>
                      {tc.id}
                    </div>
                    <div className="text-xs text-slate-600 line-clamp-2">
                      {tc.title}
                    </div>
                  </th>
                ))}
                <th className="text-center p-4 min-w-[100px] bg-slate-100">
                  Coverage
                </th>
              </tr>
            </thead>
            <tbody>
              {requirements.slice(0, 15).map((req, idx) => {
                const linkedTests = testCases.filter(tc => 
                  tc.linkedRequirements.includes(req.id)
                );
                const coverageCount = linkedTests.length;
                const coveragePercent = testCases.length > 0
                  ? Math.round((coverageCount / testCases.length) * 100)
                  : 0;
                
                let coverageColor = 'text-red-600';
                let coverageBg = 'bg-red-50';
                if (coveragePercent >= 80) {
                  coverageColor = 'text-green-600';
                  coverageBg = 'bg-green-50';
                } else if (coveragePercent >= 50) {
                  coverageColor = 'text-orange-600';
                  coverageBg = 'bg-orange-50';
                }

                return (
                  <tr
                    key={req.id}
                    className={cn(
                      'border-b border-slate-100 hover:bg-purple-50/50 transition-colors',
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                    )}
                  >
                    <td className="p-4 sticky left-0 bg-inherit z-10">
                      <div className="text-xs font-mono text-purple-600 mb-1">
                        {req.id}
                      </div>
                      <div className="text-sm line-clamp-2">
                        {req.title}
                      </div>
                    </td>
                    {testCases.map((tc) => {
                      const isLinked = tc.linkedRequirements.includes(req.id);
                      return (
                        <td key={tc.id} className="p-4 text-center">
                          {isLinked ? (
                            <div className="flex justify-center">
                              <div className="h-6 w-6 rounded-md bg-green-100 flex items-center justify-center">
                                <Check className="h-4 w-4 text-green-600" />
                              </div>
                            </div>
                          ) : (
                            <div className="flex justify-center">
                              <div className="h-6 w-6 rounded-md bg-slate-50 flex items-center justify-center">
                                <X className="h-3 w-3 text-slate-300" />
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                    <td className={cn('p-4 text-center', coverageBg)}>
                      <span className={cn('text-sm', coverageColor)}>
                        {coverageCount}/{testCases.length}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Requirements × Risks Matrix */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200" style={{ backgroundColor: '#F3E5F3' }}>
          <h3 className="text-sm" style={{ color: '#742774' }}>Requirements × Risks</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left p-4 sticky left-0 bg-slate-50 z-10 min-w-[280px]">
                  Requirement
                </th>
                {riskItems.map((risk) => (
                  <th key={risk.id} className="text-center p-4 min-w-[160px]">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="text-xs font-mono text-purple-600">
                        {risk.id}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-xs',
                          risk.severity === 'High' && 'border-red-500 text-red-700 bg-red-50',
                          risk.severity === 'Medium' && 'border-orange-500 text-orange-700 bg-orange-50',
                          risk.severity === 'Low' && 'border-yellow-500 text-yellow-700 bg-yellow-50'
                        )}
                      >
                        {risk.severity}
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-600 line-clamp-2">
                      {risk.title}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {requirements.slice(0, 15).map((req, idx) => {
                const linkedRisks = riskItems.filter(risk => 
                  risk.linkedRequirements.includes(req.id)
                );

                return (
                  <tr
                    key={req.id}
                    className={cn(
                      'border-b border-slate-100 hover:bg-purple-50/50 transition-colors',
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                    )}
                  >
                    <td className="p-4 sticky left-0 bg-inherit z-10">
                      <div className="text-xs font-mono text-purple-600 mb-1">
                        {req.id}
                      </div>
                      <div className="text-sm line-clamp-2">
                        {req.title}
                      </div>
                    </td>
                    {riskItems.map((risk) => {
                      const isLinked = risk.linkedRequirements.includes(req.id);
                      return (
                        <td key={risk.id} className="p-4 text-center">
                          {isLinked ? (
                            <div className="flex justify-center">
                              <div className={cn(
                                "h-6 w-6 rounded-md flex items-center justify-center",
                                risk.severity === 'High' && 'bg-red-100',
                                risk.severity === 'Medium' && 'bg-orange-100',
                                risk.severity === 'Low' && 'bg-yellow-100'
                              )}>
                                <AlertTriangle className={cn(
                                  "h-4 w-4",
                                  risk.severity === 'High' && 'text-red-600',
                                  risk.severity === 'Medium' && 'text-orange-600',
                                  risk.severity === 'Low' && 'text-yellow-600'
                                )} />
                              </div>
                            </div>
                          ) : (
                            <div className="flex justify-center">
                              <div className="h-6 w-6 rounded-md bg-slate-50 flex items-center justify-center">
                                <X className="h-3 w-3 text-slate-300" />
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
