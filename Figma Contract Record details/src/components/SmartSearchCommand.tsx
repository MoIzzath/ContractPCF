import { useEffect, useState } from 'react';
import {
  Search,
  FileText,
  DollarSign,
  User,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  History,
  ArrowRight,
} from 'lucide-react';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from './ui/command';
import { BusinessCase } from '../types/business-case';
import { Badge } from './ui/badge';

interface SmartSearchCommandProps {
  businessCases: BusinessCase[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectCase: (businessCase: BusinessCase) => void;
  onFilterApply: (filter: SearchFilter) => void;
}

export interface SearchFilter {
  type: 'status' | 'risk' | 'module' | 'financial' | 'search';
  value: string;
  label: string;
}

export function SmartSearchCommand({
  businessCases,
  open,
  onOpenChange,
  onSelectCase,
  onFilterApply,
}: SmartSearchCommandProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('alignx_recent_searches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save search to recent searches
  const saveSearch = (query: string) => {
    if (!query.trim()) return;
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('alignx_recent_searches', JSON.stringify(updated));
  };

  // Filter business cases based on search
  const filteredCases = businessCases.filter(bc => {
    const query = searchQuery.toLowerCase();
    return (
      bc.id.toLowerCase().includes(query) ||
      bc.title.toLowerCase().includes(query) ||
      (bc.sponsor || '').toLowerCase().includes(query) ||
      (bc.lead || '').toLowerCase().includes(query) ||
      (bc.module || '').toLowerCase().includes(query)
    );
  }).slice(0, 8);

  // AI-suggested quick filters based on natural language
  const smartSuggestions = [
    {
      label: 'High risk cases',
      icon: AlertTriangle,
      color: '#ef4444',
      action: () => onFilterApply({ type: 'risk', value: 'High', label: 'High Risk' }),
      matches: ['high risk', 'risky', 'dangerous', 'risk'],
    },
    {
      label: 'Approved cases',
      icon: CheckCircle2,
      color: '#10b981',
      action: () => onFilterApply({ type: 'status', value: 'Approved', label: 'Approved' }),
      matches: ['approved', 'green light', 'accepted'],
    },
    {
      label: 'Cases in review',
      icon: Clock,
      color: '#f59e0b',
      action: () => onFilterApply({ type: 'status', value: 'In Review', label: 'In Review' }),
      matches: ['review', 'pending', 'waiting'],
    },
    {
      label: 'Over $1M investment',
      icon: DollarSign,
      color: '#3b82f6',
      action: () => onFilterApply({ type: 'financial', value: '1000000', label: 'Over $1M' }),
      matches: ['expensive', 'large', 'million', '$1m', 'high investment'],
    },
    {
      label: 'Show all cases',
      icon: FileText,
      color: '#742774',
      action: () => onFilterApply({ type: 'search', value: '', label: 'All Cases' }),
      matches: ['all', 'everything', 'show all'],
    },
  ];

  // Filter suggestions based on query
  const relevantSuggestions = smartSuggestions.filter(s =>
    searchQuery.trim() === '' || s.matches.some(m => m.includes(searchQuery.toLowerCase()))
  ).slice(0, 4);

  const handleSelectCase = (bc: BusinessCase) => {
    saveSearch(bc.id);
    onSelectCase(bc);
    onOpenChange(false);
  };

  const handleQuickFilter = (suggestion: typeof smartSuggestions[0]) => {
    saveSearch(suggestion.label);
    suggestion.action();
    onOpenChange(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return '#10b981';
      case 'In Review':
        return '#f59e0b';
      case 'Draft':
        return '#64748b';
      default:
        return '#742774';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High':
        return '#ef4444';
      case 'Medium':
        return '#f59e0b';
      case 'Low':
        return '#10b981';
      default:
        return '#64748b';
    }
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount}`;
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput 
        placeholder="Search cases, apply filters, or use natural language..." 
        value={searchQuery}
        onValueChange={setSearchQuery}
      />
      <CommandList>
        <CommandEmpty>
          <div className="py-6 text-center">
            <Search className="h-8 w-8 mx-auto mb-2 text-slate-400" />
            <p className="text-sm text-slate-600">No results found</p>
            <p className="text-xs text-slate-500 mt-1">Try a different search term</p>
          </div>
        </CommandEmpty>

        {/* AI Smart Suggestions */}
        {relevantSuggestions.length > 0 && (
          <>
            <CommandGroup heading={
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" style={{ color: '#742774' }} />
                <span>Smart Suggestions</span>
              </div>
            }>
              {relevantSuggestions.map((suggestion, idx) => (
                <CommandItem
                  key={idx}
                  onSelect={() => handleQuickFilter(suggestion)}
                  className="flex items-center gap-3 py-3"
                >
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${suggestion.color}15` }}
                  >
                    <suggestion.icon className="h-4 w-4" style={{ color: suggestion.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm">{suggestion.label}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        {/* Business Cases Results */}
        {filteredCases.length > 0 && (
          <>
            <CommandGroup heading="Business Cases">
              {filteredCases.map((bc) => (
                <CommandItem
                  key={bc.id}
                  onSelect={() => handleSelectCase(bc)}
                  className="flex items-center gap-3 py-3"
                >
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: '#74277415' }}
                  >
                    <FileText className="h-4 w-4" style={{ color: '#742774' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{bc.id}</span>
                      <Badge
                        variant="outline"
                        className="text-xs px-1.5 py-0"
                        style={{
                          borderColor: getStatusColor(bc.status),
                          color: getStatusColor(bc.status),
                          backgroundColor: `${getStatusColor(bc.status)}10`,
                        }}
                      >
                        {bc.status}
                      </Badge>
                      {bc.riskRating && (
                        <Badge
                          variant="outline"
                          className="text-xs px-1.5 py-0"
                          style={{
                            borderColor: getRiskColor(bc.riskRating),
                            color: getRiskColor(bc.riskRating),
                            backgroundColor: `${getRiskColor(bc.riskRating)}10`,
                          }}
                        >
                          {bc.riskRating} Risk
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs text-slate-600 truncate">{bc.title}</div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                      {bc.sponsor && (
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {bc.sponsor}
                        </span>
                      )}
                      {(bc.capexTotal + bc.opexTotal) > 0 && (
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          {formatCurrency(bc.capexTotal + bc.opexTotal)}
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 flex-shrink-0" />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        {/* Recent Searches */}
        {recentSearches.length > 0 && searchQuery === '' && (
          <CommandGroup heading={
            <div className="flex items-center gap-1.5">
              <History className="h-3.5 w-3.5" />
              <span>Recent Searches</span>
            </div>
          }>
            {recentSearches.map((search, idx) => (
              <CommandItem
                key={idx}
                onSelect={() => setSearchQuery(search)}
                className="flex items-center gap-3 py-2"
              >
                <Clock className="h-4 w-4 text-slate-400" />
                <span className="text-sm">{search}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
