# Factsheet Tab - Risks & Governance Migration Backup

**Date:** Current restructuring
**Purpose:** Backup documentation before moving Risks & Governance content from separate tabs into Factsheet tab as collapsible sections

## What's Being Moved

### 1. Risks Tab Content (`/components/RisksTab.tsx`)
- **Key Risks Table** - Comprehensive risk register with:
  - Risk Title
  - Category (Delivery, Strategic, Technical, etc.)
  - Impact (High/Medium/Low)
  - Likelihood (High/Medium/Low)  
  - Rating (calculated from Impact × Likelihood)
  - Mitigation Strategy
  - Owner
  - Status (Open/Mitigated/Accepted/Closed)
  - Date Identified
  - Target Close Date

- **Risk Heatmap** - 2D Matrix visualization showing:
  - Distribution of risks by Impact vs Likelihood
  - Color-coded cells (Red for High, Amber for Medium, Green for Low)
  - Risk counts in each cell
  - Legend explaining risk rating scale

- **Delivery & Timeline Risks** - Collapsible text section for:
  - Free-form text documenting delivery risks
  - Timeline-related concerns
  - Schedule dependencies

- **Strategic & Organisational Risks** - Collapsible text section for:
  - Free-form text documenting strategic risks
  - Organizational change risks
  - Business continuity concerns

### 2. Governance Tab Content (`/components/GovernanceTab.tsx`)
- **Governance Structure**:
  - Executive Sponsor
  - Business Owner
  - Technical Owner
  - Steering Committee
  - Decision-Making Authority
  - Escalation Process

- **Controls & Compliance**:
  - Regulatory Requirements
  - Compliance Standards
  - Audit Requirements
  - Data Privacy Controls
  - Security Controls

- **Assurance & Quality**:
  - Quality Assurance Approach
  - Peer Review Process
  - Independent Assurance
  - Benefits Realisation Tracking

- **Assumptions**:
  - List of key assumptions (editable array)
  - Add/Remove functionality

## Original Component Props

### RisksTab Props
```typescript
interface RisksTabProps {
  risks?: RiskItem[];
  deliveryTimelineRisks?: string;
  strategicOrganisationalRisks?: string;
  onRisksChange?: (risks: RiskItem[]) => void;
  onDeliveryTimelineRisksChange?: (text: string) => void;
  onStrategicOrganisationalRisksChange?: (text: string) => void;
}
```

### GovernanceTab Props
```typescript
interface GovernanceTabProps {
  businessCase: BusinessCase;
  onUpdate: (field: keyof BusinessCase, value: any) => void;
}
```

## Data Fields in BusinessCase Type

### Risk-Related Fields
- `risks: RiskItem[]`
- `deliveryTimelineRisks: string`
- `strategicOrganisationalRisks: string`

### Governance-Related Fields
- `governanceExecutiveSponsor: string`
- `governanceBusinessOwner: string`
- `governanceTechnicalOwner: string`
- `governanceSteeringCommittee: string`
- `governanceDecisionAuthority: string`
- `governanceEscalationProcess: string`
- `governanceRegulatoryReqs: string`
- `governanceComplianceStandards: string`
- `governanceAuditReqs: string`
- `governanceDataPrivacy: string`
- `governanceSecurity: string`
- `governanceQAApproach: string`
- `governancePeerReview: string`
- `governanceIndependentAssurance: string`
- `governanceBenefitsTracking: string`
- `governanceAssumptions: string[]`

## Migration Strategy

1. **Add to FactsheetTab.tsx:**
   - New collapsible section: "Risks & Dependencies"
   - New collapsible section: "Governance & Controls"
   - Maintain same edit/save pattern as existing sections
   - Keep all existing functionality (risk register, heatmap, etc.)

2. **Update PowerAppsForm.tsx:**
   - Hide/rename "Risks & Dependencies" tab (add "-old" suffix)
   - Hide/rename "Governance" tab (add "-old" suffix)
   - Keep TabsContent components for backward compatibility

3. **Update FactsheetTab Props:**
   - Add risk-related handlers
   - Add governance-related handlers
   - Pass through from PowerAppsForm

## Rollback Instructions

If needed to revert:
1. Remove new sections from FactsheetTab
2. Restore tab names in PowerAppsForm (remove "-old" suffixes)
3. Original components remain unchanged at:
   - `/components/RisksTab.tsx`
   - `/components/GovernanceTab.tsx`

## Files to Modify

1. `/components/FactsheetTab.tsx` - Add new collapsible sections
2. `/components/PowerAppsForm.tsx` - Hide old tabs, pass props to Factsheet
3. Update navigation structure if needed

## Status

- [ ] Backup created
- [ ] RisksTab content integrated into Factsheet
- [ ] GovernanceTab content integrated into Factsheet
- [ ] Props updated and passed through
- [ ] Old tabs hidden/renamed
- [ ] Testing completed
- [ ] Documentation updated
