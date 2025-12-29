import { 
  DollarSign, 
  TrendingUp, 
  ArrowLeft,
  Download,
  PieChart,
  BarChart3
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './ui/breadcrumb';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { BusinessCase } from '../types/business-case';
import { BarChart, Bar, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface FinancialsBenefitsViewProps {
  businessCase: BusinessCase;
  onBack?: () => void;
  hideHeader?: boolean;
}

export function FinancialsBenefitsView({ businessCase, onBack, hideHeader = false }: FinancialsBenefitsViewProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Mock data for charts
  const investmentByYear = [
    { year: '2025', capex: 1650000, opex: 200000 },
    { year: '2026', capex: 450000, opex: 250000 },
    { year: '2027', capex: 150000, opex: 250000 },
  ];

  const benefitsBreakdown = [
    { name: 'Financial', value: 1200000, color: '#10b981' },
    { name: 'Productivity', value: 950000, color: '#3b82f6' },
    { name: 'Compliance', value: 450000, color: '#f59e0b' },
    { name: 'CX Improvement', value: 250000, color: '#8b5cf6' },
  ];

  const benefitsTimeline = [
    { year: '2025', cumulative: 800000 },
    { year: '2026', cumulative: 1850000 },
    { year: '2027', cumulative: 2850000 },
    { year: '2028', cumulative: 3450000 },
    { year: '2029', cumulative: 4100000 },
  ];

  // Sample line items
  const investmentLineItems = businessCase.financialLineItems?.slice(0, 10) || [];
  const benefitLineItems = businessCase.benefitLineItems?.slice(0, 10) || [];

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
                <BreadcrumbPage className="text-slate-900">Financials & Benefits</BreadcrumbPage>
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
              <h1 className="text-slate-900">Financials & Benefits</h1>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>
      </div>
      )}

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-8 py-6 space-y-6">
        {/* Financial Summary Tiles */}
        <div className="grid grid-cols-7 gap-4">
          {/* Summary Metric Tiles Label */}
          <div className="col-span-7 mb-2">
            <div className="inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
              <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
                Summary Metric Tiles
              </span>
            </div>
          </div>
          
          <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-purple-50 to-white">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-[#742774]" />
              <div className="text-xs text-[#742774]">Total Investment</div>
            </div>
            <div className="text-slate-900 text-xl" style={{ fontWeight: 700 }}>
              {formatCurrency(businessCase.capexTotal + businessCase.opexTotal)}
            </div>
          </Card>

          <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-indigo-50 to-white">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 className="h-4 w-4 text-indigo-600" />
              <div className="text-xs text-indigo-700">CAPEX</div>
            </div>
            <div className="text-slate-900 text-xl" style={{ fontWeight: 700 }}>
              {formatCurrency(businessCase.capexTotal)}
            </div>
          </Card>

          <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 className="h-4 w-4 text-blue-600" />
              <div className="text-xs text-blue-700">OPEX</div>
            </div>
            <div className="text-slate-900 text-xl" style={{ fontWeight: 700 }}>
              {formatCurrency(businessCase.opexTotal)}
            </div>
          </Card>

          <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-emerald-50 to-white">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              <div className="text-xs text-emerald-700">Total Benefits</div>
            </div>
            <div className="text-slate-900 text-xl" style={{ fontWeight: 700 }}>
              {formatCurrency(businessCase.benefitPlannedTotal)}
            </div>
          </Card>

          <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-teal-50 to-white">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-teal-600" />
              <div className="text-xs text-teal-700">NPV</div>
            </div>
            <div className="text-slate-900 text-xl" style={{ fontWeight: 700 }}>
              {formatCurrency(businessCase.npv)}
            </div>
          </Card>

          <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-cyan-50 to-white">
            <div className="flex items-center gap-2 mb-1">
              <PieChart className="h-4 w-4 text-cyan-600" />
              <div className="text-xs text-cyan-700">ROI</div>
            </div>
            <div className="text-slate-900 text-xl" style={{ fontWeight: 700 }}>
              {businessCase.roiPercent}%
            </div>
          </Card>

          <Card className="p-4 shadow-sm border border-slate-200 bg-gradient-to-br from-amber-50 to-white">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-4 w-4 text-amber-600" />
              <div className="text-xs text-amber-700">Payback</div>
            </div>
            <div className="text-slate-900 text-xl" style={{ fontWeight: 700 }}>
              {businessCase.paybackMonths}m
            </div>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6">
          {/* Investment Breakdown Chart */}
          <Card className="p-6 shadow-sm border border-slate-200">
            {/* Grouped Bar Chart Label */}
            <div className="mb-3 inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
              <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
                Grouped Bar Chart
              </span>
            </div>
            
            <h2 className="text-slate-900 mb-4">Investment Breakdown by Year</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={investmentByYear}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" stroke="#64748b" />
                <YAxis stroke="#64748b" tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
                <Tooltip 
                  formatter={(value: any) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="capex" fill="#742774" name="CAPEX" radius={[4, 4, 0, 0]} />
                <Bar dataKey="opex" fill="#3b82f6" name="OPEX" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Benefits Breakdown Chart */}
          <Card className="p-6 shadow-sm border border-slate-200">
            {/* Standard Pie Chart Label */}
            <div className="mb-3 inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
              <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
                Standard Pie Chart
              </span>
            </div>
            
            <h2 className="text-slate-900 mb-4">Benefits Breakdown by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={benefitsBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {benefitsBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Benefits Timeline */}
        <Card className="p-6 shadow-sm border border-slate-200">
          {/* Simple Line Chart Label */}
          <div className="mb-3 inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
            <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
              Simple Line Chart
            </span>
          </div>
          
          <h2 className="text-slate-900 mb-4">Cumulative Benefits Timeline</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={benefitsTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" stroke="#64748b" />
              <YAxis stroke="#64748b" tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
              <Tooltip 
                formatter={(value: any) => formatCurrency(value)}
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="cumulative" 
                stroke="#10b981" 
                strokeWidth={3}
                name="Cumulative Benefits"
                dot={{ fill: '#10b981', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Investment Line Items Table */}
        <Card className="p-6 shadow-sm border border-slate-200">
          {/* Sortable Table Label */}
          <div className="mb-3 inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
            <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
              Sortable Table
            </span>
          </div>
          
          <h2 className="text-slate-900 mb-4">Investment Line Items</h2>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead>Cost Pool</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Workstream</TableHead>
                  <TableHead className="text-right">Y1</TableHead>
                  <TableHead className="text-right">Y2</TableHead>
                  <TableHead className="text-right">Y3</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {investmentLineItems.length > 0 ? (
                  investmentLineItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.costPool}</TableCell>
                      <TableCell>{item.item}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-xs ${
                          item.expenseType === 'CAPEX' 
                            ? 'bg-purple-100 text-purple-700' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {item.expenseType}
                        </span>
                      </TableCell>
                      <TableCell>{item.workstream}</TableCell>
                      <TableCell className="text-right">{formatCurrency(item.y1)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(item.y2)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(item.y3)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(item.forecastTotal)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-slate-500 py-8">
                      No investment line items available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Benefits Line Items Table */}
        <Card className="p-6 shadow-sm border border-slate-200">
          {/* Sortable Table Label */}
          <div className="mb-3 inline-block px-3 py-1 rounded" style={{ backgroundColor: '#C7CD33' }}>
            <span style={{ color: '#E32525', fontSize: '13px', fontWeight: 700 }}>
              Sortable Table
            </span>
          </div>
          
          <h2 className="text-slate-900 mb-4">Benefits Itemisation</h2>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead>Benefit Item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead className="text-right">Y1</TableHead>
                  <TableHead className="text-right">Y2</TableHead>
                  <TableHead className="text-right">Y3</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {benefitLineItems.length > 0 ? (
                  benefitLineItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.benefitItem}</TableCell>
                      <TableCell>{item.tier2Category}</TableCell>
                      <TableCell>{item.owner}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-xs ${
                          item.confidence === 'High' 
                            ? 'bg-emerald-100 text-emerald-700' 
                            : item.confidence === 'Medium'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}>
                          {item.confidence}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(item.y1)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(item.y2)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(item.y3)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(item.totalBenefitForecast)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-slate-500 py-8">
                      No benefit line items available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
}
