import { useState } from 'react';
import { AuditLogEntry, FieldChange } from '../types/audit-history';
import { BusinessCase } from '../types/business-case';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { 
  History, 
  RotateCcw, 
  User, 
  Clock, 
  FileText, 
  ChevronDown, 
  ChevronRight,
  AlertCircle,
  Check
} from 'lucide-react';
import { cn } from './ui/utils';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';

interface AuditHistoryPanelProps {
  businessCase: BusinessCase | null;
  auditLogs: AuditLogEntry[];
  isOpen: boolean;
  onClose: () => void;
  onRestore: (snapshot: BusinessCase) => void;
}

export function AuditHistoryPanel({ 
  businessCase, 
  auditLogs, 
  isOpen, 
  onClose,
  onRestore 
}: AuditHistoryPanelProps) {
  const [expandedEntries, setExpandedEntries] = useState<Set<string>>(new Set());
  const [restoreDialogOpen, setRestoreDialogOpen] = useState(false);
  const [selectedSnapshot, setSelectedSnapshot] = useState<BusinessCase | null>(null);

  // Filter logs for current business case, or show all if no specific case selected
  const relevantLogs = businessCase
    ? auditLogs.filter(log => log.businessCaseId === businessCase.id).sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    : auditLogs.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );

  const toggleExpanded = (entryId: string) => {
    const newExpanded = new Set(expandedEntries);
    if (newExpanded.has(entryId)) {
      newExpanded.delete(entryId);
    } else {
      newExpanded.add(entryId);
    }
    setExpandedEntries(newExpanded);
  };

  const handleRestoreClick = (snapshot: BusinessCase) => {
    setSelectedSnapshot(snapshot);
    setRestoreDialogOpen(true);
  };

  const handleConfirmRestore = () => {
    if (selectedSnapshot) {
      onRestore(selectedSnapshot);
      setRestoreDialogOpen(false);
      setSelectedSnapshot(null);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-AU', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'created':
        return <Badge className="bg-green-100 text-green-800 border-green-300 text-xs">Created</Badge>;
      case 'updated':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-300 text-xs">Updated</Badge>;
      case 'restored':
        return <Badge className="bg-purple-100 text-purple-800 border-purple-300 text-xs">Restored</Badge>;
      case 'deleted':
        return <Badge className="bg-red-100 text-red-800 border-red-300 text-xs">Deleted</Badge>;
      default:
        return <Badge variant="outline" className="text-xs">{action}</Badge>;
    }
  };

  const getDetailedChanges = (entry: AuditLogEntry): FieldChange[] => {
    if (!entry.previousSnapshot || !entry.snapshot) return [];

    const changes: FieldChange[] = [];
    const prev = entry.previousSnapshot;
    const curr = entry.snapshot;

    // General fields
    if (prev.title !== curr.title) {
      changes.push({
        field: 'title',
        fieldLabel: 'Title',
        oldValue: prev.title,
        newValue: curr.title,
        section: 'General'
      });
    }

    if (prev.status !== curr.status) {
      changes.push({
        field: 'status',
        fieldLabel: 'Status',
        oldValue: prev.status,
        newValue: curr.status,
        section: 'General'
      });
    }

    if (prev.stage !== curr.stage) {
      changes.push({
        field: 'stage',
        fieldLabel: 'Stage',
        oldValue: prev.stage,
        newValue: curr.stage,
        section: 'General'
      });
    }

    if (prev.priority !== curr.priority) {
      changes.push({
        field: 'priority',
        fieldLabel: 'Project Categorisation',
        oldValue: prev.priority,
        newValue: curr.priority,
        section: 'General'
      });
    }

    if (prev.sponsor !== curr.sponsor) {
      changes.push({
        field: 'sponsor',
        fieldLabel: 'Sponsor',
        oldValue: prev.sponsor,
        newValue: curr.sponsor,
        section: 'General'
      });
    }

    if (prev.lead !== curr.lead) {
      changes.push({
        field: 'lead',
        fieldLabel: 'Lead',
        oldValue: prev.lead,
        newValue: curr.lead,
        section: 'General'
      });
    }

    // Financial changes
    if (prev.capexTotal !== curr.capexTotal) {
      changes.push({
        field: 'capexTotal',
        fieldLabel: 'Total CAPEX',
        oldValue: `$${prev.capexTotal.toLocaleString()}`,
        newValue: `$${curr.capexTotal.toLocaleString()}`,
        section: 'Financials'
      });
    }

    if (prev.opexTotal !== curr.opexTotal) {
      changes.push({
        field: 'opexTotal',
        fieldLabel: 'Total OPEX',
        oldValue: `$${prev.opexTotal.toLocaleString()}`,
        newValue: `$${curr.opexTotal.toLocaleString()}`,
        section: 'Financials'
      });
    }

    if (prev.benefitPlannedTotal !== curr.benefitPlannedTotal) {
      changes.push({
        field: 'benefitPlannedTotal',
        fieldLabel: 'Total Benefits',
        oldValue: `$${prev.benefitPlannedTotal.toLocaleString()}`,
        newValue: `$${curr.benefitPlannedTotal.toLocaleString()}`,
        section: 'Financials'
      });
    }

    // Options
    if (prev.options && curr.options && prev.options.length !== curr.options.length) {
      changes.push({
        field: 'options',
        fieldLabel: 'Options Count',
        oldValue: `${prev.options.length} option(s)`,
        newValue: `${curr.options.length} option(s)`,
        section: 'Options'
      });
    }

    // Benefits
    if (prev.benefitLineItems && curr.benefitLineItems && prev.benefitLineItems.length !== curr.benefitLineItems.length) {
      changes.push({
        field: 'benefitLineItems',
        fieldLabel: 'Benefit Items Count',
        oldValue: `${prev.benefitLineItems.length} item(s)`,
        newValue: `${curr.benefitLineItems.length} item(s)`,
        section: 'Benefits'
      });
    }

    return changes;
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent className="w-[500px] sm:w-[600px] p-0 flex flex-col" style={{ borderLeft: '3px solid #742774' }}>
          {/* Header */}
          <SheetHeader className="px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-purple-50 to-white">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                <History className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <SheetTitle className="text-slate-900">Change History</SheetTitle>
                
                {/* Enhanced metadata section */}
                <div className="mt-2 space-y-2">
                  {/* Primary stats row */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge 
                      variant="outline" 
                      className="bg-purple-50 border-purple-200 text-purple-700 text-xs font-semibold px-2 py-0.5"
                    >
                      <FileText className="h-3 w-3 mr-1" />
                      {relevantLogs.length} {relevantLogs.length === 1 ? 'Change' : 'Changes'}
                    </Badge>
                    
                    <Badge 
                      variant="outline" 
                      className="bg-blue-50 border-blue-200 text-blue-700 text-xs font-semibold px-2 py-0.5"
                    >
                      <User className="h-3 w-3 mr-1" />
                      {new Set(relevantLogs.map(log => log.user)).size} {new Set(relevantLogs.map(log => log.user)).size === 1 ? 'Contributor' : 'Contributors'}
                    </Badge>
                    
                    {relevantLogs.length > 0 && (
                      <Badge 
                        variant="outline" 
                        className="bg-slate-50 border-slate-200 text-slate-700 text-xs font-semibold px-2 py-0.5"
                      >
                        <Clock className="h-3 w-3 mr-1" />
                        {(() => {
                          const timestamps = relevantLogs.map(log => new Date(log.timestamp).getTime());
                          const oldest = new Date(Math.min(...timestamps));
                          const newest = new Date(Math.max(...timestamps));
                          const diffDays = Math.floor((newest.getTime() - oldest.getTime()) / (1000 * 60 * 60 * 24));
                          
                          if (diffDays === 0) return 'Today';
                          if (diffDays === 1) return 'Past 2 days';
                          if (diffDays < 7) return `Past ${diffDays + 1} days`;
                          if (diffDays < 30) return `Past ${Math.ceil(diffDays / 7)} weeks`;
                          return `Past ${Math.ceil(diffDays / 30)} months`;
                        })()}
                      </Badge>
                    )}
                  </div>
                  
                  {/* Activity breakdown row */}
                  {relevantLogs.length > 0 && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {(() => {
                        const created = relevantLogs.filter(log => log.action === 'created').length;
                        const updated = relevantLogs.filter(log => log.action === 'updated').length;
                        const restored = relevantLogs.filter(log => log.action === 'restored').length;
                        
                        return (
                          <>
                            {created > 0 && (
                              <span className="text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200">
                                {created} Created
                              </span>
                            )}
                            {updated > 0 && (
                              <span className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                {updated} Updated
                              </span>
                            )}
                            {restored > 0 && (
                              <span className="text-xs text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                                {restored} Restored
                              </span>
                            )}
                          </>
                        );
                      })()}
                      
                      {relevantLogs.length > 0 && (
                        <span className="text-xs text-slate-500 ml-auto">
                          Last: {formatTimestamp(relevantLogs[0].timestamp)}
                        </span>
                      )}
                    </div>
                  )}
                  
                  {/* Context text */}
                  <p className="text-xs text-slate-600">
                    {businessCase 
                      ? `Viewing changes for "${businessCase.title}"` 
                      : 'Viewing all activity across all business cases'}
                  </p>
                </div>
              </div>
            </div>
          </SheetHeader>

          {/* Content */}
          <ScrollArea className="flex-1">
            <div className="p-6">
              {/* Info Banner */}
              {relevantLogs.length > 0 && (
                <div className="mb-4 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#742774' }}>
                      <RotateCcw className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-900 mb-1">Time Travel with Version Restore</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Every change is automatically tracked and saved. Click <span className="font-semibold text-purple-700">"Restore This Version"</span> on any previous entry to revert the business case back to that point in time. Your current state will be preserved in history.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {relevantLogs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                    <History className="h-8 w-8 text-slate-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-600">No history available</p>
                  <p className="text-xs text-slate-500 mt-1">Changes will appear here once edits are made</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {relevantLogs.map((entry, index) => {
                    const isExpanded = expandedEntries.has(entry.id);
                    const detailedChanges = getDetailedChanges(entry);
                    const isLatest = index === 0;

                    return (
                      <div
                        key={entry.id}
                        className={cn(
                          'rounded-lg border transition-all',
                          isLatest ? 'border-purple-300 bg-purple-50/50' : 'border-slate-200 bg-white'
                        )}
                      >
                        {/* Entry Header */}
                        <div className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                              {/* User Avatar */}
                              <div 
                                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                                style={{ backgroundColor: '#742774' }}
                              >
                                {entry.userInitials}
                              </div>

                              {/* Details */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-medium text-slate-900">{entry.user}</span>
                                  {getActionBadge(entry.action)}
                                  {isLatest && businessCase && (
                                    <Badge className="bg-purple-100 text-purple-700 border-purple-300 text-xs">
                                      <Check className="h-3 w-3 mr-1" />
                                      Current
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 mt-1 text-xs text-slate-600">
                                  <Clock className="h-3 w-3" />
                                  <span>{formatTimestamp(entry.timestamp)}</span>
                                </div>
                                {!businessCase && (
                                  <div className="mt-1.5">
                                    <Badge variant="outline" className="text-xs bg-slate-50">
                                      <FileText className="h-3 w-3 mr-1" />
                                      {entry.businessCaseTitle}
                                    </Badge>
                                  </div>
                                )}
                                <p className="text-sm text-slate-700 mt-2">{entry.changesSummary}</p>

                                {/* Changed Fields Tags */}
                                {entry.changedFields && entry.changedFields.length > 0 && (
                                  <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                                    {entry.changedFields.slice(0, 4).map((field, fieldIdx) => (
                                      <Badge 
                                        key={`${entry.id}-field-${fieldIdx}`}
                                        variant="outline" 
                                        className="text-xs capitalize bg-slate-50"
                                      >
                                        {typeof field === 'string' ? field : field.field || 'unknown'}
                                      </Badge>
                                    ))}
                                    {entry.changedFields.length > 4 && (
                                      <Badge variant="outline" className="text-xs bg-slate-50">
                                        +{entry.changedFields.length - 4} more
                                      </Badge>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-1">
                              {detailedChanges.length > 0 && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 w-7 p-0"
                                  onClick={() => toggleExpanded(entry.id)}
                                >
                                  {isExpanded ? (
                                    <ChevronDown className="h-4 w-4" />
                                  ) : (
                                    <ChevronRight className="h-4 w-4" />
                                  )}
                                </Button>
                              )}
                              {!isLatest && entry.snapshot && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 text-xs font-semibold border-2 hover:bg-purple-50 shadow-sm"
                                  onClick={() => handleRestoreClick(entry.snapshot)}
                                  style={{ borderColor: '#742774', color: '#742774' }}
                                >
                                  <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                                  Restore This Version
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Expanded Details */}
                        {isExpanded && detailedChanges.length > 0 && (
                          <>
                            <Separator />
                            <div className="p-4 bg-slate-50">
                              <h4 className="text-xs font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                <FileText className="h-3.5 w-3.5" />
                                Detailed Changes ({detailedChanges.length})
                              </h4>
                              <div className="space-y-3">
                                {detailedChanges.map((change, idx) => (
                                  <div key={idx} className="bg-white rounded-md p-3 border border-slate-200">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                      <span className="text-xs font-medium text-slate-900">{change.fieldLabel}</span>
                                      <Badge variant="outline" className="text-xs">{change.section}</Badge>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-xs">
                                      <div>
                                        <span className="text-slate-500 block mb-1">Previous</span>
                                        <div className="bg-red-50 border border-red-200 rounded px-2 py-1 text-red-900 font-mono break-all">
                                          {String(change.oldValue)}
                                        </div>
                                      </div>
                                      <div>
                                        <span className="text-slate-500 block mb-1">Current</span>
                                        <div className="bg-green-50 border border-green-200 rounded px-2 py-1 text-green-900 font-mono break-all">
                                          {String(change.newValue)}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Restore Confirmation Dialog */}
      <AlertDialog open={restoreDialogOpen} onOpenChange={setRestoreDialogOpen}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 mb-3 mx-auto">
              <RotateCcw className="h-6 w-6" style={{ color: '#742774' }} />
            </div>
            <AlertDialogTitle className="text-center text-xl">
              Restore Previous Version?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-slate-600 space-y-3 pt-2">
              <p className="text-center">
                This will restore the business case to a previous state.
              </p>
              
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 space-y-2">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-slate-700">Your current changes will be preserved in the history</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-slate-700">You can restore to the current version later if needed</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-slate-700">A new audit entry will be created for this restore action</span>
                </div>
              </div>

              {selectedSnapshot && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mt-3">
                  <p className="text-xs font-semibold text-slate-700 mb-1">Restoring to:</p>
                  <p className="text-xs text-slate-600">{selectedSnapshot.title}</p>
                  <p className="text-xs text-slate-500 mt-1">Status: <span className="font-medium">{selectedSnapshot.status}</span></p>
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="flex-1">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmRestore}
              className="text-white flex-1 shadow-md"
              style={{ backgroundColor: '#742774' }}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Restore Version
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
