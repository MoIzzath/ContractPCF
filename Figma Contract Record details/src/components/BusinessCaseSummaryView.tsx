import { 
  ArrowLeft, 
  Edit, 
  Share2, 
  Download, 
  MoreVertical,
  Target,
  DollarSign,
  TrendingUp,
  Calendar,
  Building2,
  User,
  FileText,
  CheckCircle2
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './ui/breadcrumb';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { BusinessCase } from '../types/business-case';

interface BusinessCaseSummaryViewProps {
  businessCase: BusinessCase;
  onBack?: () => void;
  onEdit?: () => void;
  hideHeader?: boolean;
}

export function BusinessCaseSummaryView({ businessCase, onBack, onEdit, hideHeader = false }: BusinessCaseSummaryViewProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'In Review': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Approved': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'On Hold': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Basic': return 'bg-slate-100 text-slate-700';
      case 'Standard': return 'bg-blue-100 text-blue-700';
      case 'Complex': return 'bg-purple-100 text-purple-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  // Mock strategic objectives alignment data
  const strategicAlignment = [
    { objective: 'Digital Transformation', goal: 'Modernize Core Systems', alignment: 'High' },
    { objective: 'Operational Excellence', goal: 'Improve Efficiency by 25%', alignment: 'Medium' },
    { objective: 'Risk Management', goal: 'Reduce Security Incidents', alignment: 'High' },
  ];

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
                <BreadcrumbPage className="text-slate-900">{businessCase.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Title and Actions */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                {onBack && (
                  <Button variant="ghost" size="sm" onClick={onBack} className="h-8 w-8 p-0">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                )}
                <h1 className="text-slate-900">{businessCase.title}</h1>
              </div>
              <div className="flex items-center gap-2 ml-11">
                <Badge variant="outline" className={getStatusColor(businessCase.status)}>
                  {businessCase.status}
                </Badge>
                <Badge className={getPriorityColor(businessCase.priority)}>
                  {businessCase.priority}
                </Badge>
                <span className="text-slate-500">•</span>
                <span className="text-slate-600">{businessCase.id}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              {onEdit && (
                <Button 
                  size="sm" 
                  className="gap-2 bg-[#742774] hover:bg-[#5a1d5a]"
                  onClick={onEdit}
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </Button>
              )}
              <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>Archive</DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-8 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Main Content */}
          <div className="col-span-8 space-y-6">
            {/* Summary Card */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <h2 className="text-slate-900 mb-4">Summary</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-slate-500 mb-1">Owner</div>
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-[#742774] text-white flex items-center justify-center text-xs">
                      {businessCase.lead.charAt(0)}
                    </div>
                    <span className="text-slate-900">{businessCase.lead}</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Sponsor</div>
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">
                      {businessCase.sponsor.charAt(0)}
                    </div>
                    <span className="text-slate-900">{businessCase.sponsor}</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Case Type</div>
                  <div className="text-slate-900">{businessCase.type}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Stage</div>
                  <div className="text-slate-900">{businessCase.stage}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Complexity</div>
                  <div className="text-slate-900">{businessCase.priority}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Timeline</div>
                  <div className="text-slate-900">
                    {new Date(businessCase.plannedStartDate).toLocaleDateString()} - {new Date(businessCase.plannedEndDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </Card>

            {/* Problem Statement */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <h2 className="text-slate-900 mb-4">Problem Statement & Rationale</h2>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-slate-500 mb-2">Background</div>
                  <p className="text-slate-700 leading-relaxed">{businessCase.background}</p>
                </div>
                <Separator />
                <div>
                  <div className="text-xs text-slate-500 mb-2">Purpose</div>
                  <p className="text-slate-700 leading-relaxed">{businessCase.purpose}</p>
                </div>
                <Separator />
                <div>
                  <div className="text-xs text-slate-500 mb-2">Rationale</div>
                  <p className="text-slate-700 leading-relaxed">{businessCase.rationale}</p>
                </div>
              </div>
            </Card>

            {/* Objectives & Strategic Alignment */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-[#742774]" />
                <h2 className="text-slate-900">Objectives & Strategic Alignment</h2>
              </div>
              <div className="space-y-3">
                {strategicAlignment.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <div className="flex-1">
                      <div className="text-slate-900 mb-1">{item.objective}</div>
                      <div className="text-slate-600 flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        {item.goal}
                      </div>
                    </div>
                    <Badge 
                      className={
                        item.alignment === 'High' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-blue-100 text-blue-700'
                      }
                    >
                      {item.alignment} Alignment
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Expected Outcomes */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <h2 className="text-slate-900 mb-4">Expected Outcomes</h2>
              <p className="text-slate-700 leading-relaxed">{businessCase.expectedOutcomes}</p>
            </Card>

            {/* Notes & Activity */}
            <Card className="p-6 shadow-sm border border-slate-200">
              <h2 className="text-slate-900 mb-4">Notes & Activity</h2>
              <div className="space-y-3">
                {businessCase.notes && (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-amber-600 mt-0.5" />
                      <div>
                        <div className="text-slate-900 mb-1">Business Case Notes</div>
                        <p className="text-slate-700">{businessCase.notes}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="text-slate-500 text-center py-4">
                  No recent activity
                </div>
              </div>
            </Card>
          </div>

          {/* Right Sidebar - Financial Highlights */}
          <div className="col-span-4 space-y-4">
            {/* Total Investment */}
            <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-purple-50 to-white">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-[#742774]" />
                <div className="text-xs text-[#742774]">Total Investment {businessCase.projectStartYear && `(${businessCase.projectStartYear})`}</div>
              </div>
              <div className="text-slate-900" style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
                {formatCurrency(businessCase.capexTotal + businessCase.opexTotal)}
              </div>
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-200">
                <div className="flex-1">
                  <div className="text-xs text-slate-500">CAPEX {businessCase.projectStartYear && `(${businessCase.projectStartYear})`}</div>
                  <div className="text-slate-900">{formatCurrency(businessCase.capexTotal)}</div>
                </div>
                <div className="flex-1">
                  <div className="text-xs text-slate-500">OPEX {businessCase.projectStartYear && `(${businessCase.projectStartYear})`}</div>
                  <div className="text-slate-900">{formatCurrency(businessCase.opexTotal)}</div>
                </div>
              </div>
            </Card>

            {/* Expected Benefits */}
            <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-emerald-50 to-white">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                <div className="text-xs text-emerald-700">Expected Benefits</div>
              </div>
              <div className="text-slate-900" style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
                {formatCurrency(businessCase.benefitPlannedTotal)}
              </div>
              <div className="text-xs text-slate-600 mt-2">Over 3 years</div>
            </Card>

            {/* ROI */}
            <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-blue-50 to-white">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-5 w-5 text-blue-600" />
                <div className="text-xs text-blue-700">Return on Investment</div>
              </div>
              <div className="text-slate-900" style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
                {businessCase.roiPercent}%
              </div>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-200">
                <div className="flex-1">
                  <div className="text-xs text-slate-500">NPV</div>
                  <div className="text-slate-900">{formatCurrency(businessCase.npv)}</div>
                </div>
              </div>
            </Card>

            {/* Payback Period */}
            <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-amber-50 to-white">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-5 w-5 text-amber-600" />
                <div className="text-xs text-amber-700">Payback Period</div>
              </div>
              <div className="text-slate-900" style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
                {businessCase.paybackMonths} months
              </div>
              <div className="text-xs text-slate-600 mt-2">
                {(businessCase.paybackMonths / 12).toFixed(1)} years
              </div>
            </Card>

            {/* Quick Facts */}
            <Card className="p-4 shadow-sm border border-slate-200">
              <h3 className="text-slate-900 mb-3">Quick Facts</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-slate-400" />
                  <div>
                    <div className="text-xs text-slate-500">Portfolio</div>
                    <div className="text-slate-900">{businessCase.portfolio || 'Not assigned'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-400" />
                  <div>
                    <div className="text-xs text-slate-500">Confidence</div>
                    <div className="text-slate-900">{businessCase.confidenceLevel}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <div>
                    <div className="text-xs text-slate-500">Duration</div>
                    <div className="text-slate-900">{businessCase.estimatedEffort} days</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
