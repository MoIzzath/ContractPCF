import React, { useState, useEffect } from 'react';
import { FeedbackComment, CommentFilterType } from '../types/feedback-comment';
import { FeedbackCommentThread } from './FeedbackCommentThread';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  X, 
  MessageSquare, 
  Filter,
  CheckCircle2,
  AlertCircle,
  User,
  Plus,
  Search
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface FeedbackCommentPanelProps {
  isOpen: boolean;
  onClose: () => void;
  businessCaseId: string;
  comments: FeedbackComment[];
  onAddComment: (sectionId: string, sectionName: string, content: string) => void;
  onResolve: (commentId: string) => void;
  onReply: (commentId: string, content: string) => void;
  onReact: (commentId: string, reactionType: 'heart' | 'thumbsUp' | 'thumbsDown') => void;
  onDelete?: (commentId: string) => void;
  currentTab?: string;
}

export function FeedbackCommentPanel({
  isOpen,
  onClose,
  businessCaseId,
  comments,
  onAddComment,
  onResolve,
  onReply,
  onReact,
  onDelete,
  currentTab = 'overview'
}: FeedbackCommentPanelProps) {
  const [filter, setFilter] = useState<CommentFilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewCommentForm, setShowNewCommentForm] = useState(false);
  const [newCommentSection, setNewCommentSection] = useState(currentTab);
  const [newCommentContent, setNewCommentContent] = useState('');

  // Auto-set section to current tab when opening new comment form
  useEffect(() => {
    if (showNewCommentForm && !newCommentSection) {
      setNewCommentSection(currentTab);
    }
  }, [showNewCommentForm, currentTab, newCommentSection]);

  if (!isOpen) return null;

  // Filter comments
  const filteredComments = comments.filter(comment => {
    // Apply filter
    if (filter === 'open' && comment.resolved) return false;
    if (filter === 'resolved' && !comment.resolved) return false;
    if (filter === 'mine' && comment.author !== 'You') return false;

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        comment.content.toLowerCase().includes(query) ||
        comment.sectionName.toLowerCase().includes(query) ||
        comment.author.toLowerCase().includes(query)
      );
    }

    return true;
  });

  const unresolvedCount = comments.filter(c => !c.resolved).length;
  const resolvedCount = comments.filter(c => c.resolved).length;

  const handleAddComment = () => {
    if (newCommentSection && newCommentContent.trim()) {
      onAddComment(newCommentSection, newCommentSection, newCommentContent);
      setNewCommentContent('');
      setNewCommentSection('');
      setShowNewCommentForm(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/20 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Side Panel */}
      <div className="fixed right-0 top-0 bottom-0 w-[450px] bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200">
        
        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-200">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800" />
          
          <div className="relative px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-semibold">
                    Feedback & Comments
                  </h2>
                  <p className="text-xs text-purple-200">
                    {comments.length} total • {unresolvedCount} open
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-8 w-8 p-0 text-white hover:bg-white/20 rounded-lg"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs gap-1.5">
                <AlertCircle className="h-3 w-3" />
                {unresolvedCount} Open
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs gap-1.5">
                <CheckCircle2 className="h-3 w-3" />
                {resolvedCount} Resolved
              </Badge>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="border-b border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search comments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 bg-white"
              />
            </div>
            <Select value={filter} onValueChange={(v) => setFilter(v as CommentFilterType)}>
              <SelectTrigger className="w-[120px] h-9 bg-white">
                <Filter className="h-3.5 w-3.5 mr-1.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="mine">My Comments</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            size="sm"
            onClick={() => setShowNewCommentForm(true)}
            className="w-full gap-2 text-white"
            style={{ backgroundColor: '#742774' }}
          >
            <Plus className="h-4 w-4" />
            Add Comment
          </Button>
        </div>

        {/* New Comment Form */}
        {showNewCommentForm && (
          <div className="border-b border-slate-200 bg-amber-50/50 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm text-slate-900">New Comment</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowNewCommentForm(false);
                  setNewCommentContent('');
                  setNewCommentSection('');
                }}
                className="h-6 w-6 p-0"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
            
            <Select value={newCommentSection} onValueChange={setNewCommentSection}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select section..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overview">Overview</SelectItem>
                <SelectItem value="general">Case Details</SelectItem>
                <SelectItem value="financials">Investment</SelectItem>
                <SelectItem value="operating-costs">Operating Costs</SelectItem>
                <SelectItem value="financial-benefits">Financial Benefits</SelectItem>
                <SelectItem value="non-financial-benefits">Non-Financial Benefits</SelectItem>
                <SelectItem value="options">Options</SelectItem>
                <SelectItem value="requirements">Requirements</SelectItem>
                <SelectItem value="stakeholders">Stakeholders</SelectItem>
                <SelectItem value="resources">Resources</SelectItem>
                <SelectItem value="organisation">Organisation & Capability</SelectItem>
                <SelectItem value="risks">Risks</SelectItem>
                <SelectItem value="governance">Governance</SelectItem>
                <SelectItem value="approvals">Approvals</SelectItem>
              </SelectContent>
            </Select>

            <Textarea
              value={newCommentContent}
              onChange={(e) => setNewCommentContent(e.target.value)}
              placeholder="Add your feedback... Use @ to mention team members"
              className="min-h-[100px] bg-white resize-none"
            />

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={handleAddComment}
                disabled={!newCommentSection || !newCommentContent.trim()}
                style={{ backgroundColor: '#742774' }}
                className="text-white"
              >
                Post Comment
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setShowNewCommentForm(false);
                  setNewCommentContent('');
                  setNewCommentSection('');
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Comments List */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {filteredComments.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-500">
                  {searchQuery ? 'No comments match your search' : 'No comments yet'}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {!searchQuery && 'Start by adding feedback on sections you review'}
                </p>
              </div>
            ) : (
              <>
                {filteredComments.map((comment) => (
                  <FeedbackCommentThread
                    key={comment.id}
                    comment={comment}
                    onResolve={onResolve}
                    onReply={onReply}
                    onReact={onReact}
                    onDelete={onDelete}
                    currentUser="You"
                  />
                ))}
              </>
            )}
          </div>
        </ScrollArea>
      </div>
    </>
  );
}
