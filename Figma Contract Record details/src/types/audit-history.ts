import { BusinessCase } from './business-case';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  userInitials: string;
  action: 'created' | 'updated' | 'restored' | 'deleted';
  businessCaseId: string;
  businessCaseTitle: string;
  changesSummary: string;
  changedFields?: string[];
  snapshot: BusinessCase;
  previousSnapshot?: BusinessCase;
}

export interface FieldChange {
  field: string;
  fieldLabel: string;
  oldValue: any;
  newValue: any;
  section: string;
}

export function generateChangesSummary(
  previous?: BusinessCase,
  current?: BusinessCase
): { summary: string; changedFields: string[] } {
  if (!previous || !current) {
    return { summary: 'Business case created', changedFields: [] };
  }

  const changes: string[] = [];
  const changedFields: string[] = [];

  // Check key fields for changes
  if (previous.title !== current.title) {
    changes.push(`Title changed from "${previous.title}" to "${current.title}"`);
    changedFields.push('title');
  }
  if (previous.status !== current.status) {
    changes.push(`Status changed from "${previous.status}" to "${current.status}"`);
    changedFields.push('status');
  }
  if (previous.stage !== current.stage) {
    changes.push(`Stage changed from "${previous.stage}" to "${current.stage}"`);
    changedFields.push('stage');
  }
  if (previous.priority !== current.priority) {
    changes.push(`Project Categorisation changed from "${previous.priority}" to "${current.priority}"`);
    changedFields.push('priority');
  }
  if (previous.sponsor !== current.sponsor) {
    changes.push('Sponsor updated');
    changedFields.push('sponsor');
  }
  if (previous.lead !== current.lead) {
    changes.push('Lead updated');
    changedFields.push('lead');
  }

  // Check financial fields
  if (previous.capexTotal !== current.capexTotal || previous.opexTotal !== current.opexTotal) {
    changes.push('Financial data updated');
    changedFields.push('financials');
  }

  // Check benefit items
  if (previous.benefitLineItems.length !== current.benefitLineItems.length) {
    changes.push('Benefits updated');
    changedFields.push('benefits');
  }

  // Check options
  if (previous.options.length !== current.options.length) {
    changes.push('Options updated');
    changedFields.push('options');
  }

  // Check objectives
  if (previous.objectives?.length !== current.objectives?.length) {
    changes.push('Objectives updated');
    changedFields.push('objectives');
  }

  if (changes.length === 0) {
    return { summary: 'Minor updates', changedFields: ['general'] };
  }

  return {
    summary: changes.slice(0, 3).join(', ') + (changes.length > 3 ? `, and ${changes.length - 3} more...` : ''),
    changedFields,
  };
}

export function getUserInitials(userName: string): string {
  return userName
    .split(' ')
    .map(part => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
}
