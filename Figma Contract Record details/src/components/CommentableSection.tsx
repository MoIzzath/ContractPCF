import React, { ReactNode } from 'react';
import { FeedbackCommentButton } from './FeedbackCommentButton';
import { Badge } from './ui/badge';
import { MessageSquare } from 'lucide-react';

interface CommentableSectionProps {
  sectionId: string;
  sectionName: string;
  commentCount?: number;
  unresolvedCount?: number;
  onAddComment: (sectionId: string, sectionName: string, content: string) => void;
  onViewComments: () => void;
  children: ReactNode;
  className?: string;
}

export function CommentableSection({
  sectionId,
  sectionName,
  commentCount = 0,
  unresolvedCount = 0,
  onAddComment,
  onViewComments,
  children,
  className = ''
}: CommentableSectionProps) {
  return (
    <div className={`relative group ${className}`}>
      {/* Comment Indicator Badge - Shows on hover or when comments exist */}
      {commentCount > 0 && (
        <div className="absolute -right-2 -top-2 z-10">
          <button
            onClick={onViewComments}
            className="relative"
          >
            <Badge 
              variant="outline" 
              className={`h-6 px-2 gap-1.5 text-xs shadow-sm cursor-pointer transition-all hover:scale-110 ${
                unresolvedCount > 0
                  ? 'bg-amber-50 text-amber-700 border-amber-300'
                  : 'bg-green-50 text-green-700 border-green-300'
              }`}
            >
              <MessageSquare className="h-3 w-3" />
              {commentCount}
            </Badge>
          </button>
        </div>
      )}

      {/* Floating Comment Button - Shows on hover */}
      <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <FeedbackCommentButton
          sectionId={sectionId}
          sectionName={sectionName}
          commentCount={commentCount}
          onAddComment={onAddComment}
          onViewComments={onViewComments}
        />
      </div>

      {/* Section Content */}
      {children}
    </div>
  );
}
