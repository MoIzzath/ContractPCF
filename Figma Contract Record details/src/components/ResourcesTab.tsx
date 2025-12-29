import { useState } from 'react';
import { BusinessCaseStakeholder, ProjectStakeholder, StakeholderAnalysis, MaterialResource, EquipmentResource } from '../types/business-case';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Users, Package, Monitor } from 'lucide-react';
import { ProjectStakeholdersSection } from './stakeholders/ProjectStakeholdersSection';
import { BusinessCaseStakeholdersSection } from './stakeholders/BusinessCaseStakeholdersSection';

interface ResourcesTabProps {
  businessCaseStakeholders: BusinessCaseStakeholder[];
  projectStakeholders: ProjectStakeholder[];
  stakeholderAnalysis: StakeholderAnalysis[];
  materialResources: MaterialResource[];
  equipmentResources: EquipmentResource[];
  onUpdateBCStakeholders: (stakeholders: BusinessCaseStakeholder[]) => void;
  onUpdateProjectStakeholders: (stakeholders: ProjectStakeholder[]) => void;
  onUpdateAnalysis: (analysis: StakeholderAnalysis[]) => void;
  onUpdateMaterial: (resources: MaterialResource[]) => void;
  onUpdateEquipment: (resources: EquipmentResource[]) => void;
}

export function ResourcesTab({
  businessCaseStakeholders,
  projectStakeholders,
  stakeholderAnalysis,
  materialResources,
  equipmentResources,
  onUpdateBCStakeholders,
  onUpdateProjectStakeholders,
  onUpdateAnalysis,
  onUpdateMaterial,
  onUpdateEquipment,
}: ResourcesTabProps) {
  const [activeTab, setActiveTab] = useState('people');

  // Calculate counts
  const peopleCount = projectStakeholders.length;
  const materialTotalCost = materialResources.reduce((sum, r) => sum + (r.totalCost || 0), 0);
  const equipmentTotalCost = equipmentResources.reduce((sum, r) => sum + (r.totalCost || 0), 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
        {/* Tab Navigation */}
        <div className="flex-none border-b bg-gradient-to-br from-slate-50 to-slate-100 px-6 py-6">
          <div className="grid grid-cols-2 gap-4 max-w-3xl">
            {/* People Card */}
            <button
              onClick={() => setActiveTab('people')}
              className={`group relative overflow-hidden rounded-lg border-2 p-5 transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                activeTab === 'people'
                  ? 'border-[#742774] bg-white shadow-md'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`h-10 w-10 rounded-lg flex items-center justify-center transition-colors ${
                    activeTab === 'people'
                      ? 'bg-[#742774] text-white'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                  }`}
                >
                  <Users className="h-5 w-5" />
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                    activeTab === 'people'
                      ? 'bg-purple-50 text-[#742774]'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {peopleCount}
                </span>
              </div>
              <div>
                <h3
                  className={`mb-1 transition-colors ${
                    activeTab === 'people' ? 'text-[#742774]' : 'text-slate-900'
                  }`}
                >
                  Project Team
                </h3>
                <p className="text-xs text-slate-500">Project/Initiative Stakeholders</p>
              </div>
              {activeTab === 'people' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#742774]" />
              )}
            </button>

            {/* Material Card */}
            <button
              onClick={() => setActiveTab('material')}
              className={`group relative overflow-hidden rounded-lg border-2 p-5 transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                activeTab === 'material'
                  ? 'border-[#742774] bg-white shadow-md'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`h-10 w-10 rounded-lg flex items-center justify-center transition-colors ${
                    activeTab === 'material'
                      ? 'bg-[#742774] text-white'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                  }`}
                >
                  <Package className="h-5 w-5" />
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                    activeTab === 'material'
                      ? 'bg-purple-50 text-[#742774]'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {businessCaseStakeholders.length}
                </span>
              </div>
              <div>
                <h3
                  className={`mb-1 transition-colors ${
                    activeTab === 'material' ? 'text-[#742774]' : 'text-slate-900'
                  }`}
                >
                  Business Case Team
                </h3>
                <p className="text-xs text-slate-500">
                  Team Members
                </p>
              </div>
              {activeTab === 'material' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#742774]" />
              )}
            </button>
          </div>

          {/* Hidden TabsList for functionality */}
          <TabsList className="hidden">
            <TabsTrigger value="people" data-value="people" />
            <TabsTrigger value="material" data-value="material" />
          </TabsList>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          <TabsContent value="people" className="h-full mt-0">
            <ProjectStakeholdersSection
              stakeholders={projectStakeholders}
              onUpdate={onUpdateProjectStakeholders}
            />
          </TabsContent>

          <TabsContent value="material" className="h-full mt-0">
            <BusinessCaseStakeholdersSection
              stakeholders={businessCaseStakeholders}
              onUpdate={onUpdateBCStakeholders}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
