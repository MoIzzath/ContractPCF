import React, { useState } from 'react';
import { FileText, Calendar, DollarSign, AlertCircle, Tag, ArrowLeft, Download, Share2, Users, MessageSquare, FolderOpen, Clock, X } from 'lucide-react';
import { FactSheetSection } from './FactSheetSection';
import { FieldDisplay } from './FieldDisplay';
import { WarningBadge } from './WarningBadge';
import { StatusBadge } from './StatusBadge';

// Mock contract data
const contractData = {
  contractName: 'Microsoft 365 Enterprise Agreement',
  alias: 'M365 EA',
  description: 'Enterprise-wide license agreement for Microsoft 365 productivity suite, including Exchange Online, SharePoint, Teams, and advanced security features. Covers 2,500 users across all offices.',
  contractStatus: 'Active',
  startDate: new Date('2023-01-15'),
  endDate: new Date('2026-01-14'),
  contractTermYears: 3,
  establishmentCost: 45000,
  annualContractValue: 375000,
  totalContractValue: 1170000,
  autoRenewal: true,
  cancellationNoticePeriod: 120,
  productCategory: 'SaaS'
};

export function ContractFactSheet() {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'overview',
    'term',
    'commercial',
    'renewal',
    'classification'
  ]);
  const [activeTab, setActiveTab] = useState('factsheet');

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const isExpired = contractData.endDate < new Date();
  const hasRenewalRisk = contractData.autoRenewal && contractData.cancellationNoticePeriod > 90;

  // Contract tags
  const tags = [
    { label: 'Active', color: 'bg-green-600 text-white', removable: false },
    { label: 'SaaS', color: 'bg-purple-600 text-white', removable: true },
    { label: 'Microsoft', color: 'bg-blue-600 text-white', removable: true },
    { label: 'Enterprise', color: 'bg-gray-600 text-white', removable: true },
    { label: 'IT Services', color: 'bg-teal-600 text-white', removable: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          <span className="text-sm text-gray-500">Contract Management</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Header Section */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6">
          <div className="px-6 py-6">
            {/* Title and Actions */}
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-gray-900">{contractData.contractName}</h1>
              <div className="flex items-center gap-2">
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 border border-amber-200 text-sm">
                  Approval Pending
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 border border-gray-300 text-sm">
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 border border-gray-300 text-sm">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${tag.color}`}
                >
                  {tag.label}
                  {tag.removable && (
                    <button className="hover:bg-white/20 rounded-full p-0.5">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
              <button className="text-sm text-blue-600 hover:text-blue-700">
                Edit tags
              </button>
            </div>

            {/* Tabs */}
            <nav className="flex gap-6 border-b border-gray-200 -mb-6">
              <button
                onClick={() => setActiveTab('factsheet')}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === 'factsheet'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span className="text-sm">Fact Sheet</span>
              </button>
              <button
                onClick={() => setActiveTab('people')}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === 'people'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Users className="w-4 h-4" />
                <span className="text-sm">People</span>
              </button>
              <button
                onClick={() => setActiveTab('collaboration')}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === 'collaboration'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span className="text-sm">Collaboration</span>
              </button>
              <button
                onClick={() => setActiveTab('documents')}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === 'documents'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <FolderOpen className="w-4 h-4" />
                <span className="text-sm">Documents</span>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === 'history'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span className="text-sm">History</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Fact Sheet Content */}
        {activeTab === 'factsheet' && (
          <>
            {/* Contract Name Header */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6 px-6 py-6">
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">CONTRACT NAME</div>
                <h2 className="text-gray-900">{contractData.contractName}</h2>
              </div>
              
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{contractData.productCategory}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    {formatDate(contractData.startDate)} → {formatDate(contractData.endDate)}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Status</span>
                    <select className="border border-gray-300 rounded px-3 py-1 text-gray-700 bg-white">
                      <option>{contractData.contractStatus}</option>
                      <option>Draft</option>
                      <option>Expired</option>
                      <option>Pending</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion Sections */}
            <div className="space-y-4">
              {/* Contract Overview */}
              <FactSheetSection
                title="Contract Overview"
                icon={FileText}
                expanded={expandedSections.includes('overview')}
                onToggle={() => toggleSection('overview')}
                description="Key contract identifiers and description"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Contract Name"
                    value={contractData.contractName}
                    fullWidth
                  />
                  <FieldDisplay
                    label="Alias"
                    value={contractData.alias}
                  />
                  <FieldDisplay
                    label="Description"
                    value={contractData.description}
                    fullWidth
                    multiline
                  />
                  <FieldDisplay
                    label="Contract Status"
                    value={contractData.contractStatus}
                    badge
                  />
                </div>
              </FactSheetSection>

              {/* Contract Term & Lifecycle */}
              <FactSheetSection
                title="Contract Term & Lifecycle"
                icon={Calendar}
                expanded={expandedSections.includes('term')}
                onToggle={() => toggleSection('term')}
                description="Contract duration and timeline"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Start Date"
                    value={formatDate(contractData.startDate)}
                  />
                  <FieldDisplay
                    label="End Date"
                    value={formatDate(contractData.endDate)}
                    warning={isExpired ? 'Expired' : undefined}
                  />
                  <FieldDisplay
                    label="Contract Term (Years)"
                    value={contractData.contractTermYears.toString()}
                  />
                  <div className="md:col-span-2">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600">Contract Timeline</span>
                        <span className="text-gray-600">
                          {Math.round(
                            ((new Date().getTime() - contractData.startDate.getTime()) /
                              (contractData.endDate.getTime() - contractData.startDate.getTime())) *
                              100
                          )}% complete
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            isExpired ? 'bg-red-500' : 'bg-blue-600'
                          }`}
                          style={{
                            width: `${Math.min(
                              100,
                              ((new Date().getTime() - contractData.startDate.getTime()) /
                                (contractData.endDate.getTime() - contractData.startDate.getTime())) *
                                100
                            )}%`
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                        <span>{formatDate(contractData.startDate)}</span>
                        <span>Today</span>
                        <span>{formatDate(contractData.endDate)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FactSheetSection>

              {/* Commercial & Financials */}
              <FactSheetSection
                title="Commercial & Financials"
                icon={DollarSign}
                expanded={expandedSections.includes('commercial')}
                onToggle={() => toggleSection('commercial')}
                description="Financial value and cost breakdown"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <div className="text-sm text-blue-700 mb-1">Establishment Cost</div>
                    <div className="text-blue-900 text-right">
                      {formatCurrency(contractData.establishmentCost)}
                    </div>
                    <div className="text-xs text-blue-600 mt-1">One-off setup cost</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                    <div className="text-sm text-green-700 mb-1">Annual Contract Value</div>
                    <div className="text-green-900 text-right">
                      {formatCurrency(contractData.annualContractValue)}
                    </div>
                    <div className="text-xs text-green-600 mt-1">Recurring annual cost</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4 border border-purple-100 md:col-span-2">
                    <div className="text-sm text-purple-700 mb-1">Total Contract Value</div>
                    <div className="text-purple-900 text-right">
                      {formatCurrency(contractData.totalContractValue)}
                    </div>
                    <div className="text-xs text-purple-600 mt-1">Lifetime contract value</div>
                  </div>
                </div>
              </FactSheetSection>

              {/* Renewal & Exit Conditions */}
              <FactSheetSection
                title="Renewal & Exit Conditions"
                icon={AlertCircle}
                expanded={expandedSections.includes('renewal')}
                onToggle={() => toggleSection('renewal')}
                warning={hasRenewalRisk}
                description="Auto-renewal and cancellation terms"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Auto-Renewal"
                    value={contractData.autoRenewal ? 'Yes' : 'No'}
                    warning={contractData.autoRenewal ? 'Enabled' : undefined}
                  />
                  <FieldDisplay
                    label="Cancellation Notice Period (Days)"
                    value={contractData.cancellationNoticePeriod.toString()}
                    warning={contractData.cancellationNoticePeriod > 90 ? 'Extended notice required' : undefined}
                  />
                  {hasRenewalRisk && (
                    <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-amber-900">Renewal Risk Detected</div>
                          <p className="text-sm text-amber-700 mt-1">
                            This contract has auto-renewal enabled with a notice period exceeding 90 days.
                            Action required by {formatDate(
                              new Date(
                                contractData.endDate.getTime() -
                                  contractData.cancellationNoticePeriod * 24 * 60 * 60 * 1000
                              )
                            )} to prevent automatic renewal.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </FactSheetSection>

              {/* Classification & Metadata */}
              <FactSheetSection
                title="Classification & Metadata"
                icon={Tag}
                expanded={expandedSections.includes('classification')}
                onToggle={() => toggleSection('classification')}
                description="Category and classification details"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Product Category"
                    value={contractData.productCategory}
                    badge
                  />
                </div>
              </FactSheetSection>
            </div>
          </>
        )}

        {/* Other Tabs Content */}
        {activeTab === 'people' && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>People tab content</p>
            </div>
          </div>
        )}

        {activeTab === 'collaboration' && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>Collaboration tab content</p>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <FolderOpen className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>Documents tab content</p>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <Clock className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>History tab content</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}