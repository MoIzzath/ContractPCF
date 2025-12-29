import { useState } from 'react';
import { BusinessCaseStakeholder, ProjectStakeholder, StakeholderAnalysis } from '../types/business-case';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Users, Briefcase, TrendingUp, Lock } from 'lucide-react';
import { BusinessCaseStakeholdersSection } from './stakeholders/BusinessCaseStakeholdersSection';
import { ProjectStakeholdersSection } from './stakeholders/ProjectStakeholdersSection';
import { StakeholderAnalysisSection } from './stakeholders/StakeholderAnalysisSection';

interface StakeholdersTabNewProps {
  businessCaseStakeholders: BusinessCaseStakeholder[];
  projectStakeholders: ProjectStakeholder[];
  stakeholderAnalysis: StakeholderAnalysis[];
  onUpdateBCStakeholders: (stakeholders: BusinessCaseStakeholder[]) => void;
  onUpdateProjectStakeholders: (stakeholders: ProjectStakeholder[]) => void;
  onUpdateAnalysis: (analysis: StakeholderAnalysis[]) => void;
}

export function StakeholdersTabNew({
  businessCaseStakeholders,
  projectStakeholders,
  stakeholderAnalysis,
  onUpdateBCStakeholders,
  onUpdateProjectStakeholders,
  onUpdateAnalysis,
}: StakeholdersTabNewProps) {
  const [activeTab, setActiveTab] = useState('business-case');

  return (
    <div className="h-full flex flex-col bg-white">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
        {/* Tab Navigation */}
        <div className="flex-none border-b bg-slate-50 px-6 py-3">
          <TabsList className="grid w-full max-w-3xl grid-cols-3 bg-white">
            <TabsTrigger value="business-case" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Business Case Stakeholders</span>
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-slate-100 text-xs">
                {businessCaseStakeholders.length}
              </span>
            </TabsTrigger>
            <TabsTrigger value="project" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              <span>Project Stakeholders</span>
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-slate-100 text-xs">
                {projectStakeholders.length}
              </span>
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              <span>Analysis</span>
              <Lock className="h-3 w-3 text-amber-600" />
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          <TabsContent value="business-case" className="h-full mt-0">
            <BusinessCaseStakeholdersSection
              stakeholders={businessCaseStakeholders}
              onUpdate={onUpdateBCStakeholders}
            />
          </TabsContent>

          <TabsContent value="project" className="h-full mt-0">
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
