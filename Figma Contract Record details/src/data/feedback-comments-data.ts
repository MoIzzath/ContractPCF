import { FeedbackComment } from '../types/feedback-comment';

// Sample feedback comments for demo
export const feedbackCommentsData: FeedbackComment[] = [
  {
    id: 'comment-1',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'option-2',
    sectionName: 'Option 2: Cloud Migration',
    content: '2nd option is not feasible given our current infrastructure constraints and timeline. We need at least 18 months to properly migrate our legacy systems.',
    author: 'Sarah Chen',
    authorAvatar: 'SC',
    timestamp: new Date('2024-10-30T14:30:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['Michael Rodriguez', 'Emily Watson']
      },
      {
        type: 'heart',
        users: ['James Kim']
      }
    ],
    replies: [
      {
        id: 'reply-1-1',
        commentId: 'comment-1',
        content: 'Agreed. We should focus on Option 3 which provides a phased approach. @David-Miller can you review the timeline?',
        author: 'Michael Rodriguez',
        authorAvatar: 'MR',
        timestamp: new Date('2024-10-30T15:15:00'),
        mentions: ['David Miller']
      },
      {
        id: 'reply-1-2',
        commentId: 'comment-1',
        content: 'I\'ve updated the timeline analysis. Option 3 looks more realistic with our resource constraints.',
        author: 'David Miller',
        authorAvatar: 'DM',
        timestamp: new Date('2024-10-30T16:45:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'comment-2',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'financials-costs',
    sectionName: 'Financial Analysis - Investment Costs',
    content: 'The CAPEX numbers for Year 1 seem conservative. Based on vendor quotes, we should add at least $250K buffer for hardware procurement.',
    author: 'Emily Watson',
    authorAvatar: 'EW',
    timestamp: new Date('2024-10-31T09:20:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['Sarah Chen', 'David Miller', 'James Kim']
      }
    ],
    replies: [],
    mentions: []
  },
  {
    id: 'comment-3',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'benefits-efficiency',
    sectionName: 'Benefits - Operational Efficiency',
    content: 'Great analysis on efficiency gains! The 25% improvement metric is well-supported by the pilot data.',
    author: 'James Kim',
    authorAvatar: 'JK',
    timestamp: new Date('2024-10-29T11:00:00'),
    resolved: true,
    reactions: [
      {
        type: 'heart',
        users: ['Sarah Chen', 'Emily Watson', 'Michael Rodriguez']
      }
    ],
    replies: [
      {
        id: 'reply-3-1',
        commentId: 'comment-3',
        content: 'Thanks! Marked as resolved.',
        author: 'Sarah Chen',
        authorAvatar: 'SC',
        timestamp: new Date('2024-10-29T11:30:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'comment-4',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'risks-security',
    sectionName: 'Risks & Issues - Security',
    content: 'We need to add data sovereignty risks for the EU region. @Sarah-Chen this should be escalated to the compliance team.',
    author: 'Michael Rodriguez',
    authorAvatar: 'MR',
    timestamp: new Date('2024-10-31T10:15:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['David Miller', 'Emily Watson']
      }
    ],
    replies: [
      {
        id: 'reply-4-1',
        commentId: 'comment-4',
        content: 'Good catch! I\'ll schedule a meeting with compliance next week.',
        author: 'Sarah Chen',
        authorAvatar: 'SC',
        timestamp: new Date('2024-10-31T11:00:00'),
        mentions: []
      }
    ],
    mentions: ['Sarah Chen']
  },
  {
    id: 'comment-5',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'stakeholders',
    sectionName: 'Stakeholder Analysis',
    content: 'We should include the IT Security team as key stakeholders. They have major concerns about the implementation approach.',
    author: 'David Miller',
    authorAvatar: 'DM',
    timestamp: new Date('2024-11-01T08:45:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['Sarah Chen', 'Michael Rodriguez', 'Emily Watson', 'James Kim']
      }
    ],
    replies: [
      {
        id: 'reply-5-1',
        commentId: 'comment-5',
        content: 'Absolutely agree. I\'ll add them to the stakeholder matrix.',
        author: 'Sarah Chen',
        authorAvatar: 'SC',
        timestamp: new Date('2024-11-01T09:30:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'comment-6',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'requirements-functional',
    sectionName: 'Functional Requirements',
    content: 'Requirements REQ-004 and REQ-008 appear to overlap. We should consolidate them to avoid confusion during development.',
    author: 'Emily Watson',
    authorAvatar: 'EW',
    timestamp: new Date('2024-11-01T13:20:00'),
    resolved: true,
    reactions: [
      {
        type: 'heart',
        users: ['Sarah Chen']
      },
      {
        type: 'thumbsUp',
        users: ['James Kim', 'David Miller']
      }
    ],
    replies: [
      {
        id: 'reply-6-1',
        commentId: 'comment-6',
        content: 'Great observation! I\'ve merged them into a single requirement REQ-004 with expanded scope.',
        author: 'James Kim',
        authorAvatar: 'JK',
        timestamp: new Date('2024-11-01T14:15:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'comment-7',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'timeline',
    sectionName: 'Project Timeline',
    content: 'The Q2 2025 delivery date is very aggressive. Can we add 6 weeks buffer for UAT and stakeholder feedback?',
    author: 'James Kim',
    authorAvatar: 'JK',
    timestamp: new Date('2024-11-02T10:00:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['David Miller', 'Emily Watson']
      }
    ],
    replies: [],
    mentions: []
  },
  {
    id: 'comment-8',
    businessCaseId: 'BC-FIN-2024-001',
    sectionId: 'benefits-quantitative',
    sectionName: 'Quantitative Benefits',
    content: 'The cost savings projection of $2.5M over 3 years looks solid. Well done on the detailed breakdown!',
    author: 'Michael Rodriguez',
    authorAvatar: 'MR',
    timestamp: new Date('2024-11-02T15:30:00'),
    resolved: true,
    reactions: [
      {
        type: 'heart',
        users: ['Sarah Chen', 'Emily Watson', 'James Kim', 'David Miller']
      }
    ],
    replies: [
      {
        id: 'reply-8-1',
        commentId: 'comment-8',
        content: 'Thank you! The finance team validated these numbers yesterday.',
        author: 'Sarah Chen',
        authorAvatar: 'SC',
        timestamp: new Date('2024-11-02T16:00:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  // Comments for IDAM Platform (BC-DF-001-v1.0.0)
  {
    id: 'idam-comment-1',
    businessCaseId: 'BC-DF-001-v1.0.0',
    sectionId: 'factsheet',
    sectionName: 'Factsheet',
    content: 'The Zero Trust architecture alignment is critical for our security posture. We should highlight this more prominently in the executive summary.',
    author: 'Alex Thompson',
    authorAvatar: 'AT',
    timestamp: new Date('2024-11-08T09:15:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['Jordan Lee', 'Sam Martinez']
      }
    ],
    replies: [
      {
        id: 'idam-reply-1-1',
        commentId: 'idam-comment-1',
        content: 'Agreed. I\'ll update the executive summary to emphasize the Zero Trust benefits.',
        author: 'Jordan Lee',
        authorAvatar: 'JL',
        timestamp: new Date('2024-11-08T10:30:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'idam-comment-2',
    businessCaseId: 'BC-DF-001-v1.0.0',
    sectionId: 'value-financials',
    sectionName: 'Value & Financials',
    content: 'The 5-day onboarding reduction translates to significant cost savings. Have we quantified the security incident cost avoidance?',
    author: 'Sam Martinez',
    authorAvatar: 'SM',
    timestamp: new Date('2024-11-09T11:20:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['Alex Thompson', 'Jordan Lee', 'Taylor Chen']
      }
    ],
    replies: [
      {
        id: 'idam-reply-2-1',
        commentId: 'idam-comment-2',
        content: 'Great point! Based on industry data, we estimate $1.2M annual risk reduction. I\'ll add this to the benefits section.',
        author: 'Taylor Chen',
        authorAvatar: 'TC',
        timestamp: new Date('2024-11-09T14:45:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'idam-comment-3',
    businessCaseId: 'BC-DF-001-v1.0.0',
    sectionId: 'people-capability',
    sectionName: 'People & Capability',
    content: 'The IT Security team will need specialized training on the IGA platform. Should we budget for vendor-led workshops?',
    author: 'Jordan Lee',
    authorAvatar: 'JL',
    timestamp: new Date('2024-11-10T08:30:00'),
    resolved: true,
    reactions: [
      {
        type: 'heart',
        users: ['Sam Martinez', 'Alex Thompson']
      }
    ],
    replies: [
      {
        id: 'idam-reply-3-1',
        commentId: 'idam-comment-3',
        content: 'Yes, I\'ve added $85K for vendor training and certification in Year 1. Marked as resolved.',
        author: 'Sam Martinez',
        authorAvatar: 'SM',
        timestamp: new Date('2024-11-10T10:15:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'idam-comment-4',
    businessCaseId: 'BC-DF-001-v1.0.0',
    sectionId: 'factsheet',
    sectionName: 'Risks & Dependencies',
    content: 'Integration with 40+ legacy applications is a major risk. We need a detailed technical assessment from the vendor before committing.',
    author: 'Taylor Chen',
    authorAvatar: 'TC',
    timestamp: new Date('2024-11-11T13:00:00'),
    resolved: false,
    reactions: [
      {
        type: 'thumbsUp',
        users: ['Alex Thompson', 'Jordan Lee', 'Sam Martinez']
      },
      {
        type: 'heart',
        users: ['Jordan Lee']
      }
    ],
    replies: [
      {
        id: 'idam-reply-4-1',
        commentId: 'idam-comment-4',
        content: 'Vendor POC scheduled for next week. They\'ll assess our top 10 critical apps first.',
        author: 'Alex Thompson',
        authorAvatar: 'AT',
        timestamp: new Date('2024-11-11T15:30:00'),
        mentions: []
      }
    ],
    mentions: []
  },
  {
    id: 'idam-comment-5',
    businessCaseId: 'BC-DF-001-v1.0.0',
    sectionId: 'documentation',
    sectionName: 'Documentation',
    content: 'Excellent work on the compliance mappings (ISO 27001, GDPR). This will be invaluable for the audit committee.',
    author: 'Sam Martinez',
    authorAvatar: 'SM',
    timestamp: new Date('2024-11-12T09:45:00'),
    resolved: true,
    reactions: [
      {
        type: 'heart',
        users: ['Alex Thompson', 'Jordan Lee', 'Taylor Chen']
      },
      {
        type: 'thumbsUp',
        users: ['Taylor Chen']
      }
    ],
    replies: [
      {
        id: 'idam-reply-5-1',
        commentId: 'idam-comment-5',
        content: 'Thanks! The compliance team reviewed and approved all mappings.',
        author: 'Jordan Lee',
        authorAvatar: 'JL',
        timestamp: new Date('2024-11-12T11:20:00'),
        mentions: []
      }
    ],
    mentions: []
  }
];

// Helper to get comments for a business case
export function getCommentsForBusinessCase(businessCaseId: string): FeedbackComment[] {
  return feedbackCommentsData.filter(c => c.businessCaseId === businessCaseId);
}

// Helper to get comments for a specific section
export function getCommentsForSection(businessCaseId: string, sectionId: string): FeedbackComment[] {
  return feedbackCommentsData.filter(
    c => c.businessCaseId === businessCaseId && c.sectionId === sectionId
  );
}

// Helper to count unresolved comments
export function getUnresolvedCount(businessCaseId: string): number {
  return feedbackCommentsData.filter(
    c => c.businessCaseId === businessCaseId && !c.resolved
  ).length;
}