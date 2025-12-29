import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MessageSquare, Plus } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Textarea } from './ui/textarea';

interface FeedbackCommentButtonProps {
  sectionId: string;
  sectionName: string;
  commentCount?: number;
  onAddComment: (sectionId: string, sectionName: string, content: string) => void;
  onViewComments: () => void;
}

export function FeedbackCommentButton({
  sectionId,
  sectionName,
  commentCount = 0,
  onAddComment,
  onViewComments
}: FeedbackCommentButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [commentContent, setCommentContent] = useState('');

  const handleSubmit = () => {
    if (commentContent.trim()) {
      onAddComment(sectionId, sectionName, commentContent);
      setCommentContent('');
      setIsOpen(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 h-8 border-slate-300 hover:border-purple-500 hover:bg-purple-50 transition-all"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span className="text-xs">Comment</span>
          {commentCount > 0 && (
            <Badge 
              variant="secondary" 
              className="h-5 min-w-[20px] px-1.5 bg-purple-100 text-purple-700 text-xs"
            >
              {commentCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-4" align="start">
        <div className="space-y-3">
          <div>
            <h4 className="text-sm text-slate-900 mb-1">Add feedback</h4>
            <p className="text-xs text-slate-500">on {sectionName}</p>
          </div>

          <Textarea
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            placeholder="Share your thoughts, concerns, or suggestions..."
            className="min-h-[100px] text-sm resize-none"
            autoFocus
          />

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={!commentContent.trim()}
              style={{ backgroundColor: '#742774' }}
              className="text-white gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              Post
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setIsOpen(false);
                setCommentContent('');
              }}
            >
              Cancel
            </Button>
            {commentCount > 0 && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setIsOpen(false);
                  onViewComments();
                }}
                className="ml-auto text-xs gap-1.5"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                View {commentCount}
              </Button>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
