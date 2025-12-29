import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Shield, Users, FileCheck, CheckCircle2, AlertCircle, Plus, X, FileText, Scale, TrendingUp, AlertTriangle, BookOpen, Target, GitBranch, ClipboardCheck } from 'lucide-react';
import { BusinessCase } from '../types/business-case';

interface GovernanceTabProps {
  businessCase: BusinessCase;
  onUpdate: (field: keyof BusinessCase, value: any) => void;
}

export function GovernanceTab({ businessCase, onUpdate }: GovernanceTabProps) {
  // Handle adding a new assumption
  const handleAddAssumption = () => {
    const currentAssumptions = businessCase.governanceAssumptions || [];
    onUpdate('governanceAssumptions', [...currentAssumptions, '']);
  };

  // Handle updating an assumption
  const handleUpdateAssumption = (index: number, value: string) => {
    const currentAssumptions = businessCase.governanceAssumptions || [];
    const updated = [...currentAssumptions];
    updated[index] = value;
    onUpdate('governanceAssumptions', updated);
  };

  // Handle removing an assumption
  const handleRemoveAssumption = (index: number) => {
    const currentAssumptions = businessCase.governanceAssumptions || [];
    const updated = currentAssumptions.filter((_, i) => i !== index);
    onUpdate('governanceAssumptions', updated);
  };

  // Handle adding a new gate review
  const handleAddGateReview = () => {
    const currentGates = businessCase.governanceGateReviews || [];
    onUpdate('governanceGateReviews', [...currentGates, { name: '', description: '', approvers: '' }]);
  };

  // Handle updating a gate review
  const handleUpdateGateReview = (index: number, field: string, value: string) => {
    const currentGates = businessCase.governanceGateReviews || [];
    const updated = [...currentGates];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate('governanceGateReviews', updated);
  };

  // Handle removing a gate review
  const handleRemoveGateReview = (index: number) => {
    const currentGates = businessCase.governanceGateReviews || [];
    const updated = currentGates.filter((_, i) => i !== index);
    onUpdate('governanceGateReviews', updated);
  };

  // Handle adding a compliance requirement
  const handleAddCompliance = () => {
    const currentCompliance = businessCase.governanceCompliance || [];
    onUpdate('governanceCompliance', [...currentCompliance, { requirement: '', status: 'Not Started', notes: '' }]);
  };

  // Handle updating a compliance requirement
  const handleUpdateCompliance = (index: number, field: string, value: string) => {
    const currentCompliance = businessCase.governanceCompliance || [];
    const updated = [...currentCompliance];
    updated[index] = { ...updated[index], [field]: value };
    onUpdate('governanceCompliance', updated);
  };

  // Handle removing a compliance requirement
  const handleRemoveCompliance = (index: number) => {
    const currentCompliance = businessCase.governanceCompliance || [];
    const updated = currentCompliance.filter((_, i) => i !== index);
    onUpdate('governanceCompliance', updated);
  };

  return (
    <div className="space-y-8">
      {/* Page Intro */}
      <p className="text-[#6A6A6A] text-sm leading-relaxed px-[15px] py-[10px]">
        This section outlines the governance framework, controls, compliance requirements, and assurance measures supporting investment approval and delivery oversight for this initiative.
      </p>

      {/* Card 1 — Governance Structure */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#6A2DE6] to-purple-700 flex items-center justify-center shadow-sm">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 text-lg">Governance Structure</h3>
              <p className="text-xs text-slate-500">Key roles and oversight bodies</p>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="executiveSponsor" className="text-slate-700">
              Executive Sponsor
            </Label>
            <Input
              id="executiveSponsor"
              value={businessCase.governanceExecutiveSponsor || ''}
              onChange={(e) => onUpdate('governanceExecutiveSponsor', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors"
              placeholder="e.g., Chief Financial Officer"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="businessOwner" className="text-slate-700">
              Business Owner
            </Label>
            <Input
              id="businessOwner"
              value={businessCase.governanceBusinessOwner || ''}
              onChange={(e) => onUpdate('governanceBusinessOwner', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors"
              placeholder="e.g., Head of Finance Operations"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="technicalOwner" className="text-slate-700">
              Technical Owner
            </Label>
            <Input
              id="technicalOwner"
              value={businessCase.governanceTechnicalOwner || ''}
              onChange={(e) => onUpdate('governanceTechnicalOwner', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors"
              placeholder="e.g., Enterprise Architecture Lead"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="steeringCommittee" className="text-slate-700">
              Steering Committee
            </Label>
            <Input
              id="steeringCommittee"
              value={businessCase.governanceSteeringCommittee || ''}
              onChange={(e) => onUpdate('governanceSteeringCommittee', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors"
              placeholder="e.g., Investment Review Board"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="supportingGroup" className="text-slate-700">
              Supporting Governance Group (e.g., PMO)
            </Label>
            <Input
              id="supportingGroup"
              value={businessCase.governanceSupportingGroup || ''}
              onChange={(e) => onUpdate('governanceSupportingGroup', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors"
              placeholder="e.g., Enterprise PMO"
            />
          </div>
        </div>
      </Card>

      {/* Card 2 — Gate Reviews & Stage Gates */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-sm">
                <GitBranch className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-slate-900 text-lg">Gate Reviews & Stage Gates</h3>
                <p className="text-xs text-slate-500">Decision points and approval gates throughout project lifecycle</p>
              </div>
            </div>
            <Button
              onClick={handleAddGateReview}
              size="sm"
              className="h-8 text-xs shadow-sm bg-emerald-600 hover:bg-emerald-700"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Gate
            </Button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {(!businessCase.governanceGateReviews || businessCase.governanceGateReviews.length === 0) ? (
            <div className="text-center py-8">
              <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                <GitBranch className="h-6 w-6 text-emerald-600" />
              </div>
              <p className="text-slate-500 text-sm mb-4">No gate reviews defined yet</p>
              <Button
                onClick={handleAddGateReview}
                size="sm"
                variant="outline"
                className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add First Gate Review
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {businessCase.governanceGateReviews.map((gate, index) => (
                <div key={index} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-3">
                      <div>
                        <Label className="text-xs text-slate-600 mb-1 block">Gate Name</Label>
                        <Input
                          value={gate.name}
                          onChange={(e) => handleUpdateGateReview(index, 'name', e.target.value)}
                          className="bg-white border-slate-300"
                          placeholder="e.g., Gate 1: Concept Approval"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-slate-600 mb-1 block">Description & Exit Criteria</Label>
                        <Textarea
                          value={gate.description}
                          onChange={(e) => handleUpdateGateReview(index, 'description', e.target.value)}
                          className="bg-white border-slate-300 min-h-20 resize-none"
                          placeholder="Describe the gate purpose and what must be achieved to pass..."
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-slate-600 mb-1 block">Approvers</Label>
                        <Input
                          value={gate.approvers}
                          onChange={(e) => handleUpdateGateReview(index, 'approvers', e.target.value)}
                          className="bg-white border-slate-300"
                          placeholder="e.g., Investment Review Board, CFO"
                        />
                      </div>
                    </div>
                    <Button
                      onClick={() => handleRemoveGateReview(index)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50 flex-shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Card 3 — Decision Controls & Change Management */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#6A2DE6] to-purple-700 flex items-center justify-center shadow-sm">
              <CheckCircle2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 text-lg">Decision Controls & Change Management</h3>
              <p className="text-xs text-slate-500">Approval authorities and change control processes</p>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="fundingAuthority" className="text-slate-700">
              Funding Approval Authority
            </Label>
            <Textarea
              id="fundingAuthority"
              value={businessCase.governanceFundingAuthority || ''}
              onChange={(e) => onUpdate('governanceFundingAuthority', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="e.g., CFO for investments > $500K; CIO for technology expenditure"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="scopeChangeThresholds" className="text-slate-700">
              Scope Change Thresholds
            </Label>
            <Textarea
              id="scopeChangeThresholds"
              value={businessCase.governanceScopeChangeThresholds || ''}
              onChange={(e) => onUpdate('governanceScopeChangeThresholds', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="e.g., Material changes (> 15% scope variance) require Investment Review Board approval"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="budgetVariationLimits" className="text-slate-700">
              Budget Variation Limits
            </Label>
            <Textarea
              id="budgetVariationLimits"
              value={businessCase.governanceBudgetVariationLimits || ''}
              onChange={(e) => onUpdate('governanceBudgetVariationLimits', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="e.g., ±10% variance requires Steering Committee review; > 20% requires re-approval"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="changeControlProcess" className="text-slate-700">
              Change Control Process
            </Label>
            <Textarea
              id="changeControlProcess"
              value={businessCase.governanceChangeControlProcess || ''}
              onChange={(e) => onUpdate('governanceChangeControlProcess', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="Describe the formal process for requesting, reviewing, and approving changes to scope, timeline, or budget..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="steeringOversight" className="text-slate-700">
              Steering Committee Oversight
            </Label>
            <Textarea
              id="steeringOversight"
              value={businessCase.governanceSteeringOversight || ''}
              onChange={(e) => onUpdate('governanceSteeringOversight', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="e.g., Monthly reviews during execution; quarterly health checks during planning"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="procurementSignoff" className="text-slate-700">
              Procurement/Architecture Sign-off
            </Label>
            <Textarea
              id="procurementSignoff"
              value={businessCase.governanceProcurementSignoff || ''}
              onChange={(e) => onUpdate('governanceProcurementSignoff', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="e.g., Required for all technology components and vendor selections"
            />
          </div>
        </div>
      </Card>

      {/* Card 4 — Compliance & Regulatory Requirements */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-sm">
                <Scale className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-slate-900 text-lg">Compliance & Regulatory Requirements</h3>
                <p className="text-xs text-slate-500">Standards, regulations, and compliance obligations</p>
              </div>
            </div>
            <Button
              onClick={handleAddCompliance}
              size="sm"
              className="h-8 text-xs shadow-sm bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Requirement
            </Button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {(!businessCase.governanceCompliance || businessCase.governanceCompliance.length === 0) ? (
            <div className="text-center py-8">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                <Scale className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-slate-500 text-sm mb-4">No compliance requirements defined yet</p>
              <Button
                onClick={handleAddCompliance}
                size="sm"
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add First Requirement
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {businessCase.governanceCompliance.map((compliance, index) => (
                <div key={index} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-3">
                      <div>
                        <Label className="text-xs text-slate-600 mb-1 block">Requirement/Standard</Label>
                        <Input
                          value={compliance.requirement}
                          onChange={(e) => handleUpdateCompliance(index, 'requirement', e.target.value)}
                          className="bg-white border-slate-300"
                          placeholder="e.g., GDPR, SOX, ISO 27001, PCI-DSS"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-slate-600 mb-1 block">Compliance Status</Label>
                        <Select 
                          value={compliance.status} 
                          onValueChange={(value) => handleUpdateCompliance(index, 'status', value)}
                        >
                          <SelectTrigger className="bg-white border-slate-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Not Started">Not Started</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Compliant">Compliant</SelectItem>
                            <SelectItem value="Non-Compliant">Non-Compliant</SelectItem>
                            <SelectItem value="Not Applicable">Not Applicable</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs text-slate-600 mb-1 block">Notes & Actions</Label>
                        <Textarea
                          value={compliance.notes}
                          onChange={(e) => handleUpdateCompliance(index, 'notes', e.target.value)}
                          className="bg-white border-slate-300 min-h-20 resize-none"
                          placeholder="Compliance details, actions required, or evidence location..."
                        />
                      </div>
                    </div>
                    <Button
                      onClick={() => handleRemoveCompliance(index)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50 flex-shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Card 5 — Reporting & Communication */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-sm">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 text-lg">Reporting & Communication</h3>
              <p className="text-xs text-slate-500">Governance reporting requirements and frequencies</p>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="reportingFrequency" className="text-slate-700">
              Reporting Frequency
            </Label>
            <Select 
              value={businessCase.governanceReportingFrequency || 'Monthly'} 
              onValueChange={(value) => onUpdate('governanceReportingFrequency', value)}
            >
              <SelectTrigger className="bg-white border-slate-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Weekly">Weekly</SelectItem>
                <SelectItem value="Bi-weekly">Bi-weekly</SelectItem>
                <SelectItem value="Monthly">Monthly</SelectItem>
                <SelectItem value="Quarterly">Quarterly</SelectItem>
                <SelectItem value="Ad-hoc">Ad-hoc</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reportingStakeholders" className="text-slate-700">
              Reporting Stakeholders
            </Label>
            <Textarea
              id="reportingStakeholders"
              value={businessCase.governanceReportingStakeholders || ''}
              onChange={(e) => onUpdate('governanceReportingStakeholders', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="List key stakeholders who receive regular governance reports..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reportingContent" className="text-slate-700">
              Report Content & KPIs
            </Label>
            <Textarea
              id="reportingContent"
              value={businessCase.governanceReportingContent || ''}
              onChange={(e) => onUpdate('governanceReportingContent', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-24 resize-none"
              placeholder="Define what information must be included in governance reports: status, budget, risks, milestones, KPIs..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="escalationProcess" className="text-slate-700">
              Escalation Process
            </Label>
            <Textarea
              id="escalationProcess"
              value={businessCase.governanceEscalationProcess || ''}
              onChange={(e) => onUpdate('governanceEscalationProcess', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-24 resize-none"
              placeholder="Define when and how issues should be escalated (e.g., Red status → Executive Sponsor within 24 hours)"
            />
          </div>
        </div>
      </Card>

      {/* Card 6 — Quality & Success Criteria */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-sm">
              <Target className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 text-lg">Quality Standards & Success Criteria</h3>
              <p className="text-xs text-slate-500">Governance-level quality gates and success measures</p>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="qualityStandards" className="text-slate-700">
              Quality Standards
            </Label>
            <Textarea
              id="qualityStandards"
              value={businessCase.governanceQualityStandards || ''}
              onChange={(e) => onUpdate('governanceQualityStandards', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-24 resize-none"
              placeholder="Define quality standards and frameworks to be applied (e.g., PRINCE2, PMBOK, organizational standards)..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="successCriteria" className="text-slate-700">
              Governance Success Criteria
            </Label>
            <Textarea
              id="successCriteria"
              value={businessCase.governanceSuccessCriteria || ''}
              onChange={(e) => onUpdate('governanceSuccessCriteria', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-24 resize-none"
              placeholder="Define what success looks like from a governance perspective (on-time, on-budget, benefits realized, etc.)..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="postImplementationReview" className="text-slate-700">
              Post-Implementation Review Schedule
            </Label>
            <Textarea
              id="postImplementationReview"
              value={businessCase.governancePostImplementationReview || ''}
              onChange={(e) => onUpdate('governancePostImplementationReview', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="e.g., Benefits realization review at 3, 6, and 12 months post go-live"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lessonsLearned" className="text-slate-700">
              Lessons Learned Process
            </Label>
            <Textarea
              id="lessonsLearned"
              value={businessCase.governanceLessonsLearned || ''}
              onChange={(e) => onUpdate('governanceLessonsLearned', e.target.value)}
              className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-20 resize-none"
              placeholder="Describe how lessons will be captured, documented, and shared across the organization..."
            />
          </div>
        </div>
      </Card>

      {/* Card 7 — Key Assumptions */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-sm">
                <AlertCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-slate-900 text-lg">Key Governance Assumptions</h3>
                <p className="text-xs text-slate-500">Critical assumptions underpinning governance approach</p>
              </div>
            </div>
            <Button
              onClick={handleAddAssumption}
              size="sm"
              className="h-8 text-xs shadow-sm bg-amber-600 hover:bg-amber-700"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Assumption
            </Button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {(!businessCase.governanceAssumptions || businessCase.governanceAssumptions.length === 0) ? (
            <div className="text-center py-8">
              <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3">
                <AlertCircle className="h-6 w-6 text-amber-600" />
              </div>
              <p className="text-slate-500 text-sm mb-4">No key assumptions defined yet</p>
              <Button
                onClick={handleAddAssumption}
                size="sm"
                variant="outline"
                className="border-amber-600 text-amber-600 hover:bg-amber-50"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add First Assumption
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {businessCase.governanceAssumptions.map((assumption, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-amber-600 mt-3 flex-shrink-0"></div>
                  <Textarea
                    value={assumption}
                    onChange={(e) => handleUpdateAssumption(index, e.target.value)}
                    className="flex-1 bg-white border-slate-300 hover:border-slate-400 focus:border-[#6A2DE6] transition-colors min-h-16 resize-none text-sm"
                    placeholder="Enter key assumption..."
                  />
                  <Button
                    onClick={() => handleRemoveAssumption(index)}
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50 mt-1 flex-shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Card 8 — Assurance & Validation */}
      <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E9E9E9]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-sm">
              <FileCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 text-lg">Assurance & Validation</h3>
              <p className="text-xs text-slate-500">Validation checkpoints and assurance confirmations</p>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="assuranceFinancial"
              checked={businessCase.governanceAssuranceFinancial || false}
              onCheckedChange={(checked) => onUpdate('governanceAssuranceFinancial', checked)}
              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
            <div className="flex-1">
              <Label htmlFor="assuranceFinancial" className="text-slate-700 cursor-pointer">
                Financial estimates reviewed and validated by Finance team
              </Label>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="assuranceArchitecture"
              checked={businessCase.governanceAssuranceArchitecture || false}
              onCheckedChange={(checked) => onUpdate('governanceAssuranceArchitecture', checked)}
              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
            <div className="flex-1">
              <Label htmlFor="assuranceArchitecture" className="text-slate-700 cursor-pointer">
                Architecture alignment confirmed with Enterprise Architecture review
              </Label>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="assuranceDelivery"
              checked={businessCase.governanceAssuranceDelivery || false}
              onCheckedChange={(checked) => onUpdate('governanceAssuranceDelivery', checked)}
              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
            <div className="flex-1">
              <Label htmlFor="assuranceDelivery" className="text-slate-700 cursor-pointer">
                Delivery feasibility validated by Program Delivery Office
              </Label>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="assuranceRisk"
              checked={businessCase.governanceAssuranceRisk || false}
              onCheckedChange={(checked) => onUpdate('governanceAssuranceRisk', checked)}
              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
            <div className="flex-1">
              <Label htmlFor="assuranceRisk" className="text-slate-700 cursor-pointer">
                Risk assessment completed and reviewed by Risk Management team
              </Label>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="assuranceStakeholder"
              checked={businessCase.governanceAssuranceStakeholder || false}
              onCheckedChange={(checked) => onUpdate('governanceAssuranceStakeholder', checked)}
              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
            <div className="flex-1">
              <Label htmlFor="assuranceStakeholder" className="text-slate-700 cursor-pointer">
                Stakeholder alignment confirmed across all key business units
              </Label>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="assuranceLegal"
              checked={businessCase.governanceAssuranceLegal || false}
              onCheckedChange={(checked) => onUpdate('governanceAssuranceLegal', checked)}
              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
            <div className="flex-1">
              <Label htmlFor="assuranceLegal" className="text-slate-700 cursor-pointer">
                Legal and compliance review completed with sign-off
              </Label>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="assuranceSecurity"
              checked={businessCase.governanceAssuranceSecurity || false}
              onCheckedChange={(checked) => onUpdate('governanceAssuranceSecurity', checked)}
              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
            />
            <div className="flex-1">
              <Label htmlFor="assuranceSecurity" className="text-slate-700 cursor-pointer">
                Security assessment conducted and approved by Information Security
              </Label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <Label htmlFor="assuranceNotes" className="text-slate-700">
              Additional Assurance Notes
            </Label>
            <Textarea
              id="assuranceNotes"
              value={businessCase.assuranceNotes || ''}
              onChange={(e) => onUpdate('assuranceNotes', e.target.value)}
              placeholder="Document additional assurance notes, validation details, audit requirements, or governance considerations..."
              className="mt-2 min-h-32 bg-white border-slate-300"
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
