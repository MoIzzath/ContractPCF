import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AlertTriangle, AlertCircle, Lightbulb, Sparkles, X } from 'lucide-react';
import { useState } from 'react';

interface QualityIssue {
  id: string;
  requirementId: string;
  type: 'error' | 'warning' | 'suggestion';
  category: string;
  issue: string;
  suggestion: string;
}

interface AIQualityCheckModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  issues: QualityIssue[];
  onApplyFix: (issueId: string) => void;
  onViewRequirement: (requirementId: string) => void;
  onDismiss: (issueId: string) => void;
}

export function AIQualityCheckModal({
  open,
  onOpenChange,
  issues,
  onApplyFix,
  onViewRequirement,
  onDismiss
}: AIQualityCheckModalProps) {
  const errors = issues.filter(i => i.type === 'error');
  const warnings = issues.filter(i => i.type === 'warning');
  const suggestions = issues.filter(i => i.type === 'suggestion');

  const getIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      case 'suggestion':
        return <Lightbulb className="h-5 w-5 text-blue-500" />;
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-500" />
              AI Quality Check Results
            </DialogTitle>
          </div>
        </DialogHeader>

        {/* Summary Stats */}
        <div className="flex items-center justify-center gap-12 py-4 border-y">
          <div className="text-center">
            <div className="text-3xl mb-1">{errors.length}</div>
            <div className="text-xs text-slate-500">Errors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">{warnings.length}</div>
            <div className="text-xs text-slate-500">Warnings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">{suggestions.length}</div>
            <div className="text-xs text-slate-500">Suggestions</div>
          </div>
        </div>

        {/* Issues List */}
        <div className="flex-1 overflow-y-auto space-y-3 py-4">
          {issues.map((issue) => (
            <div
              key={issue.id}
              className="border rounded-lg p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{getIcon(issue.type)}</div>
                <div className="flex-1 space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-slate-600">
                          {issue.requirementId}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {issue.category}
                        </Badge>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Issue: </span>
                        {issue.issue}
                      </div>
                    </div>
                  </div>

                  {/* Suggestion */}
                  <div className="bg-purple-50 border border-purple-200 rounded p-3">
                    <div className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <div className="font-medium text-purple-900 mb-1">
                          Suggestion:
                        </div>
                        <div className="text-purple-800">{issue.suggestion}</div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => onApplyFix(issue.id)}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      Apply Fix
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onViewRequirement(issue.requirementId)}
                    >
                      View Requirement
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDismiss(issue.id)}
                    >
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {issues.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <Sparkles className="h-12 w-12 mx-auto mb-3 text-slate-300" />
            <div className="text-lg mb-1">No issues found</div>
            <div className="text-sm">All requirements look good!</div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
