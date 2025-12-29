import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar } from './ui/avatar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertCircle,
  Plus,
  Trash2,
  Send,
  User,
  Calendar,
  MessageSquare,
  CheckCheck,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

export interface ApprovalStage {
  id: string;
  name: string;
  approvers: ApprovalPerson[];
  status: 'pending' | 'in-progress' | 'approved' | 'rejected';
  requiredApprovals: number;
  approvalType: 'all' | 'any' | 'majority';
  order: number;
}

export interface ApprovalPerson {
  id: string;
  name: string;
  role: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected' | 'not-required';
  approvedDate?: string;
  comments?: string;
}

export interface ApprovalHistory {
  id: string;
  approverName: string;
  action: 'approved' | 'rejected' | 'commented' | 'requested-changes';
  timestamp: string;
  comments: string;
}

interface ApprovalTabProps {
  businessCaseId?: string;
  businessCaseTitle?: string;
  onApprovalUpdate?: (stages: ApprovalStage[]) => void;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ApprovalTab({ 
  businessCaseId = 'BC-001',
  businessCaseTitle = 'Digital Transformation Initiative',
  onApprovalUpdate,
  isOpen,
  onOpenChange
}: ApprovalTabProps) {
  const [approvalStages, setApprovalStages] = useState<ApprovalStage[]>([
    {
      id: 'stage-1',
      name: 'Business Unit Review',
      order: 1,
      status: 'approved',
      approvalType: 'all',
      requiredApprovals: 2,
      approvers: [
        {
          id: 'ap-1',
          name: 'Sarah Mitchell',
          role: 'Business Unit Lead',
          email: 'sarah.mitchell@company.com',
          status: 'approved',
          approvedDate: '2024-01-15',
          comments: 'Strong business case with clear ROI. Approved.'
        },
        {
          id: 'ap-2',
          name: 'James Chen',
          role: 'Financial Controller',
          email: 'james.chen@company.com',
          status: 'approved',
          approvedDate: '2024-01-16',
          comments: 'Financials are sound. Budget allocation confirmed.'
        }
      ]
    },
    {
      id: 'stage-2',
      name: 'Technical Review',
      order: 2,
      status: 'in-progress',
      approvalType: 'all',
      requiredApprovals: 2,
      approvers: [
        {
          id: 'ap-3',
          name: 'Michael Torres',
          role: 'CTO',
          email: 'michael.torres@company.com',
          status: 'approved',
          approvedDate: '2024-01-18',
          comments: 'Technical approach is viable. Architecture approved.'
        },
        {
          id: 'ap-4',
          name: 'Emily Watson',
          role: 'IT Architecture Lead',
          email: 'emily.watson@company.com',
          status: 'pending',
        }
      ]
    },
    {
      id: 'stage-3',
      name: 'Executive Approval',
      order: 3,
      status: 'pending',
      approvalType: 'majority',
      requiredApprovals: 2,
      approvers: [
        {
          id: 'ap-5',
          name: 'David Park',
          role: 'CFO',
          email: 'david.park@company.com',
          status: 'pending',
        },
        {
          id: 'ap-6',
          name: 'Rebecca Stone',
          role: 'CEO',
          email: 'rebecca.stone@company.com',
          status: 'pending',
        },
        {
          id: 'ap-7',
          name: 'Thomas Wright',
          role: 'COO',
          email: 'thomas.wright@company.com',
          status: 'pending',
        }
      ]
    }
  ]);

  const [approvalHistory] = useState<ApprovalHistory[]>([
    {
      id: 'h-1',
      approverName: 'Sarah Mitchell',
      action: 'approved',
      timestamp: '2024-01-15 14:30',
      comments: 'Strong business case with clear ROI. Approved.'
    },
    {
      id: 'h-2',
      approverName: 'James Chen',
      action: 'approved',
      timestamp: '2024-01-16 09:15',
      comments: 'Financials are sound. Budget allocation confirmed.'
    },
    {
      id: 'h-3',
      approverName: 'Michael Torres',
      action: 'approved',
      timestamp: '2024-01-18 16:45',
      comments: 'Technical approach is viable. Architecture approved.'
    },
    {
      id: 'h-4',
      approverName: 'Emily Watson',
      action: 'commented',
      timestamp: '2024-01-19 11:20',
      comments: 'Reviewing infrastructure requirements. Will provide feedback by EOD.'
    }
  ]);

  const [newComment, setNewComment] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'in-progress':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
      case 'in-progress':
        return <Clock className="h-4 w-4" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'approved':
        return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'commented':
        return <MessageSquare className="h-4 w-4 text-blue-600" />;
      case 'requested-changes':
        return <AlertCircle className="h-4 w-4 text-amber-600" />;
      default:
        return <MessageSquare className="h-4 w-4 text-slate-600" />;
    }
  };

  const getOverallProgress = () => {
    const totalApprovers = approvalStages.reduce((sum, stage) => sum + stage.approvers.length, 0);
    const approvedCount = approvalStages.reduce(
      (sum, stage) => sum + stage.approvers.filter(a => a.status === 'approved').length,
      0
    );
    return Math.round((approvedCount / totalApprovers) * 100);
  };

  return (
    <Collapsible open={isOpen} onOpenChange={onOpenChange}>
      <Card className="border border-slate-200 shadow-sm">
        {/* Collapsible Header */}
        <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
          <div className="flex items-center justify-between">
            <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-slate-900 text-left font-bold">Approval Workflow</h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Track and manage approval stages for {businessCaseTitle}
                </p>
              </div>
            </CollapsibleTrigger>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-xs">
                {getOverallProgress()}% Complete
              </Badge>
              <CollapsibleTrigger className="p-1.5">
                {isOpen ? (
                  <ChevronDown className="h-5 w-5 text-slate-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-400 -rotate-90" />
                )}
              </CollapsibleTrigger>
            </div>
          </div>
        </div>

        {/* Collapsible Content */}
        <CollapsibleContent>
          {/* Overall Progress */}
          <div className="px-6 pt-6 pb-4 bg-slate-50 border-b border-slate-200">
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-700">Overall Approval Progress</span>
                <span className="text-sm text-slate-900">{getOverallProgress()}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${getOverallProgress()}%`,
                    backgroundColor: '#742774'
                  }}
                />
              </div>
              <div className="flex items-center gap-6 mt-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  <span className="text-slate-600">
                    {approvalStages.reduce((sum, s) => sum + s.approvers.filter(a => a.status === 'approved').length, 0)} Approved
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                  <span className="text-slate-600">
                    {approvalStages.reduce((sum, s) => sum + s.approvers.filter(a => a.status === 'pending').length, 0)} Pending
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-slate-600">
                    {approvalStages.reduce((sum, s) => sum + s.approvers.filter(a => a.status === 'rejected').length, 0)} Rejected
                  </span>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-3 mt-4">
              <Button
                size="sm"
                variant="outline"
                className="border-slate-300"
              >
                <Send className="h-4 w-4 mr-2" />
                Request Approval
              </Button>
              <Button
                size="sm"
                style={{ backgroundColor: '#742774' }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Stage
              </Button>
            </div>
          </div>

          <div className="p-6 bg-slate-50">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Approval Stages */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-slate-900 mb-4">Approval Stages</h3>
            
            {approvalStages.map((stage, index) => (
              <Card key={stage.id} className="border-slate-200 shadow-sm">
                <div className="p-5">
                  {/* Stage Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-sm"
                        style={{ 
                          backgroundColor: stage.status === 'approved' ? '#e8f5e9' : 
                                         stage.status === 'in-progress' ? '#e3f2fd' : '#fff3e0',
                          color: stage.status === 'approved' ? '#2e7d32' :
                                stage.status === 'in-progress' ? '#1976d2' : '#e65100'
                        }}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-slate-900">{stage.name}</h4>
                        <p className="text-xs text-slate-500">
                          {stage.approvalType === 'all' ? 'All approvers required' : 
                           stage.approvalType === 'any' ? 'Any approver' : 
                           `At least ${stage.requiredApprovals} approvers required`}
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={getStatusColor(stage.status)}
                    >
                      {getStatusIcon(stage.status)}
                      <span className="ml-1.5 capitalize">{stage.status}</span>
                    </Badge>
                  </div>

                  {/* Approvers List */}
                  <div className="space-y-3">
                    {stage.approvers.map((approver) => (
                      <div 
                        key={approver.id}
                        className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                      >
                        <Avatar className="h-10 w-10 bg-purple-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-[#742774]" />
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div>
                              <p className="text-sm text-slate-900">{approver.name}</p>
                              <p className="text-xs text-slate-500">{approver.role}</p>
                            </div>
                            <Badge 
                              variant="outline" 
                              className={getStatusColor(approver.status)}
                              style={{ fontSize: '11px' }}
                            >
                              {getStatusIcon(approver.status)}
                              <span className="ml-1 capitalize">{approver.status}</span>
                            </Badge>
                          </div>
                          {approver.approvedDate && (
                            <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                              <Calendar className="h-3 w-3" />
                              {approver.approvedDate}
                            </div>
                          )}
                          {approver.comments && (
                            <p className="text-xs text-slate-600 bg-white p-2 rounded border border-slate-200 mt-2">
                              "{approver.comments}"
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stage Actions */}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-200">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="text-xs border-slate-300"
                    >
                      <Plus className="h-3 w-3 mr-1.5" />
                      Add Approver
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      className="text-xs text-slate-600"
                    >
                      <Send className="h-3 w-3 mr-1.5" />
                      Send Reminder
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            {/* Add New Stage Button */}
            <Button
              variant="outline"
              className="w-full border-dashed border-2 border-slate-300 h-12 text-slate-600 hover:border-[#742774] hover:text-[#742774]"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Approval Stage
            </Button>
          </div>

          {/* Right Column - Activity & Comments */}
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <Card className="border-slate-200 shadow-sm">
              <div className="p-5">
                <h4 className="text-slate-900 mb-4">Quick Actions</h4>
                <div className="space-y-2">
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    size="sm"
                  >
                    <CheckCheck className="h-4 w-4 mr-2" />
                    Approve All Stages
                  </Button>
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    size="sm"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send to Next Stage
                  </Button>
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    size="sm"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Request Feedback
                  </Button>
                </div>
              </div>
            </Card>

            {/* Approval History */}
            <Card className="border-slate-200 shadow-sm">
              <div className="p-5">
                <h4 className="text-slate-900 mb-4">Approval History</h4>
                <div className="space-y-4">
                  {approvalHistory.map((entry) => (
                    <div key={entry.id} className="flex gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getActionIcon(entry.action)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-900 mb-1">
                          {entry.approverName}
                          <span className="text-slate-500 ml-1 capitalize">
                            {entry.action === 'approved' ? 'approved' :
                             entry.action === 'rejected' ? 'rejected' :
                             entry.action === 'requested-changes' ? 'requested changes' :
                             'commented'}
                          </span>
                        </p>
                        <p className="text-xs text-slate-600 mb-2">
                          {entry.comments}
                        </p>
                        <p className="text-xs text-slate-500">
                          {entry.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Add Comment */}
            <Card className="border-slate-200 shadow-sm">
              <div className="p-5">
                <h4 className="text-slate-900 mb-4">Add Comment</h4>
                <div className="space-y-3">
                  <Textarea
                    placeholder="Add your comments or feedback..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-[100px] border-slate-300 resize-none"
                  />
                  <Button 
                    size="sm"
                    className="w-full"
                    style={{ backgroundColor: '#742774' }}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Post Comment
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
          </div>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}