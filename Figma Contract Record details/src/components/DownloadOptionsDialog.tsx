import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Download, FileSpreadsheet, TrendingUp, DollarSign, Package } from 'lucide-react';
import { Card } from './ui/card';
import { cn } from './ui/utils';

interface DownloadOptionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDownloadAll: () => void;
  onDownloadFinancials: () => void;
  onDownloadBenefits: () => void;
  businessCaseId: string;
}

export function DownloadOptionsDialog({
  open,
  onOpenChange,
  onDownloadAll,
  onDownloadFinancials,
  onDownloadBenefits,
  businessCaseId
}: DownloadOptionsDialogProps) {
  const [selectedOption, setSelectedOption] = useState<'all' | 'financials' | 'benefits'>('all');

  const handleDownload = () => {
    switch (selectedOption) {
      case 'all':
        onDownloadAll();
        break;
      case 'financials':
        onDownloadFinancials();
        break;
      case 'benefits':
        onDownloadBenefits();
        break;
    }
    onOpenChange(false);
  };

  const downloadOptions = [
    {
      id: 'all' as const,
      icon: Package,
      title: 'Download All',
      description: 'Complete business case data including general info, financials, benefits, options, risks, and requirements',
      badge: 'Complete Package',
      badgeColor: 'bg-purple-100 text-[#742774]'
    },
    {
      id: 'financials' as const,
      icon: DollarSign,
      title: 'Download Financials',
      description: 'Investment costs, operating costs, and total cost analysis across all options',
      badge: 'Costs Only',
      badgeColor: 'bg-blue-100 text-blue-700'
    },
    {
      id: 'benefits' as const,
      icon: TrendingUp,
      title: 'Download Benefits',
      description: 'Financial benefits, non-financial benefits, and ROI analysis across all options',
      badge: 'Benefits Only',
      badgeColor: 'bg-green-100 text-green-700'
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#742774] to-purple-600 flex items-center justify-center">
              <Download className="h-5 w-5 text-white" />
            </div>
            <div>
              <div>Export Business Case Data</div>
              <div className="text-sm font-normal text-slate-500 mt-0.5">
                {businessCaseId}
              </div>
            </div>
          </DialogTitle>
          <DialogDescription>
            Select what you'd like to export. Data will be downloaded as a CSV file.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-4">
          {downloadOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedOption === option.id;
            
            return (
              <Card
                key={option.id}
                className={cn(
                  "p-4 cursor-pointer transition-all border-2",
                  isSelected
                    ? "border-[#742774] bg-purple-50 shadow-md"
                    : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
                )}
                onClick={() => setSelectedOption(option.id)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0",
                      isSelected
                        ? "bg-gradient-to-br from-[#742774] to-purple-600 shadow-lg"
                        : "bg-gradient-to-br from-slate-100 to-slate-200"
                    )}
                  >
                    <Icon className={cn("h-6 w-6", isSelected ? "text-white" : "text-slate-600")} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={cn("font-semibold", isSelected ? "text-[#742774]" : "text-slate-900")}>
                        {option.title}
                      </h4>
                      <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", option.badgeColor)}>
                        {option.badge}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div
                      className={cn(
                        "h-5 w-5 rounded-full border-2 transition-all",
                        isSelected
                          ? "border-[#742774] bg-[#742774]"
                          : "border-slate-300 bg-white"
                      )}
                    >
                      {isSelected && (
                        <svg
                          className="h-full w-full text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FileSpreadsheet className="h-4 w-4" />
            <span>Excel-compatible CSV format</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDownload}
              className="gap-2 shadow-sm"
              style={{ backgroundColor: '#742774' }}
            >
              <Download className="h-4 w-4" />
              Download {selectedOption === 'all' ? 'All' : selectedOption === 'financials' ? 'Financials' : 'Benefits'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
