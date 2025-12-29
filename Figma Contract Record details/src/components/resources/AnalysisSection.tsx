import { BusinessCaseStakeholder, ProjectStakeholder, StakeholderAnalysis } from '../../types/business-case';
import { StakeholderAnalysisSection } from '../stakeholders/StakeholderAnalysisSection';

interface AnalysisSectionProps {
  businessCaseStakeholders: BusinessCaseStakeholder[];
  projectStakeholders: ProjectStakeholder[];
  stakeholderAnalysis: StakeholderAnalysis[];
  onUpdateAnalysis: (analysis: StakeholderAnalysis[]) => void;
}

export function AnalysisSection({
  businessCaseStakeholders,
  projectStakeholders,
  stakeholderAnalysis,
  onUpdateAnalysis,
}: AnalysisSectionProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      <StakeholderAnalysisSection
        analysis={stakeholderAnalysis}
        businessCaseStakeholders={businessCaseStakeholders}
        projectStakeholders={projectStakeholders}
        onUpdate={onUpdateAnalysis}
      />
    </div>
  );
}
