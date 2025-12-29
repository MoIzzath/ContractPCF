export interface Requirement {
  id: string;
  title: string;
  type: 'Stakeholder' | 'Functional' | 'Non-Functional' | 'Interface' | 'Regulatory' | 'Constraint' | 'Business';
  status: 'Draft' | 'In Review' | 'Approved' | 'Deprecated';
  priority: 'Must' | 'Should' | 'Could' | 'Won\'t';
  module: string;
  owner: string;
  rationale: string;
  acceptanceCriteria: string;
  source: string;
  release: string;
  description?: string;
  complexity?: 'High' | 'Medium' | 'Low';
  baselineDate?: string;
  version?: string;
  tags?: string[];
  linkedReq?: string[];
  riskScore?: number;
}

// Mapping of module codes to full names
export const MODULE_NAMES: Record<string, string> = {
  'User Management (UM)': 'User Management',
  'Role Management (RLM)': 'Role Management',
  'Evaluation Criteria (EVC)': 'Evaluation Criteria'
};

export const REQUIREMENT_TYPES = ['Stakeholder', 'Functional', 'Non-Functional', 'Interface', 'Regulatory', 'Constraint', 'Business'] as const;
export const STATUSES = ['Draft', 'In Review', 'Approved', 'Deprecated'] as const;
export const PRIORITIES = ['Must', 'Should', 'Could', 'Won\'t'] as const;
export const COMPLEXITY_LEVELS = ['High', 'Medium', 'Low'] as const;
