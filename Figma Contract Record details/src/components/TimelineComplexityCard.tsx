import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Clock, Zap, AlertTriangle } from 'lucide-react';
import { cn } from './ui/utils';

interface TimelineComplexityCardProps {
  startDate?: string;
  endDate?: string;
  deliveryDuration?: number; // in months
  timeToValue?: number; // score 1-10
  overallComplexity?: 'Low' | 'Medium' | 'High' | 'Critical';
  complexityDrivers?: string[];
}

export function TimelineComplexityCard({
  startDate,
  endDate,
  deliveryDuration,
  timeToValue,
  overallComplexity = 'Medium',
  complexityDrivers = [
    'Multi-System Integration',
    'Process Re-engineering',
    'Security & Compliance'
  ]
}: TimelineComplexityCardProps) {
  // Format dates
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'TBD';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Calculate delivery duration if not provided
  const duration = deliveryDuration || (startDate && endDate 
    ? Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24 * 30))
    : undefined);

  // Get complexity badge styling
  const getComplexityColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'border-green-200 bg-green-50 text-green-700';
      case 'Medium':
        return 'border-amber-200 bg-amber-50 text-amber-700';
      case 'High':
        return 'border-orange-200 bg-orange-50 text-orange-700';
      case 'Critical':
        return 'border-red-200 bg-red-50 text-red-700';
      default:
        return 'border-slate-200 bg-slate-50 text-slate-700';
    }
  };

  // Get time-to-value color
  const getTimeToValueColor = (score?: number) => {
    if (!score) return 'border-slate-200 bg-slate-50 text-slate-700';
    if (score >= 8) return 'border-green-200 bg-green-50 text-green-700';
    if (score >= 5) return 'border-amber-200 bg-amber-50 text-amber-700';
    return 'border-red-200 bg-red-50 text-red-700';
  };

  return (
    <Card className="w-full bg-white rounded-2xl shadow-sm border border-slate-200">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100">
        <h2 className="text-slate-900 font-semibold text-sm">Timeline & Complexity</h2>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
        {/* Column 1: Timeline */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 mb-2">
            <div className="h-6 w-6 rounded-lg bg-purple-50 flex items-center justify-center">
              <Calendar className="h-3.5 w-3.5 text-[#742774]" />
            </div>
            <h3 className="text-slate-900 font-semibold text-xs">Timeline</h3>
          </div>

          {/* Timeline Fields */}
          <div className="space-y-2">
            {/* Start Date */}
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-xs">Start Date</span>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3 w-3 text-slate-400" />
                <span className="text-slate-900 text-xs">{formatDate(startDate)}</span>
              </div>
            </div>

            {/* End Date */}
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-xs">End Date</span>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3 w-3 text-slate-400" />
                <span className="text-slate-900 text-xs">{formatDate(endDate)}</span>
              </div>
            </div>

            {/* Delivery Duration */}
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-xs">Delivery Duration</span>
              <Badge 
                variant="outline" 
                className="border-purple-200 bg-purple-50 text-[#742774] px-2 py-0.5 rounded-full text-xs h-5"
              >
                <Clock className="h-2.5 w-2.5 mr-1" />
                {duration ? `${duration} months` : 'TBD'}
              </Badge>
            </div>

            {/* Time-to-Value */}
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-xs">Time-to-Value</span>
              <Badge 
                variant="outline" 
                className={cn(
                  "px-2 py-0.5 rounded-full transition-colors text-xs h-5",
                  getTimeToValueColor(timeToValue)
                )}
              >
                <Zap className="h-2.5 w-2.5 mr-1" />
                {timeToValue ? `${timeToValue}/10` : 'Not Scored'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Column 2: Complexity Assessment */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 mb-2">
            <div className="h-6 w-6 rounded-lg bg-orange-50 flex items-center justify-center">
              <AlertTriangle className="h-3.5 w-3.5 text-orange-600" />
            </div>
            <h3 className="text-slate-900 font-semibold text-xs">Complexity Assessment</h3>
          </div>

          {/* Complexity Fields */}
          <div className="space-y-2">
            {/* Overall Complexity */}
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-xs">Overall Complexity</span>
              <Badge 
                variant="outline" 
                className={cn(
                  "px-2 py-0.5 rounded-full transition-colors font-medium text-xs h-5",
                  getComplexityColor(overallComplexity)
                )}
              >
                {overallComplexity}
              </Badge>
            </div>

            {/* Complexity Drivers */}
            <div className="space-y-1.5">
              <span className="text-slate-600 font-medium text-xs block">Complexity Drivers</span>
              <div className="flex flex-wrap gap-1.5">
                {complexityDrivers.map((driver, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="border-purple-200 bg-white text-[#742774] hover:bg-purple-50 px-2 py-0.5 rounded-full transition-colors text-xs"
                  >
                    {driver}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Hint */}
      <div className="px-4 py-2 bg-slate-50/50 border-t border-slate-100 rounded-b-2xl">
        <p className="text-slate-500 text-xs">
          Timeline & Complexity provides a high-level delivery overview and helps assess implementation challenges.
        </p>
      </div>
    </Card>
  );
}
