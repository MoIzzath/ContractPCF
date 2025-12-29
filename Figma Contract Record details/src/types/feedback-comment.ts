export type CommentReaction = 'heart' | 'thumbsUp' | 'thumbsDown';

export interface CommentReactionData {
  type: CommentReaction;
  users: string[];
}

export interface FeedbackComment {
  id: string;
  businessCaseId: string;
  sectionId: string; // e.g., 'option-2', 'financials', 'benefits', 'requirements'
  sectionName: string; // e.g., 'Option 2: Cloud Migration'
  content: string;
  author: string;
  authorAvatar?: string;
  timestamp: Date;
  resolved: boolean;
  reactions: CommentReactionData[];
  replies: FeedbackReply[];
  mentions: string[]; // @mentioned users
  attachments?: CommentAttachment[];
}

export interface FeedbackReply {
  id: string;
  commentId: string;
  content: string;
  author: string;
  authorAvatar?: string;
  timestamp: Date;
  mentions: string[];
}

export interface CommentAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
}

export type CommentFilterType = 'all' | 'open' | 'resolved' | 'mine';
