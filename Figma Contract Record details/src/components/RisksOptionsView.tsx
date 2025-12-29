import { 
  ArrowLeft,
  Download,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Shield,
  Users,
  Server,
  FileCheck,
  Link,
  Lightbulb,
  Lock
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './ui/breadcrumb';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { BusinessCase } from '../types/business-case';

interface RisksOptionsViewProps {
  businessCase: BusinessCase;
  onBack?: () => void;
  hideHeader?: boolean;
}

export function RisksOptionsView({ businessCase, onBack, hideHeader = false }: RisksOptionsViewProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Mock options data
  const options = businessCase.options || [
    {
      id: '1',
      name: 'Do Nothing',
      scopeSummary: 'Maintain current manual processes and fragmented systems',
      capex: 0,
      opexAnnual: 0,
      totalInvestment: 0,
      benefitsPlanned: 0,
      npv: -500000,
      roiPercent: 0,
      paybackMonths: 0,
      risk: 'High' as const,
      confidence: 'High' as const,
      isPreferred: false,
      pros: 'No upfront investment; No disruption',
      cons: 'Continued security risks; Compliance gaps; Poor user experience',
    },
    {
      id: '2',
      name: 'Option A - Basic Solution',
      scopeSummary: 'Implement basic identity management with limited automation',
      capex: 450000,
      opexAnnual: 100000,
      totalInvestment: 550000,
      benefitsPlanned: 1200000,
      npv: 350000,
      roiPercent: 28,
      paybackMonths: 24,
      risk: 'Medium' as const,
      confidence: 'Medium' as const,
      isPreferred: false,
      pros: 'Lower cost; Faster implementation; Addresses core needs',
      cons: 'Limited automation; Manual workflows remain; Scalability issues',
    },
    {
      id: '3',
      name: 'Option B - Strategic IGA',
      scopeSummary: 'Deploy comprehensive IGA platform with full automation',
      capex: 1650000,
      opexAnnual: 200000,
      totalInvestment: 1850000,
      benefitsPlanned: 2850000,
      npv: 750000,
      roiPercent: 42.5,
      paybackMonths: 18,
      risk: 'Medium' as const,
      confidence: 'High' as const,
      isPreferred: true,
      pros: 'Full automation; Scalable; Comprehensive security; Future-ready',
      cons: 'Higher investment; Longer implementation; Change management required',
    },
  ];

  // Mock risk data
  const risks = [
    {
      id: '1',
      risk: 'Resistance to change from key stakeholders',
      category: 'Organizational',
      likelihood: 'High',
      impact: 'Medium',
      rating: 'High' as const,
      mitigation: 'Comprehensive change management program and executive sponsorship',
    },
    {
      id: '2',
      risk: 'Integration complexity with legacy systems',
      category: 'Technical',
      likelihood: 'Medium',
      impact: 'High',
      rating: 'High' as const,
      mitigation: 'Phased rollout approach with thorough testing',
    },
    {
      id: '3',
      risk: 'Resource availability and skills gap',
      category: 'Resource',
      likelihood: 'Medium',
      impact: 'Medium',
      rating: 'Medium' as const,
      mitigation: 'Early resource planning and vendor support engagement',
    },
    {
      id: '4',
      risk: 'Data quality issues in source systems',
      category: 'Data',
      likelihood: 'High',
      impact: 'Low',
      rating: 'Medium' as const,
      mitigation: 'Data cleansing phase before migration',
    },
    {
      id: '5',
      risk: 'Budget overruns due to scope creep',
      category: 'Financial',
      likelihood: 'Low',
      impact: 'High',
      rating: 'Medium' as const,
      mitigation: 'Strict change control process and contingency budget',
    },
  ];

  // Risk heatmap data
  const heatmapData = [
    { likelihood: 'High', impact: 'Low', count: 1, color: 'bg-amber-200' },
    { likelihood: 'High', impact: 'Medium', count: 1, color: 'bg-orange-300' },
    { likelihood: 'High', impact: 'High', count: 0, color: 'bg-red-100' },
    { likelihood: 'Medium', impact: 'Low', count: 0, color: 'bg-yellow-100' },
    { likelihood: 'Medium', impact: 'Medium', count: 1, color: 'bg-amber-200' },
    { likelihood: 'Medium', impact: 'High', count: 1, color: 'bg-orange-300' },
    { likelihood: 'Low', impact: 'Low', count: 0, color: 'bg-green-100' },
    { likelihood: 'Low', impact: 'Medium', count: 0, color: 'bg-yellow-100' },
    { likelihood: 'Low', impact: 'High', count: 1, color: 'bg-amber-200' },
  ];

  const getRiskColor = (rating: string) => {
    switch (rating) {
      case 'Critical': return 'bg-red-100 text-red-700';
      case 'High': return 'bg-orange-100 text-orange-700';
      case 'Medium': return 'bg-amber-100 text-amber-700';
      case 'Low': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      {!hideHeader && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-[1600px] mx-auto px-8 py-6">
            {/* Breadcrumb */}
            <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#" className="text-slate-600 hover:text-[#742774]">
                  Business Cases
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#" className="text-slate-600 hover:text-[#742774]">
                  {businessCase.title}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-slate-900">Risks & Options</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Title and Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {onBack && (
                <Button variant="ghost" size="sm" onClick={onBack} className="h-8 w-8 p-0">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <h1 className="text-slate-900">Risks & Options</h1>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export Analysis
            </Button>
          </div>
        </div>
      </div>
      )}

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-8 py-6 space-y-6">
        {/* Options Comparison Cards */}
        <div>
          <h2 className="text-slate-900 mb-4">Options Comparison</h2>
          <div className="grid grid-cols-3 gap-4">
            {options.map((option) => (
              <Card 
                key={option.id} 
                className={`p-6 shadow-sm border-2 ${
                  option.isPreferred 
                    ? 'border-[#742774] bg-gradient-to-br from-purple-50 to-white' 
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-slate-900 mb-1">{option.name}</h3>
                    {option.isPreferred && (
                      <Badge className="bg-[#742774] text-white">Recommended</Badge>
                    )}
                  </div>
                  {option.isPreferred && <CheckCircle2 className="h-5 w-5 text-[#742774]" />}
                </div>

                <p className="text-slate-600 mb-4">{option.scopeSummary}</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <div className="text-xs text-slate-500">Investment</div>
                    <div className="text-slate-900">{formatCurrency(option.totalInvestment)}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-slate-500">NPV</div>
                      <div className="text-slate-900">{formatCurrency(option.npv)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">ROI</div>
                      <div className="text-slate-900">{option.roiPercent}%</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Risk Level</div>
                    <Badge className={getRiskColor(option.risk)}>{option.risk}</Badge>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs text-slate-700">Pros</span>
                    </div>
                    <p className="text-slate-600">{option.pros}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="h-4 w-4 text-red-600" />
                      <span className="text-xs text-slate-700">Cons</span>
                    </div>
                    <p className="text-slate-600">{option.cons}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Risk Heatmap and Summary */}
        <div className="grid grid-cols-3 gap-6">
          {/* Risk Heatmap */}
          <Card className="p-6 shadow-sm border border-slate-200 col-span-2">
            {/* Category Alignment Label */}
            <div className="mb-3 inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
              <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
                Category Alignment Heatmap
              </span>
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <h2 className="text-slate-900">Risk Heatmap</h2>
            </div>
            
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-2">
                <div></div>
                <div className="text-center text-xs text-slate-600">Low Impact</div>
                <div className="text-center text-xs text-slate-600">Medium Impact</div>
                <div className="text-center text-xs text-slate-600">High Impact</div>
              </div>

              {['High', 'Medium', 'Low'].map((likelihood) => (
                <div key={likelihood} className="grid grid-cols-4 gap-2">
                  <div className="text-xs text-slate-600 flex items-center">{likelihood} Likelihood</div>
                  {['Low', 'Medium', 'High'].map((impact) => {
                    const cell = heatmapData.find(
                      (d) => d.likelihood === likelihood && d.impact === impact
                    );
                    return (
                      <div
                        key={`${likelihood}-${impact}`}
                        className={`h-20 rounded-lg border-2 border-slate-200 flex items-center justify-center ${cell?.color || 'bg-slate-50'}`}
                      >
                        {cell && cell.count > 0 && (
                          <span className="text-slate-900">{cell.count}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-green-100 border border-slate-200"></div>
                <span className="text-xs text-slate-600">Low</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-amber-200 border border-slate-200"></div>
                <span className="text-xs text-slate-600">Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-orange-300 border border-slate-200"></div>
                <span className="text-xs text-slate-600">High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-red-400 border border-slate-200"></div>
                <span className="text-xs text-slate-600">Critical</span>
              </div>
            </div>
          </Card>

          {/* Risk Summary Stats */}
          <Card className="p-6 shadow-sm border border-slate-200">
            <h3 className="text-slate-900 mb-4">Risk Summary</h3>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="text-xs text-red-700 mb-1">Critical Risks</div>
                <div className="text-red-900 text-2xl">0</div>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="text-xs text-orange-700 mb-1">High Risks</div>
                <div className="text-orange-900 text-2xl">2</div>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="text-xs text-amber-700 mb-1">Medium Risks</div>
                <div className="text-amber-900 text-2xl">3</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="text-xs text-green-700 mb-1">Low Risks</div>
                <div className="text-green-900 text-2xl">0</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Risk Table */}
        <Card className="p-6 shadow-sm border border-slate-200">
          {/* Sortable Table Label */}
          <div className="mb-3 inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
            <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
              Sortable Table
            </span>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-[#742774]" />
            <h2 className="text-slate-900">Risk Register</h2>
          </div>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead>Risk</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Likelihood</TableHead>
                  <TableHead>Impact</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Mitigation Strategy</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {risks.map((risk) => (
                  <TableRow key={risk.id}>
                    <TableCell className="max-w-xs">{risk.risk}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-slate-50">
                        {risk.category}
                      </Badge>
                    </TableCell>
                    <TableCell>{risk.likelihood}</TableCell>
                    <TableCell>{risk.impact}</TableCell>
                    <TableCell>
                      <Badge className={getRiskColor(risk.rating)}>
                        {risk.rating}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-md">{risk.mitigation}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Impacts & Dependencies Grid */}
        <div>
          <h2 className="text-slate-900 mb-4">Impacts & Dependencies</h2>
          <div className="grid grid-cols-2 gap-4">
            {/* User Impacts */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Users className="h-5 w-5 text-blue-600" />
                <h3 className="text-slate-900">User Impacts</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>All staff will use new self-service portal for access requests</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>Managers required to complete quarterly access reviews</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>Training required for IT support staff on new workflows</span>
                </li>
              </ul>
            </Card>

            {/* System Impacts */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Server className="h-5 w-5 text-purple-600" />
                <h3 className="text-slate-900">System Impacts</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>Integration with HR system, Active Directory, Azure AD</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>API connections to 20+ mission-critical applications</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600">•</span>
                  <span>New database infrastructure for identity data warehouse</span>
                </li>
              </ul>
            </Card>

            {/* Compliance Impacts */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <FileCheck className="h-5 w-5 text-emerald-600" />
                <h3 className="text-slate-900">Compliance Impacts</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  <span>Enables ISO 27001 certification for access governance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  <span>GDPR compliance for identity data management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  <span>Audit trail for regulatory reporting requirements</span>
                </li>
              </ul>
            </Card>

            {/* Key Dependencies */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Link className="h-5 w-5 text-orange-600" />
                <h3 className="text-slate-900">Key Dependencies</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">•</span>
                  <span>HR system upgrade project (Q1 2025 completion)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">•</span>
                  <span>Network infrastructure enhancement initiative</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">•</span>
                  <span>Executive sponsorship and budget approval</span>
                </li>
              </ul>
            </Card>

            {/* Assumptions */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-amber-600" />
                <h3 className="text-slate-900">Assumptions</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600">•</span>
                  <span>Vendor support available throughout implementation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600">•</span>
                  <span>Required internal resources can be allocated</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600">•</span>
                  <span>No major organizational restructure during project</span>
                </li>
              </ul>
            </Card>

            {/* Constraints */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Lock className="h-5 w-5 text-red-600" />
                <h3 className="text-slate-900">Constraints</h3>
              </div>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Must complete by September 2025 for audit compliance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Budget cap at $2M total investment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Limited availability of specialized identity management skills</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
