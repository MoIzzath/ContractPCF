export interface TestCase {
  id: string;
  title: string;
  description: string;
  linkedRequirements: string[];
}

export interface RiskItem {
  id: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  linkedRequirements: string[];
}

export const testCases: TestCase[] = [
  {
    id: 'TC-001',
    title: 'Login validation test',
    description: 'Verify user can login with valid credentials',
    linkedRequirements: ['FR-CORE-M-001-v1.0.0']
  },
  {
    id: 'TC-002',
    title: 'Grid performance test',
    description: 'Verify grid loads 10k rows in under 2s',
    linkedRequirements: ['NFR-CORE-M-003-v1.0.0']
  },
  {
    id: 'TC-003',
    title: 'Baseline linking test',
    description: 'Verify requirements can be linked to baseline',
    linkedRequirements: ['FR-RM-M-002-v1.0.0']
  },
  {
    id: 'TC-004',
    title: 'Bulk edit test',
    description: 'Verify bulk status transitions work correctly',
    linkedRequirements: ['FR-RM-M-001-v1.0.0', 'FR-RM-M-002-v1.0.0']
  },
  {
    id: 'TC-005',
    title: 'Accessibility audit',
    description: 'Verify WCAG 2.1 AA compliance',
    linkedRequirements: ['NFR-CORE-M-003-v1.0.0']
  },
  {
    id: 'TC-006',
    title: 'OKR tracking test',
    description: 'Verify OKR progress calculation',
    linkedRequirements: ['FR-SPK-M-001-v1.0.0']
  },
  {
    id: 'TC-007',
    title: 'Portfolio dashboard test',
    description: 'Verify KPIs display correctly',
    linkedRequirements: ['FR-PMG-M-001-v1.0.0']
  },
  {
    id: 'TC-008',
    title: 'Business case ROI test',
    description: 'Verify financial calculations are accurate',
    linkedRequirements: ['FR-BCBM-M-001-v1.0.0']
  },
  {
    id: 'TC-009',
    title: 'Risk assessment test',
    description: 'Verify risk scoring algorithm',
    linkedRequirements: ['FR-EGRC-M-001-v1.0.0']
  },
  {
    id: 'TC-010',
    title: 'Audit logging test',
    description: 'Verify all actions are logged',
    linkedRequirements: ['FR-CORE-M-002-v1.0.0']
  }
];

export const riskItems: RiskItem[] = [
  {
    id: 'RSK-001',
    title: 'Data migration complexity',
    severity: 'High',
    linkedRequirements: ['FR-RM-S-003-v1.0.0']
  },
  {
    id: 'RSK-002',
    title: 'Integration dependencies',
    severity: 'Medium',
    linkedRequirements: ['IR-CORE-M-001-v1.0.0', 'IR-BRPA-M-001-v1.0.0']
  },
  {
    id: 'RSK-003',
    title: 'Performance at scale',
    severity: 'High',
    linkedRequirements: ['NFR-CORE-M-003-v1.0.0']
  },
  {
    id: 'RSK-004',
    title: 'Compliance requirements',
    severity: 'High',
    linkedRequirements: ['FR-EGRC-M-002-v1.0.0', 'FR-CORE-M-002-v1.0.0']
  },
  {
    id: 'RSK-005',
    title: 'Change management resistance',
    severity: 'Medium',
    linkedRequirements: ['FR-CSEP-M-001-v1.0.0', 'FR-CSEP-S-002-v1.0.0']
  }
];
