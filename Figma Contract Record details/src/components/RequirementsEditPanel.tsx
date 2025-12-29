import { useState, useEffect, useMemo } from 'react';
import { Requirement, REQUIREMENT_TYPES, PRIORITIES, STATUSES, COMPLEXITY_LEVELS } from '../types/requirements';
import { requirementsData } from '../data/requirements-data';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  X, 
  Save, 
  Trash2, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  AlertTriangle,
  Lightbulb,
  Zap,
  FileText,
  Search,
  Copy,
  Eye,
  ChevronDown,
  ChevronUp,
  TrendingUp
} from 'lucide-react';
import { cn } from './ui/utils';

interface RequirementsEditPanelProps {
  requirement: Requirement | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (requirement: Requirement) => void;
  onDelete: (requirementId: string) => void;
}

interface QualityScore {
  overall: number;
  topSuggestion: string | null;
}

// Lightweight AI Quality Analysis
function analyzeRequirementQuality(requirement: Requirement): QualityScore {
  let score = 100;
  let topSuggestion: string | null = null;
  
  const title = requirement.title || '';
  const description = requirement.description || '';
  const rationale = requirement.rationale || '';
  const acceptance = requirement.acceptanceCriteria || '';
  
  // Title quality
  if (title.length < 10) {
    score -= 25;
    if (!topSuggestion) topSuggestion = 'Expand title to be more descriptive (minimum 10 characters)';
  }
  
  // Description quality
  if (!description || description.length < 20) {
    score -= 25;
    if (!topSuggestion) topSuggestion = 'Add a detailed description explaining what is required';
  }
  
  // Acceptance criteria (most important)
  if (!acceptance || acceptance.length < 15) {
    score -= 30;
    if (!topSuggestion) topSuggestion = 'Define measurable acceptance criteria for validation';
  } else if (!acceptance.match(/\d+|<|>|%/)) {
    score -= 15;
    if (!topSuggestion) topSuggestion = 'Include quantifiable metrics in acceptance criteria (numbers, percentages, timeframes)';
  }
  
  // Rationale
  if (!rationale || rationale.length < 10) {
    score -= 15;
    if (!topSuggestion) topSuggestion = 'Add rationale explaining why this requirement is necessary';
  }
  
  // Modal verbs for clarity
  if (description && !description.match(/\b(must|shall|should|will)\b/i)) {
    score -= 10;
    if (!topSuggestion) topSuggestion = 'Use modal verbs (must, shall, should) to clarify requirement strength';
  }
  
  return {
    overall: Math.max(0, Math.min(100, score)),
    topSuggestion
  };
}

// Find top similar requirement
function findTopSimilarRequirement(
  currentReq: Requirement,
  allRequirements: Requirement[]
): { id: string; title: string; similarity: number } | null {
  if (!currentReq.title || currentReq.title.length < 5) return null;
  
  let topMatch: { id: string; title: string; similarity: number } | null = null;
  let maxSimilarity = 0;
  
  const currentWords = new Set(
    currentReq.title.toLowerCase().split(/\s+/).filter(w => w.length > 3)
  );
  
  for (const req of allRequirements) {
    if (req.id === currentReq.id || !req.title) continue;
    
    const reqWords = new Set(
      req.title.toLowerCase().split(/\s+/).filter(w => w.length > 3)
    );
    
    if (currentWords.size === 0 || reqWords.size === 0) continue;
    
    let overlap = 0;
    currentWords.forEach(word => {
      if (reqWords.has(word)) overlap++;
    });
    
    const similarity = (2 * overlap) / (currentWords.size + reqWords.size);
    
    if (similarity > maxSimilarity && similarity > 0.4) {
      maxSimilarity = similarity;
      topMatch = {
        id: req.id,
        title: req.title,
        similarity: Math.round(similarity * 100)
      };
    }
  }
  
  return topMatch;
}

// Find multiple similar requirements
function findSimilarRequirements(
  currentReq: Requirement,
  allRequirements: Requirement[],
  limit: number = 5
): Array<{ id: string; title: string; type: string; priority: string; similarity: number; description: string }> {
  if (!currentReq.title || currentReq.title.length < 5) return [];
  
  const matches: Array<{ id: string; title: string; type: string; priority: string; similarity: number; description: string }> = [];
  
  const currentWords = new Set(
    currentReq.title.toLowerCase().split(/\s+/).filter(w => w.length > 3)
  );
  
  for (const req of allRequirements) {
    if (req.id === currentReq.id || !req.title) continue;
    
    const reqWords = new Set(
      req.title.toLowerCase().split(/\s+/).filter(w => w.length > 3)
    );
    
    if (currentWords.size === 0 || reqWords.size === 0) continue;
    
    let overlap = 0;
    currentWords.forEach(word => {
      if (reqWords.has(word)) overlap++;
    });
    
    const similarity = (2 * overlap) / (currentWords.size + reqWords.size);
    
    if (similarity > 0.3) {
      matches.push({
        id: req.id,
        title: req.title,
        type: req.type,
        priority: req.priority,
        description: req.description || '',
        similarity: Math.round(similarity * 100)
      });
    }
  }
  
  return matches.sort((a, b) => b.similarity - a.similarity).slice(0, limit);
}

// Generate AI suggestions for requirement titles
function generateTitleSuggestions(
  currentText: string,
  allRequirements: Requirement[]
): string[] {
  if (currentText.length < 3) return [];
  
  const suggestions: string[] = [];
  const lowerText = currentText.toLowerCase();
  
  // Find requirements with similar keywords
  const keywords = lowerText.split(/\s+/).filter(w => w.length > 3);
  
  for (const req of allRequirements) {
    if (req.title.toLowerCase().includes(lowerText)) {
      suggestions.push(req.title);
    }
  }
  
  // Add smart variations based on common patterns
  if (lowerText.includes('user')) {
    suggestions.push('User authentication and authorization');
    suggestions.push('User profile management');
  }
  if (lowerText.includes('report')) {
    suggestions.push('Reporting and analytics dashboard');
    suggestions.push('Report generation and export');
  }
  if (lowerText.includes('data')) {
    suggestions.push('Data validation and integrity');
    suggestions.push('Data synchronization and migration');
  }
  
  return [...new Set(suggestions)].slice(0, 5);
}

export function RequirementsEditPanel({ 
  requirement, 
  isOpen, 
  onClose, 
  onSave, 
  onDelete 
}: RequirementsEditPanelProps) {
  const [formData, setFormData] = useState<Requirement | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [showSimilar, setShowSimilar] = useState(false);
  const [titleSuggestions, setTitleSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (requirement) {
      setFormData({ ...requirement });
      setHasChanges(false);
    }
  }, [requirement]);

  // Real-time quality analysis
  const qualityScore = useMemo(() => {
    if (!formData) return null;
    return analyzeRequirementQuality(formData);
  }, [formData]);

  // Find top similar requirement
  const topSimilar = useMemo(() => {
    if (!formData) return null;
    return findTopSimilarRequirement(formData, requirementsData);
  }, [formData?.title]);

  // Find multiple similar requirements
  const similarRequirements = useMemo(() => {
    if (!formData) return [];
    return findSimilarRequirements(formData, requirementsData, 5);
  }, [formData?.title]);

  // Auto-show similar panel if high similarity detected
  useEffect(() => {
    if (similarRequirements.length > 0 && similarRequirements[0].similarity > 60) {
      setShowSimilar(true);
    }
  }, [similarRequirements]);

  if (!isOpen || !formData) return null;

  const handleChange = (field: keyof Requirement, value: any) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
    setHasChanges(true);
  };

  const handleSave = () => {
    if (formData) {
      onSave(formData);
      setHasChanges(false);
    }
  };

  const handleDelete = () => {
    if (formData && confirm('Are you sure you want to delete this requirement?')) {
      onDelete(formData.id);
    }
  };

  const isNew = !requirement?.title;
  
  const getQualityColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  const getQualityIcon = (score: number) => {
    if (score >= 80) return <CheckCircle2 className="h-4 w-4" />;
    if (score >= 60) return <AlertTriangle className="h-4 w-4" />;
    return <AlertCircle className="h-4 w-4" />;
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/20 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Side Panel */}
      <div className="fixed right-0 top-0 bottom-0 w-[650px] bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-200">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800" />
          
          <div className="relative flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-semibold">
                  {isNew ? 'Create Requirement' : 'Edit Requirement'}
                </h2>
                {!isNew && (
                  <code className="text-xs text-purple-200 font-mono">{formData.id}</code>
                )}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0 text-white hover:bg-white/20 rounded-lg"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* AI Quality Indicator - Compact single line */}
        {qualityScore && (
          <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 via-white to-slate-50">
            <div className="px-6 py-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4" style={{ color: '#742774' }} />
                    <span className={cn("text-xl font-bold tabular-nums", getQualityColor(qualityScore.overall))}>
                      {qualityScore.overall}
                    </span>
                    <span className="text-xs text-slate-400">/100</span>
                  </div>
                  {qualityScore.topSuggestion && (
                    <div className="flex items-start gap-2 flex-1 min-w-0">
                      <Lightbulb className="h-3.5 w-3.5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-slate-600 line-clamp-1">{qualityScore.topSuggestion}</p>
                    </div>
                  )}
                  {!qualityScore.topSuggestion && qualityScore.overall >= 80 && (
                    <div className="flex items-center gap-1.5 text-xs text-green-600">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Excellent quality</span>
                    </div>
                  )}
                </div>
                {topSimilar && topSimilar.similarity >= 50 && (
                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-300 text-xs flex-shrink-0">
                    {topSimilar.similarity}% similar to {topSimilar.id}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200">
          <div className="flex items-center gap-2">
            {hasChanges && (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300 text-xs">
                Unsaved changes
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            {!isNew && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleDelete}
                className="gap-2 h-8 text-red-600 border-red-300 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
            )}
            <Button
              size="sm"
              onClick={handleSave}
              disabled={!hasChanges}
              className="gap-2 h-8 text-white"
              style={{ backgroundColor: '#742774' }}
            >
              <Save className="h-3.5 w-3.5" />
              Save
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="px-6 py-6 space-y-6">

              {/* Basic Information Section */}
              <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-[#742774] flex items-center justify-center">
                      <FileText className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-slate-900">Basic Information</h3>
                  </div>
                  {similarRequirements.length > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowSimilar(!showSimilar)}
                      className="text-xs gap-1.5"
                    >
                      <Search className="h-3.5 w-3.5" />
                      {similarRequirements.length} similar found
                      {showSimilar ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </Button>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-slate-700 flex items-center gap-1.5">
                    Title <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => {
                        handleChange('title', e.target.value);
                        const suggestions = generateTitleSuggestions(e.target.value, requirementsData);
                        setTitleSuggestions(suggestions);
                        setShowSuggestions(suggestions.length > 0 && e.target.value.length > 3);
                      }}
                      onFocus={() => {
                        if (titleSuggestions.length > 0) setShowSuggestions(true);
                      }}
                      onBlur={() => {
                        setTimeout(() => setShowSuggestions(false), 200);
                      }}
                      placeholder="e.g., User authentication with multi-factor verification"
                      className="bg-white border-slate-300 focus:border-purple-500 focus:ring-purple-500 transition-all"
                    />
                    {showSuggestions && titleSuggestions.length > 0 && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-300 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                        {titleSuggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="w-full text-left px-3 py-2 hover:bg-purple-50 text-sm border-b last:border-b-0 border-slate-100 transition-colors"
                            onClick={() => {
                              handleChange('title', suggestion);
                              setShowSuggestions(false);
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <Sparkles className="h-3.5 w-3.5 text-purple-500 flex-shrink-0" />
                              <span className="text-slate-700">{suggestion}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Lightbulb className="h-3 w-3" />
                      Keep it concise but descriptive enough to understand at a glance
                    </p>
                    {similarRequirements.length > 0 && similarRequirements[0].similarity > 70 && (
                      <p className="text-xs text-amber-600 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        High similarity detected
                      </p>
                    )}
                  </div>
                </div>

                {/* Similar Requirements Panel */}
                {showSimilar && similarRequirements.length > 0 && (
                  <div className="border border-amber-200 bg-amber-50/50 rounded-lg p-4 space-y-3 animate-in slide-in-from-top-2">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-amber-700" />
                      <span className="text-sm text-amber-900">Similar requirements in system</span>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {similarRequirements.map((similar) => (
                        <div 
                          key={similar.id}
                          className="bg-white border border-amber-200 rounded-lg p-3 space-y-2 hover:border-amber-300 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <code className="text-xs text-purple-700 font-mono bg-purple-50 px-1.5 py-0.5 rounded">
                                  {similar.id}
                                </code>
                                <Badge variant="outline" className="text-xs">
                                  {similar.similarity}% match
                                </Badge>
                              </div>
                              <p className="text-sm text-slate-900 mb-1 line-clamp-2">{similar.title}</p>
                              <p className="text-xs text-slate-600 line-clamp-2">{similar.description}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary" className="text-xs">
                                  {similar.type}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {similar.priority}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-7 w-7 p-0"
                                onClick={() => {
                                  handleChange('description', similar.description);
                                  handleChange('type', similar.type);
                                  handleChange('priority', similar.priority);
                                }}
                                title="Use as template"
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-amber-700 flex items-center gap-1 mt-2">
                      <Lightbulb className="h-3 w-3" />
                      Review these to avoid duplicates or use as inspiration
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-slate-700">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Provide a detailed explanation of what this requirement entails, including key features and functionality..."
                    className="bg-white border-slate-300 min-h-[100px] focus:border-purple-500 focus:ring-purple-500 transition-all resize-none"
                  />
                </div>
              </div>

              {/* Classification Section */}
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-200 p-5 space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                    <Zap className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-slate-900">Classification</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-slate-700">
                      Type <span className="text-red-500">*</span>
                    </Label>
                    <Select 
                      value={formData.type} 
                      onValueChange={(value) => handleChange('type', value)}
                    >
                      <SelectTrigger className="bg-white border-slate-300 focus:border-purple-500 focus:ring-purple-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {REQUIREMENT_TYPES.map(type => (
                          <SelectItem key={type} value={type}>
                            {type.charAt(0) + type.slice(1).toLowerCase()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-slate-500">Functional, Non-functional, etc.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority" className="text-slate-700 flex items-center gap-1.5">
                      Priority (MoSCoW) <span className="text-red-500">*</span>
                    </Label>
                    <Select 
                      value={formData.priority} 
                      onValueChange={(value) => handleChange('priority', value)}
                    >
                      <SelectTrigger className="bg-white border-slate-300 focus:border-purple-500 focus:ring-purple-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PRIORITIES.map(priority => (
                          <SelectItem key={priority} value={priority}>{priority}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-slate-500">Must/Should/Could/Won't have</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-slate-700">
                      Status
                    </Label>
                    <Select 
                      value={formData.status} 
                      onValueChange={(value) => handleChange('status', value)}
                    >
                      <SelectTrigger className="bg-white border-slate-300 focus:border-purple-500 focus:ring-purple-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUSES.map(status => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="complexity" className="text-slate-700">
                      Complexity
                    </Label>
                    <Select 
                      value={formData.complexity || 'Medium'} 
                      onValueChange={(value) => handleChange('complexity', value)}
                    >
                      <SelectTrigger className="bg-white border-slate-300 focus:border-purple-500 focus:ring-purple-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {COMPLEXITY_LEVELS.map(level => (
                          <SelectItem key={level} value={level}>{level}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Quality & Delivery Section */}
              <div className="bg-gradient-to-br from-green-50 to-white rounded-xl border border-green-200 p-5 space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-8 w-8 rounded-lg bg-green-600 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-slate-900">Quality & Delivery</h3>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rationale" className="text-slate-700">
                    Rationale
                  </Label>
                  <Textarea
                    id="rationale"
                    value={formData.rationale}
                    onChange={(e) => handleChange('rationale', e.target.value)}
                    placeholder="Explain why this requirement is necessary and what business value it provides..."
                    className="bg-white border-slate-300 min-h-[80px] focus:border-purple-500 focus:ring-purple-500 transition-all resize-none"
                  />
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Lightbulb className="h-3 w-3" />
                    Link to business objectives or user needs
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="acceptanceCriteria" className="text-slate-700 flex items-center gap-1.5">
                    Acceptance Criteria
                    <span className="text-xs text-slate-500 font-normal ml-1">(How will we know it's done?)</span>
                  </Label>
                  <Textarea
                    id="acceptanceCriteria"
                    value={formData.acceptanceCriteria || ''}
                    onChange={(e) => handleChange('acceptanceCriteria', e.target.value)}
                    placeholder="• System loads in under 2 seconds with 100 concurrent users&#10;• All form fields validate in real-time&#10;• Error messages are user-friendly and actionable"
                    className="bg-white border-slate-300 min-h-[100px] focus:border-purple-500 focus:ring-purple-500 transition-all resize-none"
                  />
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Use specific, measurable criteria (SMART format)
                  </p>
                </div>
              </div>

            </div>
          </ScrollArea>
        </div>

      </div>
    </>
  );
}
