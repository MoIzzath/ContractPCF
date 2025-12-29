export interface FinancialLineItem {
  id: string;
  option: string;
  costPool: string;
  subCategory: string;
  item: string;
  expenseType: 'CAPEX' | 'OPEX';
  fundingClass: string;
  workstream: string;
  ongoing: boolean;
  depreciationMethod: string;
  usefulLifeYears: number;
  amount: number;
  contingencyPercent: number;
  forecastTotal: number; // Calculated: amount * (1 + contingencyPercent/100)
  y1: number;
  y2: number;
  y3: number;
  y4: number;
  y5: number;
  riskNotes: string;
}

export interface BenefitLineItem {
  id: string;
  option: string;
  benefitItem: string;
  tier1Category: 'Top Line' | 'Bottom Line' | 'Operational' | 'Strategic' | 'Customer' | 'Quality';
  tier2Category: string; // Flexible string to support various tier 2 categories
  totalBenefitForecast: number; // Calculated total
  riskNotes: string;
  certaintyBest: number; // Percentage 0-100
  certaintyWorst: number; // Percentage 0-100
  y1: number;
  y2: number;
  y3: number;
  y4: number;
  y5: number;
  y1Actual?: number; // Actual realization
  y2Actual?: number;
  y3Actual?: number;
  y4Actual?: number;
  y5Actual?: number;
  owner: string;
  kpiName: string;
  baseline: string;
  target: string;
  cadence: 'Monthly' | 'Quarterly' | 'Annually' | 'One-time';
  realisationStart: string; // Date
  realisationEnd: string; // Date
  lagMonths: number;
  confidence: 'Low' | 'Medium' | 'High';
  // Non-Financial Benefits Fields
  dimension?: 'Customer' | 'Workforce' | 'Governance' | 'Operations' | 'Innovation' | 'Sustainability' | 'Risk Management' | 'Brand & Reputation';
  strategicImpactScore?: 1 | 2 | 3 | 4 | 5; // Strategic impact rating 1-5
  nonFinancialNotes?: string; // Additional notes for non-financial benefits
}

export interface OptionItem {
  id: string;
  optionId: string;
  name: string;
  scopeSummary: string;
  timeToValueMonths: number;
  capex: number;
  opexAnnual: number;
  totalInvestment: number; // Calculated: capex + opexAnnual
  benefitsPlanned: number;
  npv: number;
  roiPercent: number;
  paybackMonths: number;
  risk: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: 'Low' | 'Medium' | 'High';
  isPreferred: boolean;
  assumptions?: string;
  pros?: string;
  cons?: string;
  dependencies?: string;
  keyRisks?: string;
  links?: string;
  aiSummary?: string; // AI-generated summary or insights
  // Scenario Analysis
  netCashFlowBest?: number;
  netCashFlowBase?: number;
  netCashFlowWorst?: number;
}

export interface ObjectiveItem {
  id: string; // GUID - auto-generated
  objectiveIdentifier: string; // Unique text identifier (e.g., "OBJ-2025-001")
  name: string; // Required - objective name
  statement: string; // Multiple lines - what success looks like
  status: 'Draft' | 'Active' | 'Paused' | 'Done' | 'Archived';
  visionId?: string; // Lookup to Vision (optional)
  focusAreaId?: string; // Lookup to Focus Area (optional)
  parentObjectiveId?: string; // Lookup to Parent Objective (optional)
  contribution?: string; // How this objective contributes to parent/vision
  notes: string; // Multiple lines - additional notes
  isLinked?: boolean; // True if linked from master objectives, false if custom created
  masterObjectiveId?: string; // Reference to master objective ID if linked
}

// Business Case Stakeholder - people who participated in creating the business case
export interface BusinessCaseStakeholder {
  id: string;
  userId: string; // Reference to org user
  name: string;
  roleInOrg: string; // Their actual role in the organization
  roleInBusinessCase: string; // Their designated role in BC (e.g., "Author", "Reviewer", "Approver", "Subject Matter Expert")
  status: 'Active' | 'Inactive' | 'Pending';
  remarks: string;
  email?: string;
  department?: string;
}

// Project Stakeholder - people who will be involved in the project/initiative
export interface ProjectStakeholder {
  id: string;
  userId: string; // Reference to org user
  name: string;
  roleInOrg: string; // Their actual role in the organization
  roleInProject: string; // Their designated role in project (e.g., "Project Manager", "Team Member", "Sponsor", "Steering Committee")
  roleStartDate: string;
  roleEndDate: string;
  status: 'Planned' | 'Active' | 'Inactive' | 'Completed' | 'On Hold';
  remarks: string;
  email?: string;
  department?: string;
}

// Stakeholder Analysis - power/influence analysis (private to creator, can be shared)
export interface StakeholderAnalysis {
  id: string;
  stakeholderId: string; // Reference to either BC or Project stakeholder
  stakeholderName: string;
  powerLevel: 'Low' | 'High'; // Power/Authority
  interestLevel: 'Low' | 'High'; // Interest/Influence
  position: 'Champion' | 'Supporter' | 'Neutral' | 'Skeptic' | 'Blocker';
  engagementStrategy: string;
  communicationPlan: string;
  notes: string;
  isPrivate: boolean; // If true, only visible to creator
  createdBy: string;
  lastUpdated: string;
}

// Risk Item - key risks affecting the business case
export interface RiskItem {
  id: string;
  riskTitle: string;
  category: 'Delivery' | 'Technology' | 'People' | 'Financial' | 'Strategic' | 'Compliance' | 'Vendor';
  impact: 'Low' | 'Medium' | 'High';
  likelihood: 'Low' | 'Medium' | 'High';
  rating: number; // Auto-calculated: 1-9 scale
  mitigationStrategy: string;
  owner: string;
  status?: 'Open' | 'Mitigated' | 'Accepted' | 'Closed';
  dateIdentified?: string;
  targetCloseDate?: string;
}

// Material Resource - materials, supplies, consumables
export interface MaterialResource {
  id: string;
  materialName: string;
  category: string; // e.g., "Software License", "Office Supplies", "Training Materials"
  description: string;
  supplier: string;
  quantity: number;
  unit: string; // e.g., "licenses", "units", "kg", "boxes"
  unitCost: number;
  totalCost: number;
  deliveryDate: string;
  status: 'Requested' | 'Ordered' | 'Delivered' | 'Consumed';
  remarks: string;
}

// Equipment Resource - equipment, hardware, assets
export interface EquipmentResource {
  id: string;
  equipmentName: string;
  category: string; // e.g., "Server", "Laptop", "Network Equipment"
  description: string;
  manufacturer: string;
  model: string;
  serialNumber?: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
  acquisitionDate: string;
  warrantyEndDate?: string;
  status: 'Planned' | 'Ordered' | 'Deployed' | 'In Use' | 'Retired';
  location: string;
  remarks: string;
}

// Organisation Unit - organisational units/teams applicable to this business case
export interface OrganisationUnit {
  id: string;
  organisationName: string;
  createdOn: string;
}

// Business Capability - capabilities that this business case creates, enhances, or impacts
export interface BusinessCapability {
  id: string;
  capabilityName: string;
  capabilityDescription: string;
  importance: 'Commodity' | 'Strategic Importance' | 'Business Criticality' | 'Mission Critical';
  currentMaturity: 'Level 1 – Ad-hoc' | 'Level 2 – Repeatable' | 'Level 3 – Defined' | 'Level 4 – Managed' | 'Level 5 – Optimized';
  targetMaturity: 'Level 1 – Ad-hoc' | 'Level 2 – Repeatable' | 'Level 3 – Defined' | 'Level 4 – Managed' | 'Level 5 – Optimized';
}

export interface BusinessCase {
  // Core Identification
  id: string; // BusinessCaseId (GUID format)
  title: string; // BC_Title
  
  // Strategic Context
  background: string; // Background - current state and context
  purpose: string; // Purpose - strategic intent
  rationale: string; // Rationale - why this investment is needed
  keyChallenges: string; // KeyChallanges - critical issues
  scopeOutline: string; // ScopeOutline - what is included in scope
  outOfScope: string; // OutOfScope - what is explicitly excluded
  recommendedOptionSummary: string; // RecommendedOptionSummary
  expectedOutcomes: string; // ExpectedOutcomes
  
  // Timeline & Effort
  plannedStartDate: string; // PlannedStartDate (Date)
  plannedEndDate: string; // PlannedEndDate (Date)
  estimatedEffort: number; // EstimatedEffort (Days)
  projectStartYear: number; // Project Start Year (e.g., 2026)
  
  // Confidence & Status
  confidenceLevel: 'Low' | 'Medium' | 'High';
  status: 'Draft' | 'In Review' | 'Approved' | 'Rejected' | 'Closed' | 'On Hold';
  stage: 'Initiating' | 'Planning' | 'Executing' | 'Monitoring' | 'Closing';
  priority: 'Basic' | 'Standard' | 'Complex';
  
  // Financial Metrics
  capexTotal: number; // CAPEX_Total (AUD)
  opexTotal: number; // OPEX_Total (AUD)
  benefitPlannedTotal: number; // Benefit_Total_Planned (AUD)
  benefitActualTotal: number; // Benefit_Total_Actual (AUD)
  npv: number; // Net Present Value (AUD)
  roiPercent: number; // ROI_Percent (0-100)
  paybackMonths: number; // PaybackMonths
  
  // Financial Assumptions
  discountRate?: number; // Discount Rate % (e.g., 8.5)
  inflationRate?: number; // Inflation Rate % (e.g., 3.2)
  
  // Financial Line Items
  financialLineItems?: FinancialLineItem[];
  
  // Operating Cost Line Items
  operatingCostLineItems?: FinancialLineItem[];
  
  // Benefit Line Items
  benefitLineItems?: BenefitLineItem[];
  
  // Options
  options?: OptionItem[];
  preferredOptionId?: string; // ID of the selected preferred option
  preferredOptionJustification?: string; // Justification for why this option is preferred
  
  // Risks
  risks?: RiskItem[];
  deliveryTimelineRisks?: string; // Summary of delivery and timeline risks
  strategicOrganisationalRisks?: string; // Summary of strategic and org risks
  assuranceNotes?: string; // Internal audit / PMO / governance notes
  
  // Governance & Controls
  governanceExecutiveSponsor?: string;
  governanceBusinessOwner?: string;
  governanceTechnicalOwner?: string;
  governanceSteeringCommittee?: string;
  governanceSupportingGroup?: string;
  governanceFundingAuthority?: string;
  governanceScopeChangeThresholds?: string;
  governanceBudgetVariationLimits?: string;
  governanceChangeControlProcess?: string;
  governanceSteeringOversight?: string;
  governanceProcurementSignoff?: string;
  governanceAssumptions?: string[]; // Array of key assumptions
  governanceAssuranceFinancial?: boolean;
  governanceAssuranceArchitecture?: boolean;
  governanceAssuranceDelivery?: boolean;
  governanceAssuranceRisk?: boolean;
  governanceAssuranceStakeholder?: boolean;
  governanceAssuranceLegal?: boolean;
  governanceAssuranceSecurity?: boolean;
  // Gate Reviews
  governanceGateReviews?: Array<{
    name: string;
    description: string;
    approvers: string;
  }>;
  // Compliance
  governanceCompliance?: Array<{
    requirement: string;
    status: string;
    notes: string;
  }>;
  // Reporting & Communication
  governanceReportingFrequency?: string;
  governanceReportingStakeholders?: string;
  governanceReportingContent?: string;
  governanceEscalationProcess?: string;
  // Quality & Success
  governanceQualityStandards?: string;
  governanceSuccessCriteria?: string;
  governancePostImplementationReview?: string;
  governanceLessonsLearned?: string;
  
  // Governance & Linkages
  portfolio?: string; // Portfolio name
  program?: string; // Program name
  initiative?: string; // Initiative name to connect BC to university initiatives
  objectives?: ObjectiveItem[]; // Strategic objectives
  // People (Stakeholders)
  businessCaseStakeholders?: BusinessCaseStakeholder[]; // BC creation stakeholders
  projectStakeholders?: ProjectStakeholder[]; // Project/initiative stakeholders
  stakeholderAnalysis?: StakeholderAnalysis[]; // Power/influence analysis
  // Other Resources
  materialResources?: MaterialResource[]; // Materials and supplies
  equipmentResources?: EquipmentResource[]; // Equipment and assets
  // Organisation & Capability
  organisations?: OrganisationUnit[]; // Organisational units applicable to this BC
  capabilities?: BusinessCapability[]; // Business capabilities impacted by this BC
  regulatory: boolean; // Regulatory requirement (Yes/No)
  decisionDueDate?: string; // Decision due date for gate review
  
  // Quality Control
  qcErrors?: number; // Number of validation errors
  qcWarnings?: number; // Number of validation warnings
  
  // Risk tracking
  riskCount?: number; // Number of identified risks
  highestRiskSeverity?: 'Low' | 'Medium' | 'High' | 'Critical';
  
  // Additional Notes
  notes: string; // Notes
  
  // Legacy fields for compatibility
  type: 'Infrastructure' | 'Platform' | 'Application' | 'Process' | 'Service';
  sponsor: string;
  lead: string;
  orgScope: string;
  category?: 'Standard' | 'Substantial' | 'Major';
  riskRating?: 'Low' | 'Medium' | 'High' | 'Critical';
  tags?: string[];
}

export const CONFIDENCE_LEVELS = ['Low', 'Medium', 'High'] as const;
export const STATUSES = ['Draft', 'In Review', 'Approved', 'Rejected', 'Closed', 'On Hold'] as const;
export const STAGES = ['Initiating', 'Planning', 'Executing', 'Monitoring', 'Closing'] as const;
export const PRIORITIES = ['Basic', 'Standard', 'Complex'] as const;
export const BUSINESS_CASE_TYPES = ['Infrastructure', 'Platform', 'Application', 'Process', 'Service'] as const;
export const CATEGORIES = ['Standard', 'Substantial', 'Major'] as const;
export const RISK_RATINGS = ['Low', 'Medium', 'High', 'Critical'] as const;

// Business Case Stakeholder constants
export const BC_STAKEHOLDER_ROLES = ['Author', 'Co-Author', 'Reviewer', 'Approver', 'Subject Matter Expert', 'Finance Reviewer', 'Sponsor', 'Contributor'] as const;
export const BC_STAKEHOLDER_STATUS = ['Active', 'Inactive', 'Pending'] as const;

// Project Stakeholder constants
export const PROJECT_STAKEHOLDER_ROLES = ['Project Manager', 'Project Sponsor', 'Team Member', 'Team Lead', 'Steering Committee', 'Product Owner', 'Scrum Master', 'Business Analyst', 'Technical Lead', 'Quality Assurance', 'Stakeholder', 'Advisor'] as const;
export const PROJECT_STAKEHOLDER_STATUS = ['Planned', 'Active', 'Inactive', 'Completed', 'On Hold'] as const;

// Analysis constants
export const POWER_LEVELS = ['Low', 'High'] as const;
export const INTEREST_LEVELS = ['Low', 'High'] as const;
export const STAKEHOLDER_POSITIONS = ['Champion', 'Supporter', 'Neutral', 'Skeptic', 'Blocker'] as const;

// Material Resource constants
export const MATERIAL_CATEGORIES = ['Software License', 'Office Supplies', 'Training Materials', 'Marketing Materials', 'Consumables', 'Other'] as const;
export const MATERIAL_STATUS = ['Requested', 'Ordered', 'Delivered', 'Consumed'] as const;

// Equipment Resource constants
export const EQUIPMENT_CATEGORIES = ['Server', 'Laptop', 'Desktop', 'Network Equipment', 'Storage Device', 'Mobile Device', 'Printer', 'Other Hardware'] as const;
export const EQUIPMENT_STATUS = ['Planned', 'Ordered', 'Deployed', 'In Use', 'Retired'] as const;

// Objective constants
export const OBJECTIVE_STATUS = ['Draft', 'Active', 'Paused', 'Done', 'Archived'] as const;