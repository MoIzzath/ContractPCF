import { useState } from 'react';
import { BusinessCaseStakeholder, ProjectStakeholder, StakeholderAnalysis } from '../../types/business-case';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Users, Briefcase, BarChart3 } from 'lucide-react';
import { BusinessCaseStakeholdersSection } from '../stakeholders/BusinessCaseStakeholdersSection';
import { ProjectStakeholdersSection } from '../stakeholders/ProjectStakeholdersSection';
import { StakeholderAnalysisSection } from '../stakeholders/StakeholderAnalysisSection';

interface PeopleResourcesSectionProps {
  businessCaseStakeholders: BusinessCaseStakeholder[];
  projectStakeholders: ProjectStakeholder[];
  stakeholderAnalysis: StakeholderAnalysis[];
  onUpdateBCStakeholders: (stakeholders: BusinessCaseStakeholder[]) => void;
  onUpdateProjectStakeholders: (stakeholders: ProjectStakeholder[]) => void;
  onUpdateAnalysis: (analysis: StakeholderAnalysis[]) => void;
}

export function PeopleResourcesSection({
  businessCaseStakeholders,
  projectStakeholders,
  stakeholderAnalysis,
  onUpdateBCStakeholders,
  onUpdateProjectStakeholders,
  onUpdateAnalysis,
}: PeopleResourcesSectionProps) {
  const [activeSubTab, setActiveSubTab] = useState('bc-stakeholders');

  return (
    <div className="h-full flex flex-col bg-white">
      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="h-full flex flex-col">
        {/* Sub-Tab Navigation */}
        <div className="flex-none border-b bg-white px-6 py-2">
          <div className="flex items-center gap-1">
            {/* Business Case Stakeholders Tab */}
            <button
              onClick={() => {
                const trigger = document.querySelector('[data-value="material"]') as HTMLElement;
                trigger?.click();
              }}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-t-md text-xs transition-colors bg-slate-100 text-slate-700 hover:bg-slate-200`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>Business Case Team</span>
              <span className={`px-1.5 py-0.5 rounded-full text-xs bg-white text-slate-600`}>
                {businessCaseStakeholders.length}
              </span>
            </button>

            {/* Project Stakeholders Tab */}
            <button
              onClick={() => setActiveSubTab('project-stakeholders')}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-t-md text-xs transition-colors ${
                activeSubTab === 'project-stakeholders'
                  ? 'bg-[#742774] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Project Team</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-xs ${
                  activeSubTab === 'project-stakeholders'
                    ? 'bg-white/20 text-white'
                    : 'bg-white text-slate-600'
                }`}
              >
                {projectStakeholders.length}
              </span>
            </button>

            {/* Analysis Tab */}
            <button
              onClick={() => {
                const trigger = document.querySelector('[data-value="equipment"]') as HTMLElement;
                trigger?.click();
              }}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-t-md text-xs transition-colors bg-slate-100 text-slate-700 hover:bg-slate-200`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Analysis</span>
              <span className={`px-1.5 py-0.5 rounded-full text-xs bg-white text-slate-600`}>
                {stakeholderAnalysis.length}
              </span>
            </button>
          </div>

          {/* Hidden TabsList for functionality */}
          <TabsList className="hidden">
            <TabsTrigger value="bc-stakeholders" data-value="bc-stakeholders" />
            <TabsTrigger value="project-stakeholders" data-value="project-stakeholders" />
            <TabsTrigger value="analysis" data-value="analysis" />
          </TabsList>
        </div>

        {/* Sub-Tab Content */}
        <div className="flex-1 overflow-hidden">
          <TabsContent value="bc-stakeholders" className="h-full mt-0">
            <BusinessCaseStakeholdersSection
              stakeholders={businessCaseStakeholders}
              onUpdate={onUpdateBCStakeholders}
            />
          </TabsContent>

          <TabsContent value="project-stakeholders" className="h-full mt-0">
            <ProjectStakeholdersSection
              stakeholders={projectStakeholders}
              onUpdate={onUpdateProjectStakeholders}
            />
          </TabsContent>

          <TabsContent value="analysis" className="h-full mt-0">
            <StakeholderAnalysisSection
              analysis={stakeholderAnalysis}
              businessCaseStakeholders={businessCaseStakeholders}
              projectStakeholders={projectStakeholders}
              onUpdate={onUpdateAnalysis}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
