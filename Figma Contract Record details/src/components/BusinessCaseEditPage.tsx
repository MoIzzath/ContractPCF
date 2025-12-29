import { useState } from 'react';
import { BusinessCase } from '../types/business-case';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, Save, CheckCircle2, Send, FileText, 
  DollarSign, TrendingUp, AlertCircle, Lock, Target,
  Users, Settings, FileCheck, Paperclip, History,
  Check, ChevronRight
} from 'lucide-react';

interface BusinessCaseEditPageProps {
  businessCase: BusinessCase;
  onClose: () => void;
  onSave: (updated: BusinessCase) => void;
}

const steps = [
  { id: 1, label: 'Overview', icon: FileText, complete: true },
  { id: 2, label: 'Options', icon: Target, complete: false },
  { id: 3, label: 'Financials', icon: DollarSign, complete: false },
  { id: 4, label: 'Benefits & KPIs', icon: TrendingUp, complete: false },
  { id: 5, label: 'Risks / Assumptions / Dependencies', icon: AlertCircle, complete: false },
  { id: 6, label: 'Strategy & Alignment', icon: Target, complete: false },
  { id: 7, label: 'Stakeholders & RACI', icon: Users, complete: false },
  { id: 8, label: 'Implementation & Change', icon: Settings, complete: false },
  { id: 9, label: 'Approvals & Decisions', icon: FileCheck, complete: false },
  { id: 10, label: 'Evidence & Attachments', icon: Paperclip, complete: false },
  { id: 11, label: 'Audit', icon: History, complete: false },
];

export function BusinessCaseEditPage({ businessCase, onClose, onSave }: BusinessCaseEditPageProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [editedCase, setEditedCase] = useState(businessCase);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const totalInvestment = editedCase.capexTotal + editedCase.opexTotal;
  const netBenefit = editedCase.benefitPlannedTotal - totalInvestment;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-2">
            <Button variant="ghost" onClick={onClose} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm text-slate-600">Home / Business Case</span>
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Validate
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                Export One-Pager
              </Button>
              <Button size="sm" style={{ backgroundColor: '#742774' }}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Review
              </Button>
              <Button size="sm" variant="outline" onClick={() => onSave(editedCase)}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl">{editedCase.title}</h1>
            <Badge variant="secondary" className="font-mono text-xs">
              {editedCase.id}
            </Badge>
          </div>
        </div>
      </header>

      {/* 3-Column Layout */}
      <div className="flex">
        {/* Left: Stepper */}
        <div className="w-64 bg-white border-r min-h-[calc(100vh-89px)]">
          <div className="p-4">
            <p className="text-xs text-slate-500 mb-4">Business Case Steps</p>
            <div className="space-y-1">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;
                const isComplete = step.complete;
                
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-center gap-3 ${
                      isActive
                        ? 'bg-purple-50 text-purple-900'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center ${
                      isComplete
                        ? 'bg-green-100'
                        : isActive
                        ? 'bg-purple-100'
                        : 'bg-slate-100'
                    }`}>
                      {isComplete ? (
                        <Check className="h-3.5 w-3.5 text-green-600" />
                      ) : isActive ? (
                        <Icon className="h-3.5 w-3.5" style={{ color: '#742774' }} />
                      ) : step.complete === false && index > 0 ? (
                        <Lock className="h-3.5 w-3.5 text-slate-400" />
                      ) : (
                        <Icon className="h-3.5 w-3.5 text-slate-400" />
                      )}
                    </div>
                    <span className="text-sm flex-1">{step.label}</span>
                    {isActive && <ChevronRight className="h-4 w-4 text-slate-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center: Main Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {activeStep === 1 && (
            <OverviewStep editedCase={editedCase} setEditedCase={setEditedCase} />
          )}
          {activeStep === 3 && (
            <FinancialsStep editedCase={editedCase} setEditedCase={setEditedCase} />
          )}
          {activeStep !== 1 && activeStep !== 3 && (() => {
            const StepIcon = steps[activeStep - 1].icon;
            return (
              <div className="max-w-4xl">
                <Card className="p-8 text-center">
                  <div className="max-w-md mx-auto">
                    <StepIcon className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                    <h3 className="mb-2">{steps[activeStep - 1].label}</h3>
                    <p className="text-sm text-slate-500 mb-4">
                      This section is under development. Use the stepper on the left to navigate to available sections.
                    </p>
                    <div className="flex gap-2 justify-center">
                      {activeStep > 1 && (
                        <Button variant="outline" onClick={() => setActiveStep(activeStep - 1)}>
                          Previous
                        </Button>
                      )}
                      {activeStep < steps.length && (
                        <Button onClick={() => setActiveStep(activeStep + 1)}>
                          Next Section
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </div>
            );
          })()}
        </div>

        {/* Right: Insights Panel */}
        <div className="w-96 bg-white border-l p-6 overflow-y-auto min-h-[calc(100vh-89px)]">
          <h3 className="text-sm mb-4" style={{ color: '#742774' }}>Financial Insights</h3>
          
          <div className="space-y-3">
            <Card className="p-4">
              <p className="text-xs text-slate-500 mb-1">Total Investment</p>
              <p className="text-xl">{formatCurrency(totalInvestment)}</p>
              <p className="text-xs text-slate-500 mt-1">Capital + Operating</p>
            </Card>

            <Card className="p-4">
              <p className="text-xs text-slate-500 mb-1">Planned Benefits</p>
              <p className="text-xl text-green-600">{formatCurrency(editedCase.benefitPlannedTotal)}</p>
              <p className="text-xs text-slate-500 mt-1">3-year projection</p>
            </Card>

            <Card className="p-4">
              <p className="text-xs text-slate-500 mb-1">Net Present Value (NPV)</p>
              <p className={`text-xl ${editedCase.npv > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(editedCase.npv)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                @ {editedCase.discountRate || 8}% discount rate
              </p>
            </Card>

            <Card className="p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">ROI</p>
                  <p className="text-lg">{editedCase.roiPercent.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Payback</p>
                  <p className="text-lg">{editedCase.paybackMonths}m</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <p className="text-xs text-slate-500 mb-1">Net Benefit</p>
              <p className={`text-lg ${netBenefit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(netBenefit)}
              </p>
            </Card>
          </div>

          <Separator className="my-6" />

          <div>
            <h4 className="text-sm mb-3">Sensitivity Analysis</h4>
            <Card className="p-4 space-y-3">
              <div>
                <Label className="text-xs">Discount Rate (%)</Label>
                <Input 
                  type="number" 
                  step="0.1"
                  value={editedCase.discountRate || 8}
                  onChange={(e) => setEditedCase({
                    ...editedCase,
                    discountRate: parseFloat(e.target.value)
                  })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs">Inflation Rate (%)</Label>
                <Input 
                  type="number" 
                  step="0.1"
                  value={editedCase.inflationRate || 3}
                  onChange={(e) => setEditedCase({
                    ...editedCase,
                    inflationRate: parseFloat(e.target.value)
                  })}
                  className="mt-1"
                />
              </div>
              <Button size="sm" className="w-full" variant="outline">
                Apply Changes
              </Button>
            </Card>
          </div>

          <Separator className="my-6" />

          <div>
            <h4 className="text-sm mb-3">Scenario</h4>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 text-xs">
                Optimistic
              </Button>
              <Button size="sm" variant="default" className="flex-1 text-xs" style={{ backgroundColor: '#742774' }}>
                Base
              </Button>
              <Button size="sm" variant="outline" className="flex-1 text-xs">
                Pessimistic
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewStep({ editedCase, setEditedCase }: any) {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="mb-1">Overview</h2>
        <p className="text-sm text-slate-500">Core business case information and strategic context</p>
      </div>

      {/* Identity */}
      <Card className="p-6">
        <h3 className="mb-4">Identity</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Business Case ID</Label>
            <Input value={editedCase.id} disabled className="mt-1 font-mono text-sm" />
          </div>
          <div>
            <Label>Title</Label>
            <Input 
              value={editedCase.title}
              onChange={(e) => setEditedCase({ ...editedCase, title: e.target.value })}
              className="mt-1"
            />
          </div>
        </div>
      </Card>

      {/* Status & Governance */}
      <Card className="p-6">
        <h3 className="mb-4">Status & Governance</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label>Status</Label>
            <Select value={editedCase.status} onValueChange={(val) => setEditedCase({ ...editedCase, status: val })}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="In Review">In Review</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Stage</Label>
            <Select value={editedCase.stage} onValueChange={(val) => setEditedCase({ ...editedCase, stage: val })}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Idea">Idea</SelectItem>
                <SelectItem value="Initiate">Initiate</SelectItem>
                <SelectItem value="Assess">Assess</SelectItem>
                <SelectItem value="Decide">Decide</SelectItem>
                <SelectItem value="Post-Review">Post-Review</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Confidence Level</Label>
            <Select value={editedCase.confidenceLevel} onValueChange={(val) => setEditedCase({ ...editedCase, confidenceLevel: val })}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Type</Label>
            <Select value={editedCase.type} onValueChange={(val) => setEditedCase({ ...editedCase, type: val })}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                <SelectItem value="Platform">Platform</SelectItem>
                <SelectItem value="Application">Application</SelectItem>
                <SelectItem value="Process">Process</SelectItem>
                <SelectItem value="Service">Service</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* People */}
      <Card className="p-6">
        <h3 className="mb-4">People</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Sponsor</Label>
            <Input 
              value={editedCase.sponsor}
              onChange={(e) => setEditedCase({ ...editedCase, sponsor: e.target.value })}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Lead</Label>
            <Input 
              value={editedCase.lead}
              onChange={(e) => setEditedCase({ ...editedCase, lead: e.target.value })}
              className="mt-1"
            />
          </div>
        </div>
      </Card>

      {/* Context */}
      <Card className="p-6">
        <h3 className="mb-4">Strategic Context</h3>
        <div className="space-y-4">
          <div>
            <Label>Background</Label>
            <Textarea 
              value={editedCase.background}
              onChange={(e) => setEditedCase({ ...editedCase, background: e.target.value })}
              className="mt-1"
              rows={3}
            />
          </div>
          <div>
            <Label>Purpose</Label>
            <Textarea 
              value={editedCase.purpose}
              onChange={(e) => setEditedCase({ ...editedCase, purpose: e.target.value })}
              className="mt-1"
              rows={3}
            />
          </div>
          <div>
            <Label>Key Challenges</Label>
            <Textarea 
              value={editedCase.keyChallenges}
              onChange={(e) => setEditedCase({ ...editedCase, keyChallenges: e.target.value })}
              className="mt-1"
              rows={3}
            />
          </div>
          <div>
            <Label>Recommended Option Summary</Label>
            <Textarea 
              value={editedCase.recommendedOptionSummary}
              onChange={(e) => setEditedCase({ ...editedCase, recommendedOptionSummary: e.target.value })}
              className="mt-1"
              rows={3}
            />
          </div>
          <div>
            <Label>Expected Outcomes</Label>
            <Textarea 
              value={editedCase.expectedOutcomes}
              onChange={(e) => setEditedCase({ ...editedCase, expectedOutcomes: e.target.value })}
              className="mt-1"
              rows={3}
            />
          </div>
        </div>
      </Card>

      {/* Linkages */}
      <Card className="p-6">
        <h3 className="mb-4">Linkages</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Portfolio</Label>
            <Input 
              value={editedCase.portfolio || ''}
              onChange={(e) => setEditedCase({ ...editedCase, portfolio: e.target.value })}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Program</Label>
            <Input 
              value={editedCase.program || ''}
              onChange={(e) => setEditedCase({ ...editedCase, program: e.target.value })}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Org Scope</Label>
            <Input 
              value={editedCase.orgScope}
              onChange={(e) => setEditedCase({ ...editedCase, orgScope: e.target.value })}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Regulatory Requirement</Label>
            <Select 
              value={editedCase.regulatory ? 'Yes' : 'No'} 
              onValueChange={(val) => setEditedCase({ ...editedCase, regulatory: val === 'Yes' })}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Yes">Yes</SelectItem>
                <SelectItem value="No">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>
    </div>
  );
}

function FinancialsStep({ editedCase, setEditedCase }: any) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const totalInvestment = editedCase.capexTotal + editedCase.opexTotal;

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h2 className="mb-1">Financials</h2>
        <p className="text-sm text-slate-500">Investment costs, benefits, and financial assumptions</p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-5 gap-4">
        <Card className="p-4">
          <p className="text-xs text-slate-500 mb-1">Capital Total</p>
          <p className="text-lg">{formatCurrency(editedCase.capexTotal)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 mb-1">Operating Annual</p>
          <p className="text-lg">{formatCurrency(editedCase.opexTotal)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 mb-1">Total Investment</p>
          <p className="text-lg">{formatCurrency(totalInvestment)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 mb-1">Discount Rate</p>
          <p className="text-lg">{editedCase.discountRate || 8}%</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500 mb-1">Inflation Rate</p>
          <p className="text-lg">{editedCase.inflationRate || 3}%</p>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="costs" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="costs">Cost Lines</TabsTrigger>
          <TabsTrigger value="benefits">Benefits Lines</TabsTrigger>
          <TabsTrigger value="assumptions">Assumptions</TabsTrigger>
          <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
          <TabsTrigger value="compare">Option Compare</TabsTrigger>
        </TabsList>

        <TabsContent value="costs" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Cost Lines</h3>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">Import CSV</Button>
                <Button size="sm" style={{ backgroundColor: '#742774' }}>+ New Line</Button>
              </div>
            </div>
            
            {/* Editable Grid Placeholder */}
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-3 border-b">Line Item</th>
                    <th className="text-left p-3 border-b">Category</th>
                    <th className="text-left p-3 border-b">Period</th>
                    <th className="text-right p-3 border-b">Amount (AUD)</th>
                    <th className="text-right p-3 border-b">Contingency %</th>
                    <th className="text-left p-3 border-b">Ongoing?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-slate-50">
                    <td className="p-3">Software Licenses</td>
                    <td className="p-3"><Badge variant="secondary">Capital</Badge></td>
                    <td className="p-3">FY25 Q2</td>
                    <td className="p-3 text-right">{formatCurrency(950000)}</td>
                    <td className="p-3 text-right">10%</td>
                    <td className="p-3">No</td>
                  </tr>
                  <tr className="border-b hover:bg-slate-50">
                    <td className="p-3">Implementation Services</td>
                    <td className="p-3"><Badge variant="secondary">Capital</Badge></td>
                    <td className="p-3">FY25 Q2-Q3</td>
                    <td className="p-3 text-right">{formatCurrency(700000)}</td>
                    <td className="p-3 text-right">15%</td>
                    <td className="p-3">No</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3">Annual Support</td>
                    <td className="p-3"><Badge variant="outline">Operating</Badge></td>
                    <td className="p-3">FY26 Annual</td>
                    <td className="p-3 text-right">{formatCurrency(200000)}</td>
                    <td className="p-3 text-right">5%</td>
                    <td className="p-3">Yes</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-50">
                  <tr>
                    <td colSpan={3} className="p-3">Total</td>
                    <td className="p-3 text-right">{formatCurrency(totalInvestment)}</td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Benefits Lines</h3>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">Import CSV</Button>
                <Button size="sm" style={{ backgroundColor: '#742774' }}>+ New Benefit</Button>
              </div>
            </div>
            
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-3 border-b">Benefit Name</th>
                    <th className="text-left p-3 border-b">Type</th>
                    <th className="text-left p-3 border-b">Category</th>
                    <th className="text-right p-3 border-b">Planned Value</th>
                    <th className="text-left p-3 border-b">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-slate-50">
                    <td className="p-3">Reduced manual processing costs</td>
                    <td className="p-3"><Badge variant="secondary">Financial</Badge></td>
                    <td className="p-3">Cost Avoidance</td>
                    <td className="p-3 text-right">{formatCurrency(1200000)}</td>
                    <td className="p-3"><Badge className="bg-yellow-100 text-yellow-800">Medium</Badge></td>
                  </tr>
                  <tr className="border-b hover:bg-slate-50">
                    <td className="p-3">Improved security posture</td>
                    <td className="p-3"><Badge variant="outline">Non-financial</Badge></td>
                    <td className="p-3">Compliance</td>
                    <td className="p-3 text-right">{formatCurrency(800000)}</td>
                    <td className="p-3"><Badge className="bg-green-100 text-green-800">High</Badge></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3">Faster onboarding productivity</td>
                    <td className="p-3"><Badge variant="secondary">Financial</Badge></td>
                    <td className="p-3">Revenue</td>
                    <td className="p-3 text-right">{formatCurrency(850000)}</td>
                    <td className="p-3"><Badge className="bg-yellow-100 text-yellow-800">Medium</Badge></td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-50">
                  <tr>
                    <td colSpan={3} className="p-3">Total</td>
                    <td className="p-3 text-right">{formatCurrency(editedCase.benefitPlannedTotal)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="assumptions" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4">Financial Assumptions</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Discount Rate (%)</Label>
                <Input 
                  type="number"
                  step="0.1"
                  value={editedCase.discountRate || 8}
                  onChange={(e) => setEditedCase({ ...editedCase, discountRate: parseFloat(e.target.value) })}
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">Used for NPV calculation</p>
              </div>
              <div>
                <Label>Inflation Rate (%)</Label>
                <Input 
                  type="number"
                  step="0.1"
                  value={editedCase.inflationRate || 3}
                  onChange={(e) => setEditedCase({ ...editedCase, inflationRate: parseFloat(e.target.value) })}
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">Annual cost escalation</p>
              </div>
              <div>
                <Label>FX Rate (if applicable)</Label>
                <Input type="number" step="0.01" defaultValue="1.00" className="mt-1" />
                <p className="text-xs text-slate-500 mt-1">AUD to foreign currency</p>
              </div>
              <div>
                <Label>Cost of Delay (per month)</Label>
                <Input type="number" placeholder="Enter amount" className="mt-1" />
                <p className="text-xs text-slate-500 mt-1">Opportunity cost</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4">Scenario & Sensitivity Analysis</h3>
            <div className="flex gap-2 mb-6">
              <Button variant="outline" className="flex-1">Optimistic</Button>
              <Button variant="default" className="flex-1" style={{ backgroundColor: '#742774' }}>Base</Button>
              <Button variant="outline" className="flex-1">Pessimistic</Button>
            </div>
            <div className="space-y-4">
              <div>
                <Label>Benefit Adjustment (%)</Label>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm">-20%</span>
                  <input type="range" min="-20" max="20" defaultValue="0" className="flex-1" />
                  <span className="text-sm">+20%</span>
                </div>
              </div>
              <div>
                <Label>Cost Adjustment (%)</Label>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm">-20%</span>
                  <input type="range" min="-20" max="20" defaultValue="0" className="flex-1" />
                  <span className="text-sm">+20%</span>
                </div>
              </div>
              <div>
                <Label>Time-to-Value (months)</Label>
                <Input type="number" defaultValue="6" className="mt-1" />
              </div>
              <Button className="w-full" variant="outline">Generate Tornado Chart</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="compare" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4">Option Comparison</h3>
            <p className="text-sm text-slate-500 mb-4">
              Compare multiple options side-by-side to support decision-making
            </p>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-3 border-b">Option</th>
                    <th className="text-right p-3 border-b">Investment</th>
                    <th className="text-right p-3 border-b">NPV</th>
                    <th className="text-right p-3 border-b">ROI %</th>
                    <th className="text-right p-3 border-b">Payback</th>
                    <th className="text-left p-3 border-b">Preferred</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-slate-50">
                    <td className="p-3">Option 1: Do Nothing</td>
                    <td className="p-3 text-right">{formatCurrency(0)}</td>
                    <td className="p-3 text-right">{formatCurrency(0)}</td>
                    <td className="p-3 text-right">0%</td>
                    <td className="p-3 text-right">N/A</td>
                    <td className="p-3">—</td>
                  </tr>
                  <tr className="border-b hover:bg-slate-50">
                    <td className="p-3">Option 2: Tactical Fix</td>
                    <td className="p-3 text-right">{formatCurrency(450000)}</td>
                    <td className="p-3 text-right">{formatCurrency(250000)}</td>
                    <td className="p-3 text-right">22%</td>
                    <td className="p-3 text-right">24m</td>
                    <td className="p-3">—</td>
                  </tr>
                  <tr className="bg-purple-50 hover:bg-purple-100">
                    <td className="p-3">Option 3: Strategic IGA Platform</td>
                    <td className="p-3 text-right">{formatCurrency(totalInvestment)}</td>
                    <td className="p-3 text-right">{formatCurrency(editedCase.npv)}</td>
                    <td className="p-3 text-right">{editedCase.roiPercent}%</td>
                    <td className="p-3 text-right">{editedCase.paybackMonths}m</td>
                    <td className="p-3"><Badge style={{ backgroundColor: '#742774' }}>Preferred</Badge></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
