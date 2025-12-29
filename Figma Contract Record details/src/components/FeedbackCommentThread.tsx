import React, { useState } from 'react';
import { FeedbackComment, FeedbackReply } from '../types/feedback-comment';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Avatar } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  Heart, 
  ThumbsUp, 
  ThumbsDown, 
  Reply, 
  Check,
  MoreVertical,
  Trash2,
  Edit,
  AtSign
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { formatDistanceToNow } from 'date-fns';

interface FeedbackCommentThreadProps {
  comment: FeedbackComment;
  onResolve: (commentId: string) => void;
  onReply: (commentId: string, content: string) => void;
  onReact: (commentId: string, reactionType: 'heart' | 'thumbsUp' | 'thumbsDown') => void;
  onDelete?: (commentId: string) => void;
  currentUser?: string;
}

export function FeedbackCommentThread({
  comment,
  onResolve,
  onReply,
  onReact,
  onDelete,
  currentUser = 'You'
}: FeedbackCommentThreadProps) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleReplySubmit = () => {
    if (replyContent.trim()) {
      onReply(comment.id, replyContent);
      setReplyContent('');
      setShowReplyBox(false);
    }
  };

  const getReactionCount = (type: 'heart' | 'thumbsUp' | 'thumbsDown') => {
    const reaction = comment.reactions.find(r => r.type === type);
    return reaction ? reaction.users.length : 0;
  };

  const hasUserReacted = (type: 'heart' | 'thumbsUp' | 'thumbsDown') => {
    const reaction = comment.reactions.find(r => r.type === type);
    return reaction ? reaction.users.includes(currentUser) : false;
  };

  return (
    <div
      className={`group relative p-4 rounded-lg border transition-all ${
        comment.resolved
          ? 'bg-slate-50 border-slate-200'
          : 'bg-white border-slate-200 hover:border-purple-300 hover:shadow-sm'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Comment Header */}
      <div className="flex items-start gap-3 mb-3">
        <Avatar className="h-8 w-8 bg-gradient-to-br from-purple-500 to-purple-700 text-white flex items-center justify-center text-xs">
          {comment.authorAvatar || comment.author.substring(0, 2).toUpperCase()}
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm text-slate-900">{comment.author}</span>
            <span className="text-xs text-slate-500">
              {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
            </span>
            {comment.resolved && (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300 text-xs gap-1">
                <Check className="h-3 w-3" />
                Resolved
              </Badge>
            )}
          </div>
          
          <div className="text-xs text-slate-500 mb-2">
            on <span className="text-purple-700">{comment.sectionName}</span>
          </div>

          {/* Comment Content */}
          <div className="text-sm text-slate-700 leading-relaxed mb-3">
            {comment.content}
          </div>

          {/* Reactions */}
          <div className="flex items-center gap-2 mb-2">
            <Button
              variant="ghost"
              size="sm"
              className={`h-7 gap-1.5 text-xs ${
                hasUserReacted('heart') ? 'text-red-600 bg-red-50' : 'text-slate-600'
              }`}
              onClick={() => onReact(comment.id, 'heart')}
            >
              <Heart className={`h-3.5 w-3.5 ${hasUserReacted('heart') ? 'fill-current' : ''}`} />
              {getReactionCount('heart') > 0 && <span>{getReactionCount('heart')}</span>}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className={`h-7 gap-1.5 text-xs ${
                hasUserReacted('thumbsUp') ? 'text-blue-600 bg-blue-50' : 'text-slate-600'
              }`}
              onClick={() => onReact(comment.id, 'thumbsUp')}
            >
              <ThumbsUp className={`h-3.5 w-3.5 ${hasUserReacted('thumbsUp') ? 'fill-current' : ''}`} />
              {getReactionCount('thumbsUp') > 0 && <span>{getReactionCount('thumbsUp')}</span>}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className={`h-7 gap-1.5 text-xs ${
                hasUserReacted('thumbsDown') ? 'text-orange-600 bg-orange-50' : 'text-slate-600'
              }`}
              onClick={() => onReact(comment.id, 'thumbsDown')}
            >
              <ThumbsDown className={`h-3.5 w-3.5 ${hasUserReacted('thumbsDown') ? 'fill-current' : ''}`} />
              {getReactionCount('thumbsDown') > 0 && <span>{getReactionCount('thumbsDown')}</span>}
            </Button>

            <div className="flex-1" />

            {!comment.resolved && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 gap-1.5 text-xs text-slate-600"
                onClick={() => setShowReplyBox(!showReplyBox)}
              >
                <Reply className="h-3.5 w-3.5" />
                Reply
              </Button>
            )}

            {!comment.resolved && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 gap-1.5 text-xs text-green-600 hover:text-green-700 hover:bg-green-50"
                onClick={() => onResolve(comment.id)}
              >
                <Check className="h-3.5 w-3.5" />
                Resolve
              </Button>
            )}
          </div>
        </div>

        {/* Actions Menu */}
        {isHovered && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              {onDelete && (
                <DropdownMenuItem
                  className="text-red-600"
                  onClick={() => onDelete(comment.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Replies */}
      {comment.replies.length > 0 && (
        <div className="ml-11 space-y-3 mb-3">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="flex items-start gap-2">
              <Avatar className="h-6 w-6 bg-gradient-to-br from-slate-400 to-slate-600 text-white flex items-center justify-center text-[10px]">
                {reply.authorAvatar || reply.author.substring(0, 2).toUpperCase()}
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-slate-900">{reply.author}</span>
                  <span className="text-[11px] text-slate-400">
                    {formatDistanceToNow(reply.timestamp, { addSuffix: true })}
                  </span>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed">
                  {reply.content}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reply Box */}
      {showReplyBox && !comment.resolved && (
        <div className="ml-11 mt-3 space-y-2">
          <Textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Add a reply... Use @ to mention someone"
            className="min-h-[80px] text-sm resize-none"
          />
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleReplySubmit}
              disabled={!replyContent.trim()}
              style={{ backgroundColor: '#742774' }}
              className="text-white"
            >
              Reply
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setShowReplyBox(false);
                setReplyContent('');
              }}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="gap-1.5 text-xs text-slate-500"
            >
              <AtSign className="h-3.5 w-3.5" />
              Mention
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
