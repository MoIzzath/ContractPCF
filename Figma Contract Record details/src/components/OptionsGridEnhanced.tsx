import { useState } from 'react';
import { OptionItem } from '../types/business-case';
import { Plus, Star, ExternalLink, Sliders, TrendingUp, AlertTriangle, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { cn } from './ui/utils';

interface OptionsGridEnhancedProps {
  options: OptionItem[];
  onChange: (options: OptionItem[]) => void;
  onViewDetails: (option: OptionItem) => void;
}

export function OptionsGridEnhanced({ options, onChange, onViewDetails }: OptionsGridEnhancedProps) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'score' | 'investment' | 'npv' | 'roi' | 'none'>('score');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleAddOption = () => {
    const newOption: OptionItem = {
      id: `opt-${Date.now()}`,
      optionId: `OPT-${String(options.length + 1).padStart(3, '0')}`,
      name: 'New Option',
      scopeSummary: '',
      timeToValueMonths: 0,
      capex: 0,
      opexAnnual: 0,
      totalInvestment: 0,
      benefitsPlanned: 0,
      npv: 0,
      roiPercent: 0,
      paybackMonths: 0,
      risk: 'Medium',
      confidence: 'Medium',
      isPreferred: false,
    };
    onChange([...options, newOption]);
  };

  const handleTogglePreferred = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedOptions = options.map(opt => ({
      ...opt,
      isPreferred: opt.id === id ? !opt.isPreferred : false // Only one preferred
    }));
    onChange(updatedOptions);
  };

  // Calculate option score (weighted assessment)
  const calculateOptionScore = (option: OptionItem): number => {
    // Weighted scoring: NPV (30%), ROI (25%), Risk (20%), Time-to-Value (15%), Confidence (10%)
    let score = 0;
    
    // NPV Score (0-30 points)
    if (option.npv > 5000000) score += 30;
    else if (option.npv > 1000000) score += 25;
    else if (option.npv > 500000) score += 20;
    else if (option.npv > 0) score += 15;
    else score += 5;

    // ROI Score (0-25 points)
    if (option.roiPercent > 100) score += 25;
    else if (option.roiPercent > 50) score += 20;
    else if (option.roiPercent > 25) score += 15;
    else if (option.roiPercent > 10) score += 10;
    else score += 5;

    // Risk Score (0-20 points, inverted - lower risk = higher score)
    if (option.risk === 'Low') score += 20;
    else if (option.risk === 'Medium') score += 15;
    else if (option.risk === 'High') score += 10;
    else score += 5;

    // Time-to-Value Score (0-15 points, inverted - faster = higher score)
    if (option.timeToValueMonths <= 6) score += 15;
    else if (option.timeToValueMonths <= 12) score += 12;
    else if (option.timeToValueMonths <= 24) score += 8;
    else score += 5;

    // Confidence Score (0-10 points)
    if (option.confidence === 'High') score += 10;
    else if (option.confidence === 'Medium') score += 7;
    else score += 4;

    return Math.round(score);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-700 bg-green-50 border-green-200';
    if (score >= 60) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (score >= 40) return 'text-yellow-700 bg-yellow-50 border-yellow-200';
    return 'text-orange-700 bg-orange-50 border-orange-200';
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getComplexityBadgeColor = (complexity: string) => {
    switch (complexity) {
      case 'High': return 'bg-red-100 text-red-800 border-red-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getStrategicFitColor = (fit: string) => {
    switch (fit) {
      case 'Excellent': return 'bg-green-100 text-green-800 border-green-300';
      case 'Good': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Fair': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Poor': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getComplexity = (option: OptionItem) => {
    // Based on investment and timeline
    if (option.totalInvestment > 5000000 || option.timeToValueMonths > 24) return 'High';
    if (option.totalInvestment > 1000000 || option.timeToValueMonths > 12) return 'Medium';
    return 'Low';
  };

  const getStrategicFit = (option: OptionItem) => {
    // Based on NPV and ROI
    if (option.npv > 5000000 && option.roiPercent > 50) return 'Excellent';
    if (option.npv > 1000000 && option.roiPercent > 25) return 'Good';
    if (option.npv > 0 && option.roiPercent > 10) return 'Fair';
    return 'Poor';
  };

  const countAssumptions = (option: OptionItem) => {
    return option.assumptions ? option.assumptions.split('\n').filter(a => a.trim()).length : 0;
  };

  const countRisks = (option: OptionItem) => {
    return option.keyRisks ? option.keyRisks.split('\n').filter(r => r.trim()).length : 0;
  };

  // Sort options
  const sortedOptions = [...options].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'score':
        comparison = calculateOptionScore(a) - calculateOptionScore(b);
        break;
      case 'investment':
        comparison = a.totalInvestment - b.totalInvestment;
        break;
      case 'npv':
        comparison = a.npv - b.npv;
        break;
      case 'roi':
        comparison = a.roiPercent - b.roiPercent;
        break;
      default:
        return 0;
    }
    
    return sortDirection === 'desc' ? -comparison : comparison;
  });

  const handleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDirection('desc');
    }
  };

  return (
    <div className="flex items-center justify-center h-full p-8">
      <div className="text-center max-w-md">

      </div>
    </div>
  );
}
