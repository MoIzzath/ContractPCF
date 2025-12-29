import { BusinessCaseStakeholder } from '../../types/business-case';
import { BusinessCaseStakeholdersSection } from '../stakeholders/BusinessCaseStakeholdersSection';

interface BusinessCaseTeamSectionProps {
  businessCaseStakeholders: BusinessCaseStakeholder[];
  onUpdateBCStakeholders: (stakeholders: BusinessCaseStakeholder[]) => void;
}

export function BusinessCaseTeamSection({
  businessCaseStakeholders,
  onUpdateBCStakeholders,
}: BusinessCaseTeamSectionProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      <BusinessCaseStakeholdersSection
        stakeholders={businessCaseStakeholders}
        onUpdate={onUpdateBCStakeholders}
      />
    </div>
  );
}
