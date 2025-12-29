import { useState, useEffect } from 'react';
import { BusinessCase, FinancialLineItem, OptionItem, BenefitLineItem, ObjectiveItem, BusinessCaseStakeholder, ProjectStakeholder, StakeholderAnalysis, MaterialResource, EquipmentResource, OrganisationUnit, BusinessCapability, RiskItem } from '../types/business-case';
import { generateBusinessCaseId, getAllPortfolios, getPortfolioCode } from '../types/portfolio-config';
import { AuditLogEntry } from '../types/audit-history';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { FinancialGrid } from './FinancialGrid';
import { BenefitsGrid } from './BenefitsGrid';
import { OptionsGrid } from './OptionsGrid';
import { OptionsCardView } from './OptionsCardView';
import { OptionsScenarios } from './OptionsScenarios';
import { OptionsCompareView } from './OptionsCompareView';
import { OptionsBenefitsCompareView } from './OptionsBenefitsCompareView';
import { LinkObjectivesDialog } from './LinkObjectivesDialog';
import { AuditHistoryPanel } from './AuditHistoryPanel';
import { RequirementsTab } from './RequirementsTab';
import { ResourcesTab } from './ResourcesTab';
import { OrganisationCapabilityTab } from './OrganisationCapabilityTab';
import { RisksTab } from './RisksTab';
import { GovernanceTab } from './GovernanceTab';
import { StakeholderAnalysisSection } from './stakeholders/StakeholderAnalysisSection';
import { ProjectStakeholdersSection } from './stakeholders/ProjectStakeholdersSection';
import { BusinessCaseStakeholdersSection } from './stakeholders/BusinessCaseStakeholdersSection';
import { OrganisationSection } from './people/OrganisationSection';
import { CapabilitySection } from './people/CapabilitySection';
import { BusinessCaseSummaryView } from './BusinessCaseSummaryView';
import { FinancialsBenefitsView } from './FinancialsBenefitsView';
import { RisksOptionsView } from './RisksOptionsView';
import { TimelineComplexityCard } from './TimelineComplexityCard';
import { OptionInvestmentSection } from './OptionInvestmentSection';
import { OptionInvestmentCompareView } from './OptionInvestmentCompareView';
import { OptionOperatingCostsSection } from './OptionOperatingCostsSection';
import { OptionsTotalCostView } from './OptionsTotalCostView';
import { OptionFinancialBenefitsSection } from './OptionFinancialBenefitsSection';
import { DownloadOptionsDialog } from './DownloadOptionsDialog';
import { ApprovalTab } from './ApprovalTab';
import { FeedbackCommentPanel } from './FeedbackCommentPanel';
import { CommentableSection } from './CommentableSection';
import { FactsheetTab } from './FactsheetTab';
import { IntegrationsTab } from './IntegrationsTab';
import { masterObjectives } from '../data/objectives-data';
import { initiativesData } from '../data/initiatives-data';
import { feedbackCommentsData, getCommentsForBusinessCase, getCommentsForSection } from '../data/feedback-comments-data';
import { FeedbackComment, FeedbackReply } from '../types/feedback-comment';
import { 
  ArrowLeft, 
  Save, 
  Share2, 
  X, 
  Plus, 
  RefreshCw, 
  UserCheck, 
  Workflow,
  MessageSquare, 
  MoreHorizontal,
  Shield,
  Calendar,
  DollarSign,
  Target,
  AlertTriangle,
  Users,
  FileText,
  Link,
  Link2,
  TrendingUp,
  BarChart3,
  History,
  Check,
  ChevronsUpDown,
  Search,
  BookOpen,
  Sparkles,
  LayoutGrid,
  Paintbrush,
  Folder,
  ChevronDown,
  Camera,
  GitBranch,
  Clock,
  Settings,
  CheckCircle2,
  Activity,
  Building2,
  FileCheck,
  Table,
  Download,
  RotateCcw,
  Plug
} from 'lucide-react';
import { cn } from './ui/utils';

interface PowerAppsFormProps {
  businessCase: BusinessCase;
  onSave: (businessCase: BusinessCase) => void;
  onClose: () => void;
  isNew?: boolean;
  existingIds: string[];
  auditLogs: AuditLogEntry[];
  previousPage?: string;
}

export function PowerAppsForm({ businessCase, onSave, onClose, isNew = false, existingIds = [], auditLogs, previousPage = 'dashboard' }: PowerAppsFormProps) {
  const [formData, setFormData] = useState<BusinessCase>({
    ...businessCase,
    financialLineItems: businessCase.financialLineItems || [],
    operatingCostLineItems: businessCase.operatingCostLineItems || [],
    benefitLineItems: businessCase.benefitLineItems || [],
    options: businessCase.options || [],
    objectives: businessCase.objectives || []
  });
  const [activeTab, setActiveTab] = useState('general');
  const [overviewView, setOverviewView] = useState<'summary' | 'financials' | 'risks'>('summary');
  const [optionsViewMode, setOptionsViewMode] = useState<'cards' | 'grid'>('cards');
  const [investmentViewMode, setInvestmentViewMode] = useState<'sections' | 'comparison'>('sections');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isDownloadDialogOpen, setIsDownloadDialogOpen] = useState(false);
  const [isLinkObjectivesDialogOpen, setIsLinkObjectivesDialogOpen] = useState(false);
  const [isAuditHistoryOpen, setIsAuditHistoryOpen] = useState(false);
  const [initiativeComboboxOpen, setInitiativeComboboxOpen] = useState(false);
  const [initiativeSearchValue, setInitiativeSearchValue] = useState('');
  const [availableInitiatives, setAvailableInitiatives] = useState(initiativesData);
  const portfolios = getAllPortfolios();
  
  // Feedback comments state
  const [comments, setComments] = useState<FeedbackComment[]>(getCommentsForBusinessCase(formData.id || 'BC-FIN-2024-001'));
  const [isCommentPanelOpen, setIsCommentPanelOpen] = useState(false);
  const [showAddComment, setShowAddComment] = useState(false);
  const [newCommentSection, setNewCommentSection] = useState('');
  const [newCommentContent, setNewCommentContent] = useState('');
  const [replyingToComment, setReplyingToComment] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [isCommentsOpen, setIsCommentsOpen] = useState(true);
  const [isApprovalOpen, setIsApprovalOpen] = useState(true);
  const [isGovernanceControlsOpen, setIsGovernanceControlsOpen] = useState(true);

  // Document management state
  interface Document {
    id: string;
    name: string;
    type: string;
    modified: string;
    owner: string;
    icon: any;
  }

  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      name: 'Vendor quotation',
      type: 'PDF Document',
      modified: '2 days ago',
      owner: 'Sarah Johnson',
      icon: 'FileText'
    },
    {
      id: '2',
      name: 'Project proposal',
      type: 'PDF Document',
      modified: '5 days ago',
      owner: 'Michael Chen',
      icon: 'FileCheck'
    },
    {
      id: '3',
      name: 'RFP document',
      type: 'PDF Document',
      modified: '1 week ago',
      owner: 'Emily Rodriguez',
      icon: 'FileText'
    },
    {
      id: '4',
      name: 'Schedule',
      type: 'PDF Document',
      modified: '3 days ago',
      owner: 'David Park',
      icon: 'Calendar'
    }
  ]);

  const [isDocumentDrawerOpen, setIsDocumentDrawerOpen] = useState(false);
  const [documentForm, setDocumentForm] = useState({
    name: '',
    type: 'PDF Document',
    owner: 'Current User'
  });

  // RACI Matrix state
  type RACIValue = 'R' | 'A' | 'C' | 'I' | '';
  interface RACIPerson {
    id: string;
    name: string;
    role: string;
    assignments: { [deliverableId: string]: RACIValue };
  }
  interface RACIDeliverable {
    id: string;
    name: string;
  }

  const [raciDeliverables, setRaciDeliverables] = useState<RACIDeliverable[]>([
    { id: 'bc-dev', name: 'Business Case Document' },
    { id: 'req-gather', name: 'Requirements Specification' },
    { id: 'sol-design', name: 'Solution Design Document' },
    { id: 'impl', name: 'Implementation Plan' },
    { id: 'test-qa', name: 'Test Results & QA Report' },
    { id: 'change-mgmt', name: 'Change Management Plan' },
  ]);

  const [raciPeople, setRaciPeople] = useState<RACIPerson[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'Project Sponsor',
      assignments: {
        'bc-dev': 'A',
        'req-gather': 'I',
        'sol-design': 'I',
        'impl': 'I',
        'test-qa': 'I',
        'change-mgmt': 'A',
      }
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'Project Manager',
      assignments: {
        'bc-dev': 'R',
        'req-gather': 'A',
        'sol-design': 'A',
        'impl': 'A',
        'test-qa': 'A',
        'change-mgmt': 'R',
      }
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      role: 'Business Analyst',
      assignments: {
        'bc-dev': 'C',
        'req-gather': 'R',
        'sol-design': 'C',
        'impl': 'I',
        'test-qa': 'C',
        'change-mgmt': 'C',
      }
    },
    {
      id: '4',
      name: 'David Park',
      role: 'Technical Lead',
      assignments: {
        'bc-dev': 'C',
        'req-gather': 'C',
        'sol-design': 'R',
        'impl': 'R',
        'test-qa': 'R',
        'change-mgmt': 'I',
      }
    },
    {
      id: '5',
      name: 'Lisa Anderson',
      role: 'QA Manager',
      assignments: {
        'bc-dev': '',
        'req-gather': 'C',
        'sol-design': 'C',
        'impl': 'C',
        'test-qa': 'A',
        'change-mgmt': 'I',
      }
    },
  ]);

  const handleChange = (field: keyof BusinessCase, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  // Document management handlers
  const handleAddDocument = () => {
    if (!documentForm.name) return;
    const newDocument: Document = {
      id: Date.now().toString(),
      name: documentForm.name,
      type: documentForm.type,
      modified: 'Just now',
      owner: documentForm.owner,
      icon: 'FileText'
    };
    setDocuments([...documents, newDocument]);
    setDocumentForm({ name: '', type: 'PDF Document', owner: 'Current User' });
    setIsDocumentDrawerOpen(false);
    setHasUnsavedChanges(true);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(documents.filter(doc => doc.id !== id));
    setHasUnsavedChanges(true);
  };

  // RACI Matrix handlers
  const cycleRACIValue = (currentValue: RACIValue): RACIValue => {
    const sequence: RACIValue[] = ['R', 'A', 'C', 'I', ''];
    const currentIndex = sequence.indexOf(currentValue);
    return sequence[(currentIndex + 1) % sequence.length];
  };

  const handleRACIClick = (personId: string, activityId: string) => {
    setRaciPeople(prev => prev.map(person => {
      if (person.id === personId) {
        const currentValue = person.assignments[activityId] || '';
        return {
          ...person,
          assignments: {
            ...person.assignments,
            [activityId]: cycleRACIValue(currentValue)
          }
        };
      }
      return person;
    }));
    setHasUnsavedChanges(true);
  };

  const handleUpdatePersonName = (personId: string, newName: string) => {
    setRaciPeople(prev => prev.map(person => 
      person.id === personId ? { ...person, name: newName } : person
    ));
    setHasUnsavedChanges(true);
  };

  const handleUpdatePersonRole = (personId: string, newRole: string) => {
    setRaciPeople(prev => prev.map(person => 
      person.id === personId ? { ...person, role: newRole } : person
    ));
    setHasUnsavedChanges(true);
  };

  const handleAddPerson = () => {
    const newPerson: RACIPerson = {
      id: String(Date.now()),
      name: 'New Person',
      role: 'Role',
      assignments: raciDeliverables.reduce((acc, deliverable) => {
        acc[deliverable.id] = '';
        return acc;
      }, {} as { [deliverableId: string]: RACIValue })
    };
    setRaciPeople(prev => [...prev, newPerson]);
    setHasUnsavedChanges(true);
  };

  const handleDeletePerson = (personId: string) => {
    setRaciPeople(prev => prev.filter(person => person.id !== personId));
    setHasUnsavedChanges(true);
  };

  const handleAddDeliverable = () => {
    const newDeliverable: RACIDeliverable = {
      id: `deliverable-${Date.now()}`,
      name: 'New Deliverable'
    };
    setRaciDeliverables(prev => [...prev, newDeliverable]);
    // Add empty assignment for this deliverable to all people
    setRaciPeople(prev => prev.map(person => ({
      ...person,
      assignments: {
        ...person.assignments,
        [newDeliverable.id]: ''
      }
    })));
    setHasUnsavedChanges(true);
  };

  const handleUpdateDeliverableName = (deliverableId: string, newName: string) => {
    setRaciDeliverables(prev => prev.map(deliverable => 
      deliverable.id === deliverableId ? { ...deliverable, name: newName } : deliverable
    ));
    setHasUnsavedChanges(true);
  };

  const handleDeleteDeliverable = (deliverableId: string) => {
    setRaciDeliverables(prev => prev.filter(deliverable => deliverable.id !== deliverableId));
    // Remove this deliverable from all people's assignments
    setRaciPeople(prev => prev.map(person => {
      const { [deliverableId]: removed, ...remainingAssignments } = person.assignments;
      return {
        ...person,
        assignments: remainingAssignments
      };
    }));
    setHasUnsavedChanges(true);
  };

  const handleFinancialLineItemsChange = (lineItems: FinancialLineItem[]) => {
    // Recalculate totals from line items
    const capexTotal = lineItems.filter(item => item.expenseType === 'CAPEX').reduce((sum, item) => sum + item.amount, 0);
    const opexTotal = lineItems.filter(item => item.expenseType === 'OPEX').reduce((sum, item) => sum + item.amount, 0);
    
    setFormData(prev => ({
      ...prev,
      financialLineItems: lineItems,
      capexTotal,
      opexTotal
    }));
    setHasUnsavedChanges(true);
  };

  const handleOperatingCostLineItemsChange = (lineItems: FinancialLineItem[]) => {
    // Recalculate totals from operating cost line items
    const opexTotal = lineItems.reduce((sum, item) => {
      // Sum across all years for each line item
      const lineTotal = (item.y1 || 0) + (item.y2 || 0) + (item.y3 || 0) + (item.y4 || 0) + (item.y5 || 0);
      return sum + lineTotal;
    }, 0);
    
    setFormData(prev => ({
      ...prev,
      operatingCostLineItems: lineItems,
      opexTotal
    }));
    setHasUnsavedChanges(true);
  };

  const handleOptionsChange = (options: OptionItem[]) => {
    setFormData(prev => ({
      ...prev,
      options
    }));
    setHasUnsavedChanges(true);
  };

  const handleBenefitLineItemsChange = (lineItems: BenefitLineItem[]) => {
    // Recalculate totals from line items
    const benefitPlannedTotal = lineItems.reduce((sum, item) => sum + item.totalBenefitForecast, 0);
    const benefitActualTotal = lineItems.reduce((sum, item) => {
      const actual = (item.y1Actual || 0) + (item.y2Actual || 0) + (item.y3Actual || 0) + 
                     (item.y4Actual || 0) + (item.y5Actual || 0);
      return sum + actual;
    }, 0);
    
    setFormData(prev => ({
      ...prev,
      benefitLineItems: lineItems,
      benefitPlannedTotal,
      benefitActualTotal
    }));
    setHasUnsavedChanges(true);
  };

  const handleObjectivesChange = (objectives: ObjectiveItem[]) => {
    setFormData(prev => ({
      ...prev,
      objectives
    }));
    setHasUnsavedChanges(true);
  };

  const handleAddObjective = () => {
    // Generate next objective identifier
    const existingObjectives = formData.objectives || [];
    const maxNumber = existingObjectives.reduce((max, obj) => {
      const match = obj.objectiveIdentifier.match(/OBJ-\d+-(\d+)/);
      return match ? Math.max(max, parseInt(match[1])) : max;
    }, 0);
    const nextNumber = String(maxNumber + 1).padStart(3, '0');
    const currentYear = new Date().getFullYear();
    
    const newObjective: ObjectiveItem = {
      id: `obj-${Date.now()}`,
      objectiveIdentifier: `OBJ-${currentYear}-${nextNumber}`,
      name: '',
      statement: '',
      status: 'Draft',
      visionId: undefined,
      focusAreaId: undefined,
      parentObjectiveId: undefined,
      notes: '',
      isLinked: false
    };
    handleObjectivesChange([...(formData.objectives || []), newObjective]);
  };

  const handleLinkObjectives = (objectives: ObjectiveItem[]) => {
    handleObjectivesChange([...(formData.objectives || []), ...objectives]);
  };

  const handleDeleteObjective = (id: string) => {
    handleObjectivesChange((formData.objectives || []).filter(obj => obj.id !== id));
  };

  const handleUpdateObjective = (id: string, field: keyof ObjectiveItem, value: any) => {
    handleObjectivesChange(
      (formData.objectives || []).map(obj => 
        obj.id === id ? { ...obj, [field]: value } : obj
      )
    );
  };

  const handleCreateNewInitiative = () => {
    if (!initiativeSearchValue.trim()) return;

    // Generate new initiative ID
    const existingIds = availableInitiatives.map(i => parseInt(i.id.replace('INIT-', '')));
    const maxId = Math.max(...existingIds, 0);
    const newId = `INIT-${String(maxId + 1).padStart(3, '0')}`;

    // Create new initiative with default values
    const newInitiative = {
      id: newId,
      name: initiativeSearchValue.trim(),
      program: formData.program || 'General',
      status: 'Planning' as const,
      sponsor: 'TBD',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      description: ''
    };

    // Add to available initiatives
    setAvailableInitiatives(prev => [...prev, newInitiative]);

    // Set as selected initiative
    handleChange('initiative', newInitiative.name);
    if (!formData.program) {
      handleChange('program', newInitiative.program);
    }

    // Close the combobox
    setInitiativeComboboxOpen(false);
    setInitiativeSearchValue('');
  };

  const handleBCStakeholdersChange = (stakeholders: BusinessCaseStakeholder[]) => {
    setFormData(prev => ({
      ...prev,
      businessCaseStakeholders: stakeholders
    }));
    setHasUnsavedChanges(true);
  };

  const handleProjectStakeholdersChange = (stakeholders: ProjectStakeholder[]) => {
    setFormData(prev => ({
      ...prev,
      projectStakeholders: stakeholders
    }));
    setHasUnsavedChanges(true);
  };

  const handleStakeholderAnalysisChange = (analysis: StakeholderAnalysis[]) => {
    setFormData(prev => ({
      ...prev,
      stakeholderAnalysis: analysis
    }));
    setHasUnsavedChanges(true);
  };

  const handleMaterialResourcesChange = (resources: MaterialResource[]) => {
    setFormData(prev => ({
      ...prev,
      materialResources: resources
    }));
    setHasUnsavedChanges(true);
  };

  const handleEquipmentResourcesChange = (resources: EquipmentResource[]) => {
    setFormData(prev => ({
      ...prev,
      equipmentResources: resources
    }));
    setHasUnsavedChanges(true);
  };

  const handleOrganisationsChange = (organisations: OrganisationUnit[]) => {
    setFormData(prev => ({
      ...prev,
      organisations
    }));
    setHasUnsavedChanges(true);
  };

  const handleCapabilitiesChange = (capabilities: BusinessCapability[]) => {
    setFormData(prev => ({
      ...prev,
      capabilities
    }));
    setHasUnsavedChanges(true);
  };

  const handleRisksChange = (risks: RiskItem[]) => {
    setFormData(prev => ({
      ...prev,
      risks
    }));
    setHasUnsavedChanges(true);
  };

  const handleDeliveryTimelineRisksChange = (text: string) => {
    setFormData(prev => ({
      ...prev,
      deliveryTimelineRisks: text
    }));
    setHasUnsavedChanges(true);
  };

  const handleStrategicOrganisationalRisksChange = (text: string) => {
    setFormData(prev => ({
      ...prev,
      strategicOrganisationalRisks: text
    }));
    setHasUnsavedChanges(true);
  };

  // Feedback comment handlers
  const handleAddComment = (sectionId: string, sectionName: string, content: string) => {
    const newComment: FeedbackComment = {
      id: `comment-${Date.now()}`,
      businessCaseId: formData.id || 'BC-FIN-2024-001',
      sectionId,
      sectionName,
      content,
      author: 'You',
      authorAvatar: 'YO',
      timestamp: new Date(),
      resolved: false,
      reactions: [],
      replies: [],
      mentions: []
    };
    setComments(prev => [newComment, ...prev]);
  };

  const handleResolveComment = (commentId: string) => {
    setComments(prev =>
      prev.map(c => c.id === commentId ? { ...c, resolved: !c.resolved } : c)
    );
  };

  const handleReplyToComment = (commentId: string, content: string) => {
    setComments(prev =>
      prev.map(c => {
        if (c.id === commentId) {
          const newReply: FeedbackReply = {
            id: `reply-${Date.now()}`,
            commentId,
            content,
            author: 'You',
            authorAvatar: 'YO',
            timestamp: new Date(),
            mentions: []
          };
          return { ...c, replies: [...c.replies, newReply] };
        }
        return c;
      })
    );
  };

  const handleReactToComment = (commentId: string, reactionType: 'heart' | 'thumbsUp' | 'thumbsDown') => {
    setComments(prev =>
      prev.map(c => {
        if (c.id === commentId) {
          const existingReaction = c.reactions.find(r => r.type === reactionType);
          if (existingReaction) {
            // Toggle reaction
            const hasReacted = existingReaction.users.includes('You');
            return {
              ...c,
              reactions: c.reactions.map(r =>
                r.type === reactionType
                  ? {
                      ...r,
                      users: hasReacted
                        ? r.users.filter(u => u !== 'You')
                        : [...r.users, 'You']
                    }
                  : r
              )
            };
          } else {
            // Add new reaction
            return {
              ...c,
              reactions: [...c.reactions, { type: reactionType, users: ['You'] }]
            };
          }
        }
        return c;
      })
    );
  };

  const handleDeleteComment = (commentId: string) => {
    setComments(prev => prev.filter(c => c.id !== commentId));
  };

  const getCommentCountForSection = (sectionId: string) => {
    return comments.filter(c => c.sectionId === sectionId).length;
  };

  const getUnresolvedCountForSection = (sectionId: string) => {
    return comments.filter(c => c.sectionId === sectionId && !c.resolved).length;
  };

  const handleGovernanceUpdate = (field: keyof BusinessCase, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setHasUnsavedChanges(true);
  };

  // Handle portfolio change and regenerate ID for new business cases
  const handlePortfolioChange = (newPortfolio: string) => {
    setFormData(prev => {
      const updated = { ...prev, portfolio: newPortfolio };
      
      // If this is a new case (or has a temporary ID), regenerate the ID
      if (isNew || prev.id.includes('BC-TMP-')) {
        updated.id = generateBusinessCaseId(newPortfolio, existingIds);
      }
      
      return updated;
    });
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    onSave(formData);
    setHasUnsavedChanges(false);
  };

  const handleDownloadAll = () => {
    const csv: string[] = [];
    
    // Header
    csv.push(['AlignX™ Business Case Management - Complete Export'].join(','));
    csv.push(['Business Case:', formData.title || 'Untitled'].join(','));
    csv.push(['ID:', formData.id].join(','));
    csv.push(['Portfolio:', formData.portfolio || 'N/A'].join(','));
    csv.push(['Status:', formData.status || 'N/A'].join(','));
    csv.push(['Generated:', new Date().toLocaleDateString()].join(','));
    csv.push([]);
    
    // General Information
    csv.push(['=== GENERAL INFORMATION ===']);
    csv.push(['Description:', `"${(formData.description || '').replace(/"/g, '""')}"`]);
    csv.push(['Objective:', `"${(formData.objective || '').replace(/"/g, '""')}"`]);
    csv.push(['Expected Benefits:', `"${(formData.expectedBenefits || '').replace(/"/g, '""')}"`]);
    csv.push([]);
    
    // Options Summary
    csv.push(['=== OPTIONS SUMMARY ===']);
    csv.push(['Option Name', 'Status', 'Preferred', 'Description']);
    (formData.options || []).forEach(opt => {
      csv.push([
        opt.name,
        opt.status || 'N/A',
        opt.isPreferred ? 'Yes' : 'No',
        `"${(opt.description || '').replace(/"/g, '""')}"`
      ].join(','));
    });
    csv.push([]);
    
    // Include financials and benefits
    csv.push(['=== For detailed financials and benefits, use the specific download options ===']);
    
    downloadCSV(csv, `${formData.id}_Complete_Export.csv`);
  };

  const handleDownloadFinancials = () => {
    const csv: string[] = [];
    
    // Header
    csv.push(['AlignX™ Business Case Management - Financials Export'].join(','));
    csv.push(['Business Case:', formData.title || 'Untitled'].join(','));
    csv.push(['ID:', formData.id].join(','));
    csv.push(['Generated:', new Date().toLocaleDateString()].join(','));
    csv.push([]);
    
    // Investment Comparison
    csv.push(['=== INVESTMENT COSTS ===']);
    const investmentCategories = Array.from(
      new Set(
        (formData.financialLineItems || [])
          .filter(item => item.costType === 'Investment')
          .map(item => item.tier2Category || 'Uncategorized')
      )
    ).sort();
    
    const headerRow = ['Category', ...formData.options.map(opt => opt.name)];
    csv.push(headerRow.join(','));
    
    const calculateTotal = (optionId: string, category?: string, costType?: string) => {
      return (formData.financialLineItems || [])
        .filter(item => 
          item.optionId === optionId &&
          (!costType || item.costType === costType) &&
          (!category || (item.tier2Category || 'Uncategorized') === category)
        )
        .reduce((sum, item) => {
          const yearlyTotal = Object.keys(item)
            .filter(key => key.startsWith('year') && key !== 'yearlyTotal')
            .reduce((yearSum, yearKey) => yearSum + (Number(item[yearKey as keyof FinancialLineItem]) || 0), 0);
          return sum + yearlyTotal;
        }, 0);
    };
    
    investmentCategories.forEach(category => {
      const row = [category, ...formData.options.map(opt => calculateTotal(opt.id, category, 'Investment').toFixed(2))];
      csv.push(row.join(','));
    });
    
    const investmentTotalRow = ['TOTAL INVESTMENT', ...formData.options.map(opt => calculateTotal(opt.id, undefined, 'Investment').toFixed(2))];
    csv.push(investmentTotalRow.join(','));
    csv.push([]);
    
    // Operating Costs
    csv.push(['=== OPERATING COSTS ===']);
    const opCostCategories = Array.from(
      new Set(
        (formData.financialLineItems || [])
          .filter(item => item.costType === 'Operating')
          .map(item => item.tier2Category || 'Uncategorized')
      )
    ).sort();
    
    csv.push(headerRow.join(','));
    opCostCategories.forEach(category => {
      const row = [category, ...formData.options.map(opt => calculateTotal(opt.id, category, 'Operating').toFixed(2))];
      csv.push(row.join(','));
    });
    
    const opCostTotalRow = ['TOTAL OPERATING COSTS', ...formData.options.map(opt => calculateTotal(opt.id, undefined, 'Operating').toFixed(2))];
    csv.push(opCostTotalRow.join(','));
    csv.push([]);
    
    // Total Costs
    csv.push(['=== TOTAL COSTS (Investment + Operating) ===']);
    csv.push(headerRow.join(','));
    const totalCostRow = ['TOTAL COSTS', ...formData.options.map(opt => {
      const inv = calculateTotal(opt.id, undefined, 'Investment');
      const op = calculateTotal(opt.id, undefined, 'Operating');
      return (inv + op).toFixed(2);
    })];
    csv.push(totalCostRow.join(','));
    
    downloadCSV(csv, `${formData.id}_Financials_Export.csv`);
  };

  const handleDownloadBenefits = () => {
    const csv: string[] = [];
    
    // Header
    csv.push(['AlignX™ Business Case Management - Benefits Export'].join(','));
    csv.push(['Business Case:', formData.title || 'Untitled'].join(','));
    csv.push(['ID:', formData.id].join(','));
    csv.push(['Generated:', new Date().toLocaleDateString()].join(','));
    csv.push([]);
    
    // Financial Benefits
    csv.push(['=== FINANCIAL BENEFITS ===']);
    const financialBenefitCategories = Array.from(
      new Set(
        (formData.benefitLineItems || [])
          .filter(item => item.benefitType === 'Financial')
          .map(item => item.tier2Category || 'Uncategorized')
      )
    ).sort();
    
    const headerRow = ['Category', ...formData.options.map(opt => opt.name)];
    csv.push(headerRow.join(','));
    
    const calculateBenefitTotal = (optionId: string, category?: string, benefitType?: string) => {
      return (formData.benefitLineItems || [])
        .filter(item => 
          item.optionId === optionId &&
          (!benefitType || item.benefitType === benefitType) &&
          (!category || (item.tier2Category || 'Uncategorized') === category)
        )
        .reduce((sum, item) => {
          const yearlyTotal = (item.y1 || 0) + (item.y2 || 0) + (item.y3 || 0) + (item.y4 || 0) + (item.y5 || 0);
          return sum + yearlyTotal;
        }, 0);
    };
    
    financialBenefitCategories.forEach(category => {
      const row = [category, ...formData.options.map(opt => calculateBenefitTotal(opt.id, category, 'Financial').toFixed(2))];
      csv.push(row.join(','));
    });
    
    const financialTotalRow = ['TOTAL FINANCIAL BENEFITS', ...formData.options.map(opt => calculateBenefitTotal(opt.id, undefined, 'Financial').toFixed(2))];
    csv.push(financialTotalRow.join(','));
    csv.push([]);
    
    // Non-Financial Benefits
    csv.push(['=== NON-FINANCIAL BENEFITS ===']);
    csv.push(['Option', 'Benefit', 'Category', 'Impact', 'Description']);
    (formData.benefitLineItems || [])
      .filter(item => item.benefitType === 'Non-Financial')
      .forEach(item => {
        const option = formData.options.find(opt => opt.id === item.optionId);
        csv.push([
          option?.name || 'Unknown',
          item.benefitName || '',
          item.tier2Category || 'Uncategorized',
          item.impactLevel || 'N/A',
          `"${(item.description || '').replace(/"/g, '""')}"`
        ].join(','));
      });
    
    downloadCSV(csv, `${formData.id}_Benefits_Export.csv`);
  };

  const downloadCSV = (csvLines: string[], filename: string) => {
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveAndClose = () => {
    onSave(formData);
    onClose();
  };

  // Two-tier navigation structure
  const navigationGroups = [
    {
      id: 'general',
      label: 'Fact Sheet',
      icon: FileText,
      subTabs: []
    },
    // Options & Scenarios tab removed - all content moved to Factsheet
    // {
    //   id: 'options-scenarios',
    //   label: 'Options & Scenarios',
    //   icon: GitBranch,
    //   subTabs: [
    //     { id: 'options', label: 'Options', icon: Target },
    //     { id: 'preferred-option', label: 'Preferred Option', icon: CheckCircle2 },
    //   ]
    // },
    {
      id: 'value-financials',
      label: 'Assessments',
      icon: TrendingUp,
      subTabs: [] // Converted to single-page collapsible sections (no sub-tabs)
    },
    // Analysis tab removed - moved into Value & Financials as collapsible sections
    // {
    //   id: 'analysis',
    //   label: 'Analysis',
    //   icon: BarChart3,
    //   subTabs: [
    //     { id: 'financial-comparison', label: 'Financial Analysis', icon: TrendingUp },
    //     { id: 'benefits-comparison', label: 'Value & Benefits Analysis', icon: Target },
    //     { id: 'total-cost-comparison', label: 'Total Cost of Ownership (TCO)', icon: BarChart3 },
    //   ]
    // },
    // Hidden: Moved to Factsheet tab as a collapsible section
    // {
    //   id: 'requirements',
    //   label: 'Requirements',
    //   icon: FileCheck,
    //   subTabs: []
    // },
    // Hidden: Moved to Factsheet tab
    // {
    //   id: 'risks-dependencies',
    //   label: 'Risks & Dependencies',
    //   icon: Shield,
    //   subTabs: [
    //     { id: 'risk', label: 'Key Risks', icon: AlertTriangle },
    //     { id: 'governance', label: 'Governance & Controls', icon: Settings },
    //   ]
    // },
    {
      id: 'people-capability',
      label: 'People',
      icon: Users,
      subTabs: []
    },
    {
      id: 'governance',
      label: 'Governance',
      icon: Shield,
      subTabs: []
    },
    {
      id: 'comments',
      label: 'Collaboration',
      icon: MessageSquare,
      subTabs: []
    },
    {
      id: 'documentation',
      label: 'Documents',
      icon: Folder,
      subTabs: []
    },
    {
      id: 'integrations',
      label: 'Integrations',
      icon: Plug,
      subTabs: []
    },
    {
      id: 'history',
      label: 'History',
      icon: History,
      subTabs: []
    }
  ];

  // Determine which navigation group the current active tab belongs to
  const getCurrentNavigationGroup = () => {
    // Special case: if on value-financials, return that group
    if (activeTab === 'value-financials') {
      return 'value-financials';
    }
    
    for (const group of navigationGroups) {
      // Check if it's the group's first tab (when subTabs is empty, the group id is the tab)
      if (group.subTabs.length === 0 && activeTab === group.id) {
        return group.id;
      }
      // Check if active tab is in subTabs
      if (group.subTabs.some(item => item.id === activeTab)) {
        return group.id;
      }
    }
    return 'snapshot';
  };

  // Get current sub-tabs for the active group
  const getCurrentSubTabs = () => {
    const currentGroup = navigationGroups.find(g => getCurrentNavigationGroup() === g.id);
    return currentGroup?.subTabs || [];
  };

  // Handle navigation group click
  const handleNavigationGroupClick = (group: typeof navigationGroups[0]) => {
    if (group.subTabs.length === 0) {
      // Direct navigation (no sub-tabs)
      setActiveTab(group.id);
    } else {
      // Navigate to first sub-tab
      setActiveTab(group.subTabs[0].id);
    }
  };

  // Get page name for breadcrumb
  const getPageName = (page: string) => {
    const pageNames: Record<string, string> = {
      dashboard: 'Dashboard',
      analytics: 'Analytics',
      roadmap: 'Roadmap',
      settings: 'Settings',
    };
    return pageNames[page] || 'Dashboard';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb Navigation Bar */}
      <div className="h-14 bg-white border-b border-slate-200 flex items-center px-6 gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="gap-2 h-9 hover:bg-slate-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {getPageName(previousPage)}
        </Button>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="text-slate-400">/</span>
          <span className="text-[#742774]">{isNew ? 'New Business Case' : formData.title}</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {hasUnsavedChanges && (
            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
              Unsaved changes
            </Badge>
          )}
        </div>
      </div>

      {/* Command Bar */}
      <div className="h-14 bg-white border-b border-slate-200 flex items-center px-4 gap-2 hidden">
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="gap-1.5 h-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div className="h-6 w-px bg-slate-200 mx-1"></div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSave}
          className="gap-1.5 h-8"
          disabled={!hasUnsavedChanges}
        >
          <Save className="h-4 w-4" />
          Save
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSaveAndClose}
          className="gap-1.5 h-8"
        >
          <Save className="h-4 w-4" />
          Save & Close
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 h-8"
        >
          <Plus className="h-4 w-4" />
          New
        </Button>
        <div className="h-6 w-px bg-slate-200 mx-1"></div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsAuditHistoryOpen(true)}
          className="gap-1.5 h-8"
        >
          <History className="h-4 w-4" />
          History
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 h-8"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 h-8"
        >
          <UserCheck className="h-4 w-4" />
          Assign
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 h-8"
        >
          <Workflow className="h-4 w-4" />
          Flow
        </Button>
        <div className="h-6 w-px bg-slate-200 mx-1"></div>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 h-8"
        >
          <Share2 className="h-4 w-4" />
          Share
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 h-8"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>

        <div className="ml-auto flex items-center gap-2">
          {hasUnsavedChanges && (
            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
              Unsaved changes
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Title Section */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl">
          {/* Title Row */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <h1 className="text-slate-900" style={{ fontSize: '1.75rem', fontWeight: 600 }}>
                {formData.title}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-amber-100 text-amber-800 border-0 h-7 px-3">
                Approval Pending
              </Badge>
              <Button
                size="sm"
                variant="outline"
                className="gap-2 h-8"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="gap-2 h-8"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
              </Button>
            </div>
          </div>

          {/* Tags Row */}
          <div className="flex items-center gap-2 flex-wrap">
            {formData.portfolio && (
              <Badge className="bg-blue-500 text-white border-0 h-6 px-2.5 gap-1.5 hover:bg-blue-600">
                <span className="text-[11px] font-medium">{getPortfolioCode(formData.portfolio)}</span>
                <X className="h-3 w-3 cursor-pointer" />
              </Badge>
            )}
            <Badge 
              className={cn(
                "border-0 h-6 px-2.5 gap-1.5 text-white",
                formData.status === 'Approved' ? 'bg-blue-600 hover:bg-blue-700' :
                formData.status === 'In Review' ? 'bg-blue-500 hover:bg-blue-600' :
                'bg-slate-500 hover:bg-slate-600'
              )}
            >
              <span className="text-[11px] font-medium">{formData.status}</span>
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
            {formData.assignee && (
              <Badge className="bg-teal-600 text-white border-0 h-6 px-2.5 gap-1.5 hover:bg-teal-700">
                <span className="text-[11px] font-medium">{formData.assignee}</span>
                <X className="h-3 w-3 cursor-pointer" />
              </Badge>
            )}
            {formData.stage && (
              <Badge className="bg-green-600 text-white border-0 h-6 px-2.5 gap-1.5 hover:bg-green-700">
                <span className="text-[11px] font-medium">{formData.stage}</span>
                <X className="h-3 w-3 cursor-pointer" />
              </Badge>
            )}
            <Badge className="bg-purple-600 text-white border-0 h-6 px-2.5 gap-1.5 hover:bg-purple-700">
              <span className="text-[11px] font-medium">IDAM</span>
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
            <Badge className="bg-orange-600 text-white border-0 h-6 px-2.5 gap-1.5 hover:bg-orange-700">
              <span className="text-[11px] font-medium">Cyber</span>
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
            <Badge className="bg-indigo-600 text-white border-0 h-6 px-2.5 gap-1.5 hover:bg-indigo-700">
              <span className="text-[11px] font-medium">Digital Foundation Program</span>
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
            <Button
              size="sm"
              variant="link"
              className="h-6 px-2 text-blue-600 hover:text-blue-700 text-xs"
            >
              Edit tags
            </Button>
          </div>
        </div>
      </div>

      {/* Two-Tier Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        {/* Primary Navigation Bar */}
        <div className="bg-white border-b border-slate-200">
          <div className="px-6 py-0 flex items-center gap-1">
            {navigationGroups.map((group) => {
              const Icon = group.icon;
              const isActive = getCurrentNavigationGroup() === group.id;
              
              return (
                <button
                  key={group.id}
                  onClick={() => handleNavigationGroupClick(group)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3.5 text-sm transition-all relative",
                    "hover:bg-slate-50",
                    isActive 
                      ? "text-[#742774] bg-purple-50/50 border-b-2 border-[#742774] shadow-sm" 
                      : "text-slate-600 border-b-2 border-transparent"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className={cn("font-medium", isActive && "font-semibold")}>{group.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Navigation Bar (Sub-tabs) - Only show when sub-tabs exist */}
        {getCurrentSubTabs().length > 0 && (
          <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
            <div className="px-6 py-0 flex items-center gap-1">
              {getCurrentSubTabs().map((subTab) => {
                const SubIcon = subTab.icon;
                const isActive = activeTab === subTab.id;
                
                return (
                  <button
                    key={subTab.id}
                    onClick={() => setActiveTab(subTab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 text-sm transition-all relative",
                      "hover:bg-white/80",
                      isActive 
                        ? "text-[#742774] border-b-2 border-[#742774]" 
                        : "text-slate-600 border-b-2 border-transparent"
                    )}
                  >
                    <SubIcon className="h-3.5 w-3.5" />
                    <span>{subTab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab Content */}
        <div className={cn(
          "py-8 relative",
          activeTab === 'value-financials' ? "px-0" : "px-8"
        )}>
          {/* Floating History Button */}
            <div className="fixed bottom-8 right-8 z-50">

            </div>

            {/* Factsheet Tab */}
            <TabsContent value="general" className="mt-0 min-h-[calc(100vh-280px)]">
              <FactsheetTab
                formData={formData}
                isNew={isNew}
                portfolios={portfolios}
                availableInitiatives={availableInitiatives}
                initiativeComboboxOpen={initiativeComboboxOpen}
                initiativeSearchValue={initiativeSearchValue}
                optionsViewMode={optionsViewMode}
                handleChange={handleChange}
                handlePortfolioChange={handlePortfolioChange}
                handleObjectivesChange={handleObjectivesChange}
                handleAddObjective={handleAddObjective}
                handleDeleteObjective={handleDeleteObjective}
                handleUpdateObjective={handleUpdateObjective}
                handleCreateNewInitiative={handleCreateNewInitiative}
                handleOptionsChange={handleOptionsChange}
                setIsLinkObjectivesDialogOpen={setIsLinkObjectivesDialogOpen}
                setInitiativeComboboxOpen={setInitiativeComboboxOpen}
                setInitiativeSearchValue={setInitiativeSearchValue}
                setOptionsViewMode={setOptionsViewMode}
                getPortfolioCode={getPortfolioCode}
                getCommentCountForSection={getCommentCountForSection}
                getUnresolvedCountForSection={getUnresolvedCountForSection}
                handleAddComment={handleAddComment}
                setIsCommentPanelOpen={setIsCommentPanelOpen}
                onUpdateCapabilities={handleCapabilitiesChange}
              />
            </TabsContent>

            {/* OLD GENERAL TAB - TO BE DELETED */}
            <TabsContent value="general-old" className="space-y-8 mt-0 hidden">
              <Card className="overflow-hidden border-slate-200 shadow-sm">
                <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 border-b border-slate-100">
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#742774] to-purple-700 shadow-md">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-slate-700 text-sm uppercase tracking-wide">Business Case ID</h4>
                          {isNew && formData.id.includes('BC-TMP-') && (
                            <Badge variant="outline" className="text-xs border-amber-300 text-amber-700 bg-amber-50">
                              ⚠️ Temporary
                            </Badge>
                          )}
                        </div>
                        <code className="text-2xl font-mono text-slate-900 tracking-tight">
                          {formData.id}
                        </code>
                        <p className="text-xs text-slate-500 mt-2">
                          Format: BC-{formData.portfolio ? getPortfolioCode(formData.portfolio) : '<Portfolio>'}-###-v1.0.0
                          {isNew && formData.id.includes('BC-TMP-') && (
                            <span className="block mt-1.5 text-amber-600">
                              ID will be auto-generated when you select a portfolio
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Key Metrics Grid */}

              </Card>

              {/* Business Context Section */}
              <CommentableSection
                sectionId="business-context"
                sectionName="Business Context"
                commentCount={getCommentCountForSection('business-context')}
                unresolvedCount={getUnresolvedCountForSection('business-context')}
                onAddComment={handleAddComment}
                onViewComments={() => setIsCommentPanelOpen(true)}
              >
                <Card className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200 px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#742774] to-purple-700 shadow-md">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-slate-900 text-lg">Business Context</h3>
                        <p className="text-sm text-slate-500 mt-0.5">Purpose, Rationale, Background & Scope</p>
                      </div>
                    </div>
                  </div>

                <div className="p-6">

                  <div className="space-y-6">
                    <div className="space-y-2.5">
                      <Label htmlFor="title" className="text-slate-700 flex items-center gap-1.5">
                        <span>Business Case Name</span>
                        <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors shadow-sm h-11"
                        placeholder="Enter business case title"
                      />
                    </div>

                    <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-xl p-6 border border-slate-200 space-y-6">
                      <div className="space-y-2.5">
                        <Label htmlFor="purpose" className="text-slate-700">
                          Purpose
                        </Label>
                        <Textarea
                          id="purpose"
                          value={formData.purpose}
                          onChange={(e) => handleChange('purpose', e.target.value)}
                          className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors min-h-24 shadow-sm resize-none"
                          placeholder="To enhance student engagement and retention through a personalized AI learning assistant..."
                        />
                      </div>

                      <div className="space-y-2.5">
                        <Label htmlFor="rationale" className="text-slate-700">
                          Rationale
                        </Label>
                        <Textarea
                          id="rationale"
                          value={formData.rationale}
                          onChange={(e) => handleChange('rationale', e.target.value)}
                          className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors min-h-24 shadow-sm resize-none"
                          placeholder="Strategic imperative to address critical business challenges..."
                        />
                      </div>

                      <div className="space-y-2.5">
                        <Label htmlFor="background" className="text-slate-700">
                          Background
                        </Label>
                        <Textarea
                          id="background"
                          value={formData.background}
                          onChange={(e) => handleChange('background', e.target.value)}
                          className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors min-h-24 shadow-sm resize-none"
                          placeholder="Following feedback from UniSC students and lecturers..."
                        />
                      </div>

                      <div className="space-y-2.5">
                        <Label htmlFor="keyChallenges" className="text-slate-700">
                          Key Challenges
                        </Label>
                        <Textarea
                          id="keyChallenges"
                          value={formData.keyChallenges}
                          onChange={(e) => handleChange('keyChallenges', e.target.value)}
                          className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors min-h-24 shadow-sm resize-none"
                          placeholder="Limited student engagement in online modules..."
                        />
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-xl p-6 border border-slate-200 space-y-6">
                      <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
                        <div className="h-8 w-8 rounded-lg bg-purple-100 flex items-center justify-center">
                          <Target className="h-4 w-4 text-[#742774]" />
                        </div>
                        <h4 className="text-slate-900">Scope Definition</h4>
                      </div>

                      <div className="space-y-2.5">
                        <Label htmlFor="scopeOutline" className="text-slate-700">
                          Scope Outline
                        </Label>
                        <Textarea
                          id="scopeOutline"
                          value={formData.scopeOutline}
                          onChange={(e) => handleChange('scopeOutline', e.target.value)}
                          className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors min-h-24 shadow-sm resize-none"
                          placeholder="What is included in this initiative..."
                        />
                      </div>

                      <div className="space-y-2.5">
                        <Label htmlFor="outOfScope" className="text-slate-700">
                          Out of Scope
                        </Label>
                        <Textarea
                          id="outOfScope"
                          value={formData.outOfScope}
                          onChange={(e) => handleChange('outOfScope', e.target.value)}
                          className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors min-h-24 shadow-sm resize-none"
                          placeholder="What is explicitly excluded from this initiative..."
                        />
                      </div>

                      <div className="space-y-2.5">
                        <Label htmlFor="expectedOutcomes" className="text-slate-700">
                          Expected Outcomes
                        </Label>
                        <Textarea
                          id="expectedOutcomes"
                          value={formData.expectedOutcomes}
                          onChange={(e) => handleChange('expectedOutcomes', e.target.value)}
                          className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors min-h-24 shadow-sm resize-none"
                          placeholder="Improved student satisfaction (NSS +10%)..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
                </Card>
              </CommentableSection>

              {/* Strategic Alignment */}
              <CommentableSection
                sectionId="strategic-alignment"
                sectionName="Strategic Alignment"
                commentCount={getCommentCountForSection('strategic-alignment')}
                unresolvedCount={getUnresolvedCountForSection('strategic-alignment')}
                onAddComment={handleAddComment}
                onViewComments={() => setIsCommentPanelOpen(true)}
              >
                <Card className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200 px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#742774] to-purple-700 shadow-md">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-slate-900 text-lg">Strategic Alignment</h3>
                      <p className="text-sm text-slate-500 mt-0.5">Portfolio, Program, Initiative & Objectives</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">

                  <div className="space-y-6">
                    {/* Objectives Section */}
                    <div className="bg-white rounded-lg border-2 border-slate-200">
                      <div className="px-5 py-4 border-b border-slate-200 bg-gradient-to-r from-purple-50 to-white">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-[#742774]" />
                            <Label className="text-slate-900 mb-0">Strategic Objectives</Label>
                            {formData.objectives && formData.objectives.length > 0 && (
                              <Badge variant="secondary" className="ml-2">
                                {formData.objectives.length}
                              </Badge>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              onClick={() => setIsLinkObjectivesDialogOpen(true)}
                              size="sm"
                              variant="outline"
                              className="h-8 text-xs border-[#742774] text-[#742774] hover:bg-purple-50"
                            >
                              <Link2 className="h-3.5 w-3.5 mr-1.5" />
                              Link Existing
                            </Button>
                            <Button
                              type="button"
                              onClick={handleAddObjective}
                              size="sm"
                              className="h-8 text-xs shadow-sm"
                              style={{ backgroundColor: '#742774' }}
                            >
                              <Plus className="h-3.5 w-3.5 mr-1.5" />
                              Create New
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-5 space-y-4">
                        {formData.objectives && formData.objectives.length > 0 ? (
                          <div className="space-y-4">
                            {formData.objectives.map((objective, index) => (
                              <Card key={objective.id} className="relative border-2 border-slate-200 hover:border-purple-200 transition-colors shadow-sm">
                                {/* Metadata Panel - Top Right */}
                                <div className="absolute top-0 right-0 bg-gradient-to-br from-purple-50 to-slate-50 border-l-2 border-b-2 border-purple-200 rounded-bl-lg px-4 py-3">
                                  <div className="flex items-center gap-3">
                                    <div className="text-right">
                                      <div className="text-[10px] text-slate-500 uppercase tracking-wide mb-0.5">Objective ID</div>
                                      <code className="text-xs font-mono text-slate-900">{objective.objectiveIdentifier || 'Not Set'}</code>
                                    </div>
                                    <div className="h-8 w-px bg-slate-300"></div>
                                    <div className="text-right">
                                      <div className="text-[10px] text-slate-500 uppercase tracking-wide mb-0.5">Status</div>
                                      <Badge 
                                        variant="outline" 
                                        className={cn(
                                          "text-xs h-5",
                                          objective.status === 'Active' && "bg-green-50 text-green-700 border-green-300",
                                          objective.status === 'Draft' && "bg-slate-50 text-slate-700 border-slate-300",
                                          objective.status === 'Paused' && "bg-amber-50 text-amber-700 border-amber-300",
                                          objective.status === 'Done' && "bg-blue-50 text-blue-700 border-blue-300",
                                          objective.status === 'Archived' && "bg-slate-100 text-slate-500 border-slate-400"
                                        )}
                                      >
                                        {objective.status}
                                      </Badge>
                                    </div>
                                    {objective.isLinked && (
                                      <>
                                        <div className="h-8 w-px bg-slate-300"></div>
                                        <Badge 
                                          variant="outline" 
                                          className="text-[10px] px-2 py-1 h-5 bg-purple-50 text-[#742774] border-[#742774]"
                                        >
                                          <Link2 className="h-2.5 w-2.5 mr-1" />
                                          Linked
                                        </Badge>
                                      </>
                                    )}
                                  </div>
                                </div>

                                <div className="p-5">
                                  {/* Header Row - Name & Actions */}
                                  <div className="flex items-start gap-4 mb-4 pr-32">
                                    <div className="flex-1">
                                      <Label className="text-xs text-slate-500 mb-1.5 block">Objective Name</Label>
                                      <Input
                                        value={objective.name}
                                        onChange={(e) => handleUpdateObjective(objective.id, 'name', e.target.value)}
                                        className="text-sm bg-white border-slate-300"
                                        placeholder="Enter objective title..."
                                        disabled={objective.isLinked}
                                      />
                                    </div>
                                    
                                    {/* Action Button */}
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleDeleteObjective(objective.id)}
                                      className="h-9 w-9 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50 mt-6"
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>

                                  {/* Statement & Contribution Grid */}
                                  <div className="grid grid-cols-2 gap-4">
                                    {/* Statement */}
                                    <div>
                                      <Label className="text-xs text-slate-500 mb-1.5 block">Statement (What success looks like)</Label>
                                      <Textarea
                                        value={objective.statement || ''}
                                        onChange={(e) => handleUpdateObjective(objective.id, 'statement', e.target.value)}
                                        className="min-h-[80px] text-sm bg-white border-slate-300 resize-none"
                                        placeholder="Describe what success looks like for this objective..."
                                        disabled={objective.isLinked}
                                      />
                                    </div>
                                    
                                    {/* Contribution */}
                                    <div>
                                      <Label className="text-xs text-slate-500 mb-1.5 block">Contribution (How this supports parent goals)</Label>
                                      <Textarea
                                        value={objective.contribution || ''}
                                        onChange={(e) => handleUpdateObjective(objective.id, 'contribution', e.target.value)}
                                        className="min-h-[80px] text-sm bg-white border-slate-300 resize-none"
                                        placeholder="Explain how this objective contributes to parent objectives or vision..."
                                        disabled={objective.isLinked}
                                      />
                                    </div>
                                  </div>

                                  {/* Notes Section */}
                                  {objective.notes && (
                                    <div className="mt-4 pt-4 border-t border-slate-200">
                                      <Label className="text-xs text-slate-500 mb-1.5 block">Notes</Label>
                                      <p className="text-sm text-slate-600">{objective.notes}</p>
                                    </div>
                                  )}
                                </div>
                              </Card>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <div className="flex flex-col items-center gap-3">
                              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                                <Target className="h-6 w-6" style={{ color: '#742774' }} />
                              </div>
                              <div>
                                <h4 className="text-slate-900 mb-1">No Objectives Linked</h4>
                                <p className="text-sm text-slate-500 mb-4">Connect strategic objectives to align this business case with organizational goals</p>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  type="button"
                                  onClick={() => setIsLinkObjectivesDialogOpen(true)}
                                  size="sm"
                                  variant="outline"
                                  className="border-[#742774] text-[#742774] hover:bg-purple-50"
                                >
                                  <Link2 className="h-3.5 w-3.5 mr-1.5" />
                                  Link Existing
                                </Button>
                                <Button
                                  type="button"
                                  onClick={handleAddObjective}
                                  size="sm"
                                  style={{ backgroundColor: '#742774' }}
                                  className="shadow-sm"
                                >
                                  <Plus className="h-3.5 w-3.5 mr-1.5" />
                                  Create New
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Portfolio & Program Fields */}
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-xl p-6 border border-slate-200">
                      <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-200">
                        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center">
                          <Workflow className="h-4 w-4 text-blue-600" />
                        </div>
                        <h4 className="text-slate-900">Portfolio & Program Context</h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2.5">
                          <Label htmlFor="portfolio" className="text-slate-700 flex items-center gap-1.5">
                            <span>Portfolio</span>
                            <span className="text-red-500">*</span>
                          </Label>
                          <Select 
                            value={formData.portfolio || ''} 
                            onValueChange={handlePortfolioChange}
                          >
                            <SelectTrigger className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors shadow-sm h-11">
                              <SelectValue placeholder="Select portfolio" />
                            </SelectTrigger>
                            <SelectContent>
                              {portfolios.map(portfolio => (
                                <SelectItem key={portfolio} value={portfolio}>
                                  {portfolio}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {formData.portfolio && (
                            <div className="flex items-center gap-1.5 mt-2">
                              <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700 border-purple-200">
                                Code: {getPortfolioCode(formData.portfolio)}
                              </Badge>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2.5">
                          <Label htmlFor="program" className="text-slate-700">
                            Program
                          </Label>
                          <Input
                            id="program"
                            value={formData.program || ''}
                            onChange={(e) => handleChange('program', e.target.value)}
                            className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors shadow-sm h-11"
                            placeholder="e.g., Cyber Security Uplift"
                          />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="initiative" className="text-slate-700 flex items-center gap-1.5">
                            <Link className="h-3.5 w-3.5" />
                            Initiative
                          </Label>
                          <Popover open={initiativeComboboxOpen} onOpenChange={setInitiativeComboboxOpen}>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                role="combobox"
                                aria-expanded={initiativeComboboxOpen}
                                className="w-full justify-between bg-white border-slate-300 shadow-sm hover:bg-slate-50"
                              >
                                {formData.initiative ? (
                                  <span className="flex items-center gap-2 truncate">
                                    <Link2 className="h-3.5 w-3.5 flex-shrink-0" style={{ color: '#742774' }} />
                                    <span className="truncate">{formData.initiative}</span>
                                  </span>
                                ) : (
                                  <span className="text-slate-500 flex items-center gap-2">
                                    <Search className="h-3.5 w-3.5" />
                                    Search and link initiative/project...
                                  </span>
                                )}
                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[600px] p-0" align="start">
                              <Command>
                                <CommandInput 
                                  placeholder="Search initiatives..." 
                                  className="h-9" 
                                  value={initiativeSearchValue}
                                  onValueChange={setInitiativeSearchValue}
                                />
                                <CommandList>
                                  <CommandEmpty>
                                    <div className="py-6 text-center">
                                      <p className="text-sm text-slate-500 mb-3">No initiative found.</p>
                                      {initiativeSearchValue.trim() && (
                                        <Button
                                          onClick={handleCreateNewInitiative}
                                          size="sm"
                                          className="h-8 text-xs"
                                          style={{ backgroundColor: '#742774' }}
                                        >
                                          <Plus className="h-3.5 w-3.5 mr-1.5" />
                                          Create "{initiativeSearchValue.trim()}"
                                        </Button>
                                      )}
                                    </div>
                                  </CommandEmpty>
                                  <CommandGroup heading="Available Initiatives">
                                    {availableInitiatives.map((initiative) => (
                                      <CommandItem
                                        key={initiative.id}
                                        value={`${initiative.name} ${initiative.program} ${initiative.id}`}
                                        onSelect={() => {
                                          handleChange('initiative', initiative.name);
                                          handleChange('program', initiative.program);
                                          setInitiativeComboboxOpen(false);
                                        }}
                                        className="flex items-start gap-3 py-3 px-3"
                                      >
                                        <Check
                                          className={cn(
                                            "h-4 w-4 mt-0.5 flex-shrink-0",
                                            formData.initiative === initiative.name ? "opacity-100" : "opacity-0"
                                          )}
                                          style={{ color: '#742774' }}
                                        />
                                        <div className="flex-1 min-w-0">
                                          <div className="flex items-center gap-2 mb-1">
                                            <span className="font-medium text-slate-900">{initiative.name}</span>
                                            <Badge 
                                              variant="outline" 
                                              className="text-xs"
                                              style={{
                                                backgroundColor: initiative.status === 'Active' ? '#e8f5e9' : initiative.status === 'Planning' ? '#fff3e0' : '#f5f5f5',
                                                borderColor: initiative.status === 'Active' ? '#4caf50' : initiative.status === 'Planning' ? '#ff9800' : '#9e9e9e',
                                                color: initiative.status === 'Active' ? '#2e7d32' : initiative.status === 'Planning' ? '#e65100' : '#616161'
                                              }}
                                            >
                                              {initiative.status}
                                            </Badge>
                                          </div>
                                          <p className="text-xs text-slate-600 mb-1 line-clamp-1">{initiative.description}</p>
                                          <div className="flex items-center gap-3 text-xs text-slate-500">
                                            <span className="flex items-center gap-1">
                                              <Workflow className="h-3 w-3" />
                                              {initiative.program}
                                            </span>
                                            <span className="flex items-center gap-1">
                                              <Users className="h-3 w-3" />
                                              {initiative.sponsor}
                                            </span>
                                            <span className="flex items-center gap-1">
                                              <Badge variant="outline" className="text-xs font-mono">
                                                {initiative.id}
                                              </Badge>
                                            </span>
                                          </div>
                                        </div>
                                      </CommandItem>
                                    ))}
                                  </CommandGroup>
                                  {initiativeSearchValue.trim() && !availableInitiatives.some(i => 
                                    i.name.toLowerCase() === initiativeSearchValue.trim().toLowerCase()
                                  ) && (
                                    <CommandGroup>
                                      <div className="px-2 py-2 border-t border-slate-200">
                                        <Button
                                          onClick={handleCreateNewInitiative}
                                          size="sm"
                                          variant="outline"
                                          className="w-full h-9 text-xs border-dashed border-[#742774] text-[#742774] hover:bg-purple-50"
                                        >
                                          <Plus className="h-3.5 w-3.5 mr-1.5" />
                                          Create new initiative "{initiativeSearchValue.trim()}"
                                        </Button>
                                      </div>
                                    </CommandGroup>
                                  )}
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          {formData.initiative && (
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs text-slate-500 flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-green-500"></span>
                                Linked to initiative
                              </p>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  handleChange('initiative', '');
                                }}
                                className="h-6 text-xs text-slate-500 hover:text-red-600"
                              >
                                <X className="h-3 w-3 mr-1" />
                                Clear
                              </Button>
                            </div>
                          )}
                          {!formData.initiative && (
                            <p className="text-xs text-slate-500 flex items-center gap-1">
                              <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                              Link this business case to a strategic initiative or project
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                </Card>
              </CommentableSection>

              {/* Planning Details Section */}
              <CommentableSection
                sectionId="planning-details"
                sectionName="Planning Details"
                commentCount={getCommentCountForSection('planning-details')}
                unresolvedCount={getUnresolvedCountForSection('planning-details')}
                onAddComment={handleAddComment}
                onViewComments={() => setIsCommentPanelOpen(true)}
              >
                <Card className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200 px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-md">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-slate-900 text-lg">Planning Details</h3>
                      <p className="text-sm text-slate-500 mt-0.5">Timeline, Categorisation & Confidence</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="space-y-2.5">
                      <Label htmlFor="priority" className="text-slate-700">
                        Project Categorisation
                      </Label>
                      <select
                        id="priority"
                        value={formData.priority}
                        onChange={(e) => handleChange('priority', e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 hover:border-slate-400 focus:border-[#742774] focus:ring-2 focus:ring-purple-100 transition-colors bg-white shadow-sm text-sm"
                      >
                        <option value="Basic">Basic</option>
                        <option value="Standard">Standard</option>
                        <option value="Complex">Complex</option>
                      </select>
                    </div>

                    <div className="space-y-2.5">
                      <Label htmlFor="type" className="text-slate-700">
                        Type
                      </Label>
                      <select
                        id="type"
                        value={formData.type}
                        onChange={(e) => handleChange('type', e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 hover:border-slate-400 focus:border-[#742774] focus:ring-2 focus:ring-purple-100 transition-colors bg-white shadow-sm text-sm"
                      >
                        <option value="Infrastructure">Infrastructure</option>
                        <option value="Platform">Platform</option>
                        <option value="Application">Application</option>
                        <option value="Process">Process</option>
                        <option value="Service">Service</option>
                      </select>
                    </div>

                    <div className="space-y-2.5">
                      <Label htmlFor="confidenceLevel" className="text-slate-700">
                        Confidence Level
                      </Label>
                      <select
                        id="confidenceLevel"
                        value={formData.confidenceLevel}
                        onChange={(e) => handleChange('confidenceLevel', e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 hover:border-slate-400 focus:border-[#742774] focus:ring-2 focus:ring-purple-100 transition-colors bg-white shadow-sm text-sm"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>

                    <div className="space-y-2.5">
                      <Label htmlFor="plannedStartDate" className="text-slate-700">
                        Planned Start Date
                      </Label>
                      <Input
                        id="plannedStartDate"
                        type="date"
                        value={formData.plannedStartDate}
                        onChange={(e) => handleChange('plannedStartDate', e.target.value)}
                        className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors shadow-sm h-11"
                      />
                    </div>

                    <div className="space-y-2.5">
                      <Label htmlFor="plannedEndDate" className="text-slate-700">
                        Planned End Date
                      </Label>
                      <Input
                        id="plannedEndDate"
                        type="date"
                        value={formData.plannedEndDate}
                        onChange={(e) => handleChange('plannedEndDate', e.target.value)}
                        className="bg-white border-slate-300 hover:border-slate-400 focus:border-[#742774] transition-colors shadow-sm h-11"
                      />
                    </div>
                  </div>
                </div>
                </Card>
              </CommentableSection>

              {/* Status and Priority Section */}
              <CommentableSection
                sectionId="status-classification"
                sectionName="Status & Classification"
                commentCount={getCommentCountForSection('status-classification')}
                unresolvedCount={getUnresolvedCountForSection('status-classification')}
                onAddComment={handleAddComment}
                onViewComments={() => setIsCommentPanelOpen(true)}
              >
                <Card className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200 px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md">
                        <Shield className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-slate-900 text-lg">Status & Classification</h3>
                        <p className="text-sm text-slate-500 mt-0.5">Current Status & PMI Process Group</p>
                      </div>
                    </div>
                  </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2.5">
                      <Label htmlFor="status" className="text-slate-700">
                        Status
                      </Label>
                      <select
                        id="status"
                        value={formData.status}
                        onChange={(e) => handleChange('status', e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 hover:border-slate-400 focus:border-[#742774] focus:ring-2 focus:ring-purple-100 transition-colors bg-white shadow-sm text-sm"
                      >
                        <option value="Draft">Draft</option>
                        <option value="In Review">In Review</option>
                        <option value="Approved">Approved</option>
                        <option value="On Hold">On Hold</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>

                    <div className="space-y-2.5">
                      <Label htmlFor="stage" className="text-slate-700">
                        Stage (PMI Process Group)
                      </Label>
                      <select
                        id="stage"
                        value={formData.stage}
                        onChange={(e) => handleChange('stage', e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 hover:border-slate-400 focus:border-[#742774] focus:ring-2 focus:ring-purple-100 transition-colors bg-white shadow-sm text-sm"
                      >
                        <option value="Initiating">Initiating</option>
                        <option value="Planning">Planning</option>
                        <option value="Executing">Executing</option>
                        <option value="Monitoring">Monitoring & Controlling</option>
                        <option value="Closing">Closing</option>
                      </select>
                    </div>
                  </div>
                </div>
                </Card>
              </CommentableSection>
            </TabsContent>

            {/* Assessments - Collapsible Sections */}
            <TabsContent value="value-financials" className="mt-0">
              <div className="w-full space-y-3 pb-[30px] px-8 min-h-[calc(100vh-280px)] pt-[0px] pr-[30px] pl-[0px]">
                
                {/* Investment Section */}
                <CommentableSection
                  sectionId="investment-main"
                  sectionName="Investment"
                  commentCount={getCommentCountForSection('investment-main')}
                  unresolvedCount={getUnresolvedCountForSection('investment-main')}
                  onAddComment={handleAddComment}
                  onViewComments={() => setIsCommentPanelOpen(true)}
                >
                  <Collapsible defaultOpen={false} className="w-full">
                    <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100")}>
                          <DollarSign className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">Investment</h3>
                          <p className="text-xs text-slate-500">Upfront one-off expenditure</p>
                        </div>
                      </CollapsibleTrigger>
                      <div className="flex items-center gap-3">
                        {formData.options && formData.options.length > 0 && (
                          <Badge variant="outline" className="text-xs font-medium">
                            {formData.options.length} {formData.options.length === 1 ? 'option' : 'options'}
                          </Badge>
                        )}
                        <CollapsibleTrigger>
                          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                      </div>
                    </div>
                    <CollapsibleContent>
                      <div className="border-t border-slate-200">
                        {formData.options && formData.options.length > 0 ? (
                          <>
                            {/* Content Area */}
                            <div className="p-4">
                              {investmentViewMode === 'sections' ? (
                                <div className="space-y-4">
                                  {formData.options.map(option => (
                                    <OptionInvestmentSection
                                      key={option.id}
                                      option={option}
                                      lineItems={formData.financialLineItems || []}
                                      onUpdateLineItems={handleFinancialLineItemsChange}
                                      discountRate={formData.discountRate || 8.0}
                                      inflationRate={formData.inflationRate || 3.0}
                                      isPreferred={option.isPreferred}
                                      onAddComment={handleAddComment}
                                      onViewComments={() => setIsCommentPanelOpen(true)}
                                      commentCount={getCommentCountForSection}
                                    />
                                  ))}
                                </div>
                              ) : (
                                <OptionInvestmentCompareView
                                  options={formData.options}
                                  lineItems={formData.financialLineItems || []}
                                  discountRate={formData.discountRate || 8.0}
                                  inflationRate={formData.inflationRate || 3.0}
                                />
                              )}
                            </div>
                          </>
                        ) : (
                          <div className="text-center py-16 px-6">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-4">
                              <DollarSign className="h-8 w-8 text-slate-400" />
                            </div>
                            <h4 className="text-slate-900 mb-2">No Options Defined</h4>
                            <p className="text-sm text-slate-500 mb-4 max-w-md mx-auto">
                              Create options in the Factsheet tab to track investment costs and compare financial scenarios
                            </p>
                            <Button
                              onClick={() => setActiveTab('general')}
                              size="sm"
                              style={{ backgroundColor: '#742774' }}
                              className="shadow-sm"
                            >
                              Go to Factsheet
                            </Button>
                          </div>
                        )}
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              </CommentableSection>

                {/* Ongoing Costs Section */}
                <Collapsible defaultOpen={false} className="w-full">
                  <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-green-100")}>
                          <RefreshCw className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">Ongoing Costs</h3>
                          <p className="text-xs text-slate-500">Recurring operational expenditure</p>
                        </div>
                      </CollapsibleTrigger>
                      <div className="flex items-center gap-3">
                        {formData.options && formData.options.length > 0 && (
                          <Badge variant="outline" className="text-xs font-medium">
                            {formData.options.length} {formData.options.length === 1 ? 'option' : 'options'}
                          </Badge>
                        )}
                        <CollapsibleTrigger>
                          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                      </div>
                    </div>
                    <CollapsibleContent>
                      <div className="border-t border-slate-200 p-6">
                        {formData.options && formData.options.length > 0 ? (
                          <div className="space-y-6">
                            {formData.options.map(option => (
                              <OptionOperatingCostsSection
                                key={option.id}
                                option={option}
                                lineItems={formData.financialLineItems || []}
                                onUpdateLineItems={handleFinancialLineItemsChange}
                                isPreferred={option.isPreferred}
                              />
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-16 px-6">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-4">
                              <RefreshCw className="h-8 w-8 text-slate-400" />
                            </div>
                            <h4 className="text-slate-900 mb-2">No Options Defined</h4>
                            <p className="text-sm text-slate-500 mb-4 max-w-md mx-auto">
                              Create options in the Factsheet tab to track ongoing operational costs
                            </p>
                            <Button
                              onClick={() => setActiveTab('general')}
                              size="sm"
                              style={{ backgroundColor: '#742774' }}
                              className="shadow-sm"
                            >
                              Go to Factsheet
                            </Button>
                          </div>
                        )}
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>

                {/* Quantified Benefits Section */}
                <Collapsible defaultOpen={false} className="w-full">
                  <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-emerald-100")}>
                          <TrendingUp className="h-5 w-5 text-emerald-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">Quantitative Benefits</h3>
                          <p className="text-xs text-slate-500">Financial benefits and cost savings</p>
                        </div>
                      </CollapsibleTrigger>
                      <div className="flex items-center gap-3">
                        <CollapsibleTrigger>
                          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                      </div>
                    </div>
                    <CollapsibleContent>
                      <div className="border-t border-slate-200 p-6">
                        {formData.options && formData.options.length > 0 ? (
                          <div className="space-y-6">
                            {formData.options.map(option => (
                              <OptionFinancialBenefitsSection
                                key={option.id}
                                option={option}
                                benefitLineItems={formData.benefitLineItems || []}
                                onUpdateBenefits={handleBenefitLineItemsChange}
                                isPreferred={option.isPreferred}
                              />
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-16 px-6">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-4">
                              <TrendingUp className="h-8 w-8 text-slate-400" />
                            </div>
                            <h4 className="text-slate-900 mb-2">No Options Defined</h4>
                            <p className="text-sm text-slate-500 mb-4 max-w-md mx-auto">
                              Create options in the Factsheet tab to track quantified financial benefits
                            </p>
                            <Button
                              onClick={() => setActiveTab('general')}
                              size="sm"
                              style={{ backgroundColor: '#742774' }}
                              className="shadow-sm"
                            >
                              Go to Factsheet
                            </Button>
                          </div>
                        )}
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>

                {/* Non-Financial Benefits Section */}
                <Collapsible defaultOpen={false} className="w-full">
                  <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-purple-100")}>
                          <Target className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">Qualitative Benefits</h3>
                          <p className="text-xs text-slate-500">Qualitative impacts and value</p>
                        </div>
                      </CollapsibleTrigger>
                      <div className="flex items-center gap-3">
                        <CollapsibleTrigger>
                          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                      </div>
                    </div>
                    <CollapsibleContent>
                      <div className="border-t border-slate-200 p-6">
                        <BenefitsGrid
                          benefits={(formData.benefitLineItems || []).filter(b => 
                            b.tier1Category !== 'Financial' && 
                            b.tier1Category !== 'Cost Savings' && 
                            b.tier1Category !== 'Revenue Generation'
                          )}
                          onUpdateBenefits={handleBenefitLineItemsChange}
                          options={formData.options || []}
                        />
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>

                {/* Analysis Section Header */}
                <div className="mt-8 mb-4">
                  <h2 className="text-slate-900 font-semibold text-left text-[18px] font-bold px-[10px] py-[0px]">Analysis</h2>
                </div>

                {/* Financial Analysis Section (moved from Analysis tab) */}
                <Collapsible defaultOpen={false} className="w-full">
                  <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-amber-100")}>
                          <TrendingUp className="h-5 w-5 text-amber-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">Financial Analysis</h3>
                          <p className="text-sm text-slate-600 mt-0.5">Compare investment costs across options</p>
                        </div>
                      </CollapsibleTrigger>
                      <div className="flex items-center gap-3">
                        <CollapsibleTrigger>
                          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                      </div>
                    </div>
                    <CollapsibleContent>
                      <div className="border-t border-slate-200">
                        <OptionsCompareView
                          options={formData.options || []}
                        />
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>

                {/* Value & Benefits Analysis Section (moved from Analysis tab) */}
                <Collapsible defaultOpen={false} className="w-full">
                  <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-indigo-100")}>
                          <Target className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">Value & Benefits Analysis</h3>
                          <p className="text-xs text-slate-500">Compare benefits realization across options</p>
                        </div>
                      </CollapsibleTrigger>
                      <div className="flex items-center gap-3">
                        <CollapsibleTrigger>
                          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                      </div>
                    </div>
                    <CollapsibleContent>
                      <div className="border-t border-slate-200">
                        <OptionsBenefitsCompareView
                          options={formData.options || []}
                          benefitLineItems={formData.benefitLineItems || []}
                        />
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>

                {/* Total Cost of Ownership Section (moved from Analysis tab) */}
                <Collapsible defaultOpen={false} className="w-full">
                  <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-rose-100")}>
                          <BarChart3 className="h-5 w-5 text-rose-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">Total Cost of Ownership (TCO)</h3>
                          <p className="text-xs text-slate-500">Investment + Operating costs over time</p>
                        </div>
                      </CollapsibleTrigger>
                      <div className="flex items-center gap-3">
                        <CollapsibleTrigger>
                          <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                        </CollapsibleTrigger>
                      </div>
                    </div>
                    <CollapsibleContent>
                      <div className="border-t border-slate-200">
                        <OptionsTotalCostView
                          options={formData.options || []}
                          investmentLineItems={formData.financialLineItems || []}
                          operatingCostLineItems={formData.operatingCostLineItems || []}
                          discountRate={formData.discountRate || 8.0}
                          inflationRate={formData.inflationRate || 3.0}
                        />
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>

              </div>
            </TabsContent>

            {/* OLD Financials Tab - HIDDEN */}
            <TabsContent value="financials-old" className="mt-0">
              <div className="space-y-6 pb-8">
                {/* Introduction Banner */}
                <div className="px-6 pt-2 pb-4">
                  <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border border-blue-200 rounded-lg px-5 py-3.5">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                        <DollarSign className="h-4 w-4 text-[#742774]" />
                      </div>
                      <div>
                        <h5 className="text-slate-900 mb-1">Investment</h5>
                        <p className="text-sm text-slate-700">
                          The upfront, one-off expenditure required to design, deliver, and implement the initiative.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* View Toggle */}
                {formData.options && formData.options.length > 0 && (
                  <div className="flex items-center gap-2 px-6 pb-4">
                    <span className="text-sm text-slate-600 mr-2">VIEW AS:</span>
                    <button
                      onClick={() => setInvestmentViewMode('sections')}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all",
                        investmentViewMode === 'sections'
                          ? 'bg-[#742774] text-white shadow-sm'
                          : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                      )}
                    >
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">Sections</span>
                    </button>
                    <button
                      onClick={() => setInvestmentViewMode('comparison')}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all",
                        investmentViewMode === 'comparison'
                          ? 'bg-[#742774] text-white shadow-sm'
                          : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                      )}
                    >
                      <BarChart3 className="h-4 w-4" />
                      <span className="text-sm">Comparison</span>
                    </button>
                  </div>
                )}

                {/* Conditional View Rendering */}
                <div className="px-6 space-y-6">
                  {formData.options && formData.options.length > 0 ? (
                    <>
                      {investmentViewMode === 'sections' ? (
                        // Sections View (Current)
                        formData.options.map(option => (
                          <CommentableSection
                            key={option.id}
                            sectionId={`option-${option.id}`}
                            sectionName={`${option.name} - Investment`}
                            commentCount={getCommentCountForSection(`option-${option.id}`)}
                            unresolvedCount={getUnresolvedCountForSection(`option-${option.id}`)}
                            onAddComment={handleAddComment}
                            onViewComments={() => setIsCommentPanelOpen(true)}
                          >
                            <OptionInvestmentSection
                              option={option}
                              lineItems={formData.financialLineItems || []}
                              onUpdateLineItems={handleFinancialLineItemsChange}
                              discountRate={formData.discountRate || 8.0}
                              inflationRate={formData.inflationRate || 3.0}
                              isPreferred={option.isPreferred}
                            />
                          </CommentableSection>
                        ))
                      ) : (
                        // Comparison View (New)
                        <OptionInvestmentCompareView
                          options={formData.options}
                          lineItems={formData.financialLineItems || []}
                          discountRate={formData.discountRate || 8.0}
                          inflationRate={formData.inflationRate || 3.0}
                        />
                      )}
                    </>
                  ) : (
                    <Card className="border-2 border-dashed border-slate-300">
                      <div className="flex flex-col items-center justify-center py-16 px-6">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
                          <DollarSign className="h-8 w-8 text-slate-400" />
                        </div>
                        <h3 className="text-slate-900 text-lg mb-2">No Options Defined</h3>
                        <p className="text-slate-500 text-center max-w-md text-sm mb-4">
                          Create options in the <span className="font-medium">Options & Scenarios</span> tab to track investment costs per option.
                        </p>
                        <Button
                          onClick={() => setActiveTab('options')}
                          className="shadow-sm"
                          style={{ backgroundColor: '#742774' }}
                        >
                          Go to Options & Scenarios
                        </Button>
                      </div>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Requirements Tab - Removed: Content moved to Factsheet as collapsible section */}
            {/* <TabsContent value="requirements" className="mt-0 h-[calc(100vh-200px)]">
              <div className="h-full overflow-hidden">
                <RequirementsTab
                  businessCase={formData}
                  onUpdateBusinessCase={(updatedCase) => {
                    setFormData(updatedCase);
                    setHasUnsavedChanges(true);
                  }}
                />
              </div>
            </TabsContent> */}

            {/* Options Tab - Removed: Content moved to Factsheet */}
            {/* <TabsContent value="options" className="mt-0 h-[calc(100vh-200px)]">
              <div className="h-full flex flex-col overflow-hidden">
                <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-200 bg-white">
                  <span className="text-sm text-slate-600 mr-2">VIEW AS:</span>
                  <button
                    onClick={() => setOptionsViewMode('grid')}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all",
                      optionsViewMode === 'grid'
                        ? 'bg-[#742774] text-white shadow-sm'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                    )}
                  >
                    <Table className="h-4 w-4" />
                    <span className="text-sm">Grid</span>
                  </button>
                  <button
                    onClick={() => setOptionsViewMode('cards')}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all",
                      optionsViewMode === 'cards'
                        ? 'bg-[#742774] text-white shadow-sm'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                    )}
                  >
                    <LayoutGrid className="h-4 w-4" />
                    <span className="text-sm">Cards</span>
                  </button>
                </div>

                <div className="flex-1 overflow-hidden">
                  {optionsViewMode === 'cards' ? (
                    <OptionsCardView
                      options={formData.options || []}
                      onChange={handleOptionsChange}
                    />
                  ) : (
                    <OptionsGrid
                      options={formData.options || []}
                      onChange={handleOptionsChange}
                    />
                  )}
                </div>
              </div>
            </TabsContent> */}

            {/* Financial Comparison Tab - REMOVED: Moved to Value & Financials as collapsible section */}
            {/* <TabsContent value="financial-comparison" className="mt-0 h-[calc(100vh-200px)]">
              <div className="h-full overflow-hidden">
                <OptionsCompareView
                  options={formData.options || []}
                />
              </div>
            </TabsContent> */}

            {/* OLD Financial Benefits Tab - HIDDEN */}
            <TabsContent value="financial-benefits-old" className="mt-0">
              <div className="space-y-6 pb-8">
                {/* Introduction Banner */}
                <div className="px-6 pt-2 pb-4">
                  <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 border border-green-200 rounded-lg px-5 py-3.5">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                        <TrendingUp className="h-4 w-4 text-[#742774]" />
                      </div>
                      <div>
                        <h5 className="text-slate-900 mb-1">Quantified Benefits</h5>
                        <p className="text-sm text-slate-700">
                          Quantifiable financial benefits expected from each option, including cost savings, revenue generation, and cost avoidance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Per-Option Financial Benefits Sections */}
                <div className="px-6 space-y-6">
                  {formData.options && formData.options.length > 0 ? (
                    formData.options.map(option => (
                      <CommentableSection
                        key={option.id}
                        sectionId={`option-benefits-${option.id}`}
                        sectionName={`${option.name} - Financial Benefits`}
                        commentCount={getCommentCountForSection(`option-benefits-${option.id}`)}
                        unresolvedCount={getUnresolvedCountForSection(`option-benefits-${option.id}`)}
                        onAddComment={handleAddComment}
                        onViewComments={() => setIsCommentPanelOpen(true)}
                      >
                        <OptionFinancialBenefitsSection
                          option={option}
                          benefitLineItems={formData.benefitLineItems || []}
                          onUpdateBenefits={handleBenefitLineItemsChange}
                          isPreferred={option.isPreferred}
                        />
                      </CommentableSection>
                    ))
                  ) : (
                    <Card className="border-2 border-dashed border-slate-300">
                      <div className="flex flex-col items-center justify-center py-16 px-6">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
                          <TrendingUp className="h-8 w-8 text-slate-400" />
                        </div>
                        <h3 className="text-slate-900 text-lg mb-2">No Options Defined</h3>
                        <p className="text-slate-500 text-center max-w-md text-sm mb-4">
                          Create options in the <span className="font-medium">Options & Scenarios</span> tab to track financial benefits per option.
                        </p>
                        <Button
                          onClick={() => setActiveTab('options')}
                          className="shadow-sm"
                          style={{ backgroundColor: '#742774' }}
                        >
                          Go to Options & Scenarios
                        </Button>
                      </div>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* OLD Business Benefits Tab - HIDDEN */}
            <TabsContent value="business-benefits-old" className="mt-0 h-[calc(100vh-200px)]">
              <div className="flex flex-col h-full p-6 overflow-auto">
                <BenefitsGrid
                  benefits={(formData.benefitLineItems || []).filter(b => 
                    b.tier1Category !== 'Financial' && 
                    b.tier1Category !== 'Cost Savings' && 
                    b.tier1Category !== 'Revenue Generation'
                  )}
                  onUpdateBenefits={handleBenefitLineItemsChange}
                  options={formData.options || []}
                />
              </div>
            </TabsContent>

            {/* Benefits Comparison Tab - REMOVED: Moved to Value & Financials as collapsible section */}
            {/* <TabsContent value="benefits-comparison" className="mt-0 h-[calc(100vh-200px)]">
              <div className="h-full overflow-hidden">
                <OptionsBenefitsCompareView
                  options={formData.options || []}
                  benefitLineItems={formData.benefitLineItems || []}
                />
              </div>
            </TabsContent> */}

            {/* Requirements Tab - Removed: Content moved to Factsheet as collapsible section */}

            {/* People - Collapsible Sections */}
            <TabsContent value="people-capability" className="mt-0">
              <div className="w-full space-y-3 pb-[30px] px-8 min-h-[calc(100vh-280px)] pt-[0px] pr-[30px] pl-[0px]">
                
                {/* RACI Matrix Section */}
                <CommentableSection
                  sectionId="raci-matrix"
                  sectionName="RACI Matrix"
                  commentCount={getCommentCountForSection('raci-matrix')}
                  unresolvedCount={getUnresolvedCountForSection('raci-matrix')}
                  onAddComment={handleAddComment}
                  onViewComments={() => setIsCommentPanelOpen(true)}
                >
                  <Collapsible defaultOpen={false} className="w-full">
                    <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                      <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                        <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-violet-100")}>
                            <Table className="h-5 w-5 text-violet-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900">RACI Matrix</h3>
                            <p className="text-xs text-slate-500">Responsibility assignment matrix for key deliverables</p>
                          </div>
                        </CollapsibleTrigger>
                        <div className="flex items-center gap-3">
                          <CollapsibleTrigger>
                            <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                          </CollapsibleTrigger>
                        </div>
                      </div>
                      <CollapsibleContent>
                        <div className="border-t border-slate-200 p-6">
                          {/* RACI Matrix Content - Deliverable-Centric View */}
                          <div className="space-y-4">
                            {/* Header with description and Add button */}
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-sm text-slate-600">Responsibility assignment matrix per deliverable</h3>
                              </div>
                              <Button
                                size="sm"
                                onClick={handleAddDeliverable}
                                className="gap-2 bg-[#742774] hover:bg-[#5a1d5a] text-white"
                              >
                                <Plus className="h-4 w-4" />
                                Add RACI Entry
                              </Button>
                            </div>

                            {/* RACI Table - Deliverable Rows */}
                            <div className="border border-slate-200 rounded-lg overflow-hidden">
                              <table className="w-full">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                  <tr>
                                    <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700 w-[200px]">
                                      Deliverable
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                                      Responsible
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                                      Accountable
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                                      Consulted
                                    </th>
                                    <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                                      Informed
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                  {raciDeliverables.map((deliverable) => {
                                    // Get all people assigned to this deliverable for each RACI role
                                    const responsible = raciPeople.filter(p => p.assignments[deliverable.id] === 'R');
                                    const accountable = raciPeople.filter(p => p.assignments[deliverable.id] === 'A');
                                    const consulted = raciPeople.filter(p => p.assignments[deliverable.id] === 'C');
                                    const informed = raciPeople.filter(p => p.assignments[deliverable.id] === 'I');

                                    return (
                                      <tr key={deliverable.id} className="group hover:bg-slate-50">
                                        <td className="px-4 py-3 align-top">
                                          <div className="flex items-start gap-2">
                                            <Textarea
                                              value={deliverable.name}
                                              onChange={(e) => handleUpdateDeliverableName(deliverable.id, e.target.value)}
                                              className="text-sm font-medium border-none bg-transparent focus:bg-white focus:border-slate-300 px-0 min-h-[28px] resize-none overflow-hidden"
                                              rows={1}
                                              onInput={(e) => {
                                                e.currentTarget.style.height = 'auto';
                                                e.currentTarget.style.height = e.currentTarget.scrollHeight + 'px';
                                              }}
                                            />
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              onClick={() => handleDeleteDeliverable(deliverable.id)}
                                              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                                            >
                                              <X className="h-3 w-3 text-red-500" />
                                            </Button>
                                          </div>
                                        </td>
                                        <td className="px-4 py-3">
                                          <div className="flex flex-wrap gap-2">
                                            {responsible.map(person => (
                                              <Badge
                                                key={person.id}
                                                variant="outline"
                                                className="bg-green-100 border-green-200 text-green-700 hover:bg-green-200 cursor-pointer"
                                                onClick={() => handleRACIClick(person.id, deliverable.id)}
                                              >
                                                {person.name}
                                              </Badge>
                                            ))}
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              onClick={() => {
                                                // Find first unassigned person or add new
                                                const unassigned = raciPeople.find(p => !p.assignments[deliverable.id]);
                                                if (unassigned) {
                                                  handleRACIClick(unassigned.id, deliverable.id);
                                                }
                                              }}
                                              className="h-6 px-2 text-xs text-slate-400 hover:text-slate-600"
                                            >
                                              <Plus className="h-3 w-3" />
                                            </Button>
                                          </div>
                                        </td>
                                        <td className="px-4 py-3">
                                          <div className="flex flex-wrap gap-2">
                                            {accountable.map(person => (
                                              <Badge
                                                key={person.id}
                                                variant="outline"
                                                className="bg-blue-100 border-blue-200 text-blue-700 hover:bg-blue-200 cursor-pointer"
                                                onClick={() => handleRACIClick(person.id, deliverable.id)}
                                              >
                                                {person.name}
                                              </Badge>
                                            ))}
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              onClick={() => {
                                                const unassigned = raciPeople.find(p => !p.assignments[deliverable.id]);
                                                if (unassigned) {
                                                  handleRACIClick(unassigned.id, deliverable.id);
                                                }
                                              }}
                                              className="h-6 px-2 text-xs text-slate-400 hover:text-slate-600"
                                            >
                                              <Plus className="h-3 w-3" />
                                            </Button>
                                          </div>
                                        </td>
                                        <td className="px-4 py-3">
                                          <div className="flex flex-wrap gap-2">
                                            {consulted.map(person => (
                                              <Badge
                                                key={person.id}
                                                variant="outline"
                                                className="bg-orange-100 border-orange-200 text-orange-700 hover:bg-orange-200 cursor-pointer"
                                                onClick={() => handleRACIClick(person.id, deliverable.id)}
                                              >
                                                {person.name}
                                              </Badge>
                                            ))}
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              onClick={() => {
                                                const unassigned = raciPeople.find(p => !p.assignments[deliverable.id]);
                                                if (unassigned) {
                                                  handleRACIClick(unassigned.id, deliverable.id);
                                                }
                                              }}
                                              className="h-6 px-2 text-xs text-slate-400 hover:text-slate-600"
                                            >
                                              <Plus className="h-3 w-3" />
                                            </Button>
                                          </div>
                                        </td>
                                        <td className="px-4 py-3">
                                          <div className="flex flex-wrap gap-2">
                                            {informed.map(person => (
                                              <span
                                                key={person.id}
                                                className="text-sm text-slate-600 cursor-pointer hover:text-slate-900"
                                                onClick={() => handleRACIClick(person.id, deliverable.id)}
                                              >
                                                {person.name}
                                              </span>
                                            ))}
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              onClick={() => {
                                                const unassigned = raciPeople.find(p => !p.assignments[deliverable.id]);
                                                if (unassigned) {
                                                  handleRACIClick(unassigned.id, deliverable.id);
                                                }
                                              }}
                                              className="h-6 px-2 text-xs text-slate-400 hover:text-slate-600"
                                            >
                                              <Plus className="h-3 w-3" />
                                            </Button>
                                          </div>
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>

                            {/* Add Person Button */}
                            <div className="flex justify-end">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={handleAddPerson}
                                className="gap-2 border-slate-300 text-slate-700 hover:bg-slate-50"
                              >
                                <Plus className="h-4 w-4" />
                                Add Person to Pool
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                </CommentableSection>

                {/* Project Team Section */}
                <CommentableSection
                  sectionId="project-team"
                  sectionName="Project Team"
                  commentCount={getCommentCountForSection('project-team')}
                  unresolvedCount={getUnresolvedCountForSection('project-team')}
                  onAddComment={handleAddComment}
                  onViewComments={() => setIsCommentPanelOpen(true)}
                >
                  <Collapsible defaultOpen={false} className="w-full">
                    <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                      <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                        <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100")}>
                            <Users className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900">Project Team</h3>
                            <p className="text-xs text-slate-500">Project/Initiative Stakeholders ({(formData.projectStakeholders || []).length} members)</p>
                          </div>
                        </CollapsibleTrigger>
                        <div className="flex items-center gap-3">
                          <CollapsibleTrigger>
                            <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                          </CollapsibleTrigger>
                        </div>
                      </div>
                      <CollapsibleContent>
                        <div className="border-t border-slate-200">
                          {/* Project Team Content */}
                          <ProjectStakeholdersSection
                            stakeholders={formData.projectStakeholders || []}
                            onUpdate={handleProjectStakeholdersChange}
                          />
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                </CommentableSection>

                {/* Business Case Team Section */}
                <CommentableSection
                  sectionId="business-case-team"
                  sectionName="Business Case Team"
                  commentCount={getCommentCountForSection('business-case-team')}
                  unresolvedCount={getUnresolvedCountForSection('business-case-team')}
                  onAddComment={handleAddComment}
                  onViewComments={() => setIsCommentPanelOpen(true)}
                >
                  <Collapsible defaultOpen={false} className="w-full">
                    <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                      <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                        <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-purple-100")}>
                            <Users className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900">Business Case Team</h3>
                            <p className="text-xs text-slate-500">Team Members ({(formData.businessCaseStakeholders || []).length} members)</p>
                          </div>
                        </CollapsibleTrigger>
                        <div className="flex items-center gap-3">
                          <CollapsibleTrigger>
                            <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                          </CollapsibleTrigger>
                        </div>
                      </div>
                      <CollapsibleContent>
                        <div className="border-t border-slate-200">
                          {/* Business Case Team Content */}
                          <BusinessCaseStakeholdersSection
                            stakeholders={formData.businessCaseStakeholders || []}
                            onUpdate={handleBCStakeholdersChange}
                          />
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                </CommentableSection>

                {/* My Analysis Section */}
                <CommentableSection
                  sectionId="stakeholder-analysis"
                  sectionName="My Analysis"
                  commentCount={getCommentCountForSection('stakeholder-analysis')}
                  unresolvedCount={getUnresolvedCountForSection('stakeholder-analysis')}
                  onAddComment={handleAddComment}
                  onViewComments={() => setIsCommentPanelOpen(true)}
                >
                  <Collapsible defaultOpen={false} className="w-full">
                    <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                      <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                        <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-amber-100")}>
                            <Activity className="h-5 w-5 text-amber-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900">My Analysis</h3>
                            <p className="text-xs text-slate-500">Stakeholder analysis and impact assessment</p>
                          </div>
                        </CollapsibleTrigger>
                        <div className="flex items-center gap-3">
                          <CollapsibleTrigger>
                            <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                          </CollapsibleTrigger>
                        </div>
                      </div>
                      <CollapsibleContent>
                        <div className="border-t border-slate-200 p-6">
                          <StakeholderAnalysisSection
                            analysis={formData.stakeholderAnalysis || []}
                            businessCaseStakeholders={formData.businessCaseStakeholders || []}
                            projectStakeholders={formData.projectStakeholders || []}
                            onUpdate={handleStakeholderAnalysisChange}
                          />
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                </CommentableSection>

                {/* Organisation Section */}
                <CommentableSection
                  sectionId="organisation"
                  sectionName="Organisation"
                  commentCount={getCommentCountForSection('organisation')}
                  unresolvedCount={getUnresolvedCountForSection('organisation')}
                  onAddComment={handleAddComment}
                  onViewComments={() => setIsCommentPanelOpen(true)}
                >
                  <Collapsible defaultOpen={false} className="w-full">
                    <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
                      <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                        <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-green-100")}>
                            <Building2 className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900">Organisation</h3>
                            <p className="text-xs text-slate-500">Organisational units and structure ({(formData.organisations || []).length} units)</p>
                          </div>
                        </CollapsibleTrigger>
                        <div className="flex items-center gap-3">
                          <CollapsibleTrigger>
                            <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                          </CollapsibleTrigger>
                        </div>
                      </div>
                      <CollapsibleContent>
                        <div className="border-t border-slate-200">
                          {/* Organisation Content */}
                          <OrganisationSection
                            organisations={formData.organisations || []}
                            onUpdateOrganisations={handleOrganisationsChange}
                          />
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                </CommentableSection>

              </div>
            </TabsContent>

            {/* OLD Resources Tab - BACKUP */}
            <TabsContent value="resources-old" className="mt-0 h-full">
              <div className="h-[calc(100vh-180px)]">
                <ResourcesTab
                  businessCaseStakeholders={formData.businessCaseStakeholders || []}
                  projectStakeholders={formData.projectStakeholders || []}
                  stakeholderAnalysis={formData.stakeholderAnalysis || []}
                  materialResources={formData.materialResources || []}
                  equipmentResources={formData.equipmentResources || []}
                  onUpdateBCStakeholders={handleBCStakeholdersChange}
                  onUpdateProjectStakeholders={handleProjectStakeholdersChange}
                  onUpdateAnalysis={handleStakeholderAnalysisChange}
                  onUpdateMaterial={handleMaterialResourcesChange}
                  onUpdateEquipment={handleEquipmentResourcesChange}
                />
              </div>
            </TabsContent>

            {/* OLD Team Impact / Analysis Tab - BACKUP */}
            <TabsContent value="team-impact-old" className="mt-0 h-full">
              <div className="h-[calc(100vh-180px)] overflow-auto p-6">
                <StakeholderAnalysisSection
                  analysis={formData.stakeholderAnalysis || []}
                  businessCaseStakeholders={formData.businessCaseStakeholders || []}
                  projectStakeholders={formData.projectStakeholders || []}
                  onUpdate={handleStakeholderAnalysisChange}
                />
              </div>
            </TabsContent>

            {/* OLD Organisation & Capability Tab - BACKUP */}
            <TabsContent value="organisation-old" className="mt-0 h-full">
              <div className="h-[calc(100vh-180px)]">
                <OrganisationCapabilityTab
                  organisations={formData.organisations || []}
                  capabilities={formData.capabilities || []}
                  onUpdateOrganisations={handleOrganisationsChange}
                  onUpdateCapabilities={handleCapabilitiesChange}
                />
              </div>
            </TabsContent>

            {/* Preferred Option Tab - Removed: Content moved to Factsheet */}
            {/* <TabsContent value="preferred-option" className="mt-0 h-[calc(100vh-200px)]">
              <div className="h-full overflow-hidden">
                <OptionsScenarios
                  options={formData.options || []}
                  onChange={handleOptionsChange}
                />
              </div>
            </TabsContent> */}

            {/* OLD Operating Costs Tab - HIDDEN */}
            <TabsContent value="operating-costs-old" className="mt-0">
              <div className="space-y-6 pb-8">
                {/* Introduction Banner */}
                <div className="px-6 pt-2 pb-4">
                  <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 border border-emerald-200 rounded-lg px-5 py-3.5">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                        <RefreshCw className="h-4 w-4 text-[#742774]" />
                      </div>
                      <div>
                        <h5 className="text-slate-900 mb-1">Operating Costs</h5>
                        <p className="text-sm text-slate-700">
                          The recurring annual expenditure required to support, operate, and sustain the initiative in business-as-usual.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Per-Option Operating Costs Sections */}
                <div className="px-6 space-y-6">
                  {formData.options && formData.options.length > 0 ? (
                    formData.options.map(option => (
                      <OptionOperatingCostsSection
                        key={option.id}
                        option={option}
                        lineItems={formData.operatingCostLineItems || []}
                        onUpdateLineItems={handleOperatingCostLineItemsChange}
                        discountRate={formData.discountRate || 8.0}
                        inflationRate={formData.inflationRate || 3.0}
                        isPreferred={option.isPreferred}
                      />
                    ))
                  ) : (
                    <Card className="border-2 border-dashed border-slate-300">
                      <div className="flex flex-col items-center justify-center py-16 px-6">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
                          <RefreshCw className="h-8 w-8 text-slate-400" />
                        </div>
                        <h3 className="text-slate-900 text-lg mb-2">No Options Defined</h3>
                        <p className="text-slate-500 text-center max-w-md text-sm mb-4">
                          Create options in the <span className="font-medium">Options & Scenarios</span> tab to track operating costs per option.
                        </p>
                        <Button
                          onClick={() => setActiveTab('options')}
                          className="shadow-sm"
                          style={{ backgroundColor: '#742774' }}
                        >
                          Go to Options & Scenarios
                        </Button>
                      </div>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Total Cost Comparison Tab - REMOVED: Moved to Value & Financials as collapsible section */}
            {/* <TabsContent value="total-cost-comparison" className="mt-0 h-[calc(100vh-200px)]">
              <OptionsTotalCostView
                options={formData.options || []}
                investmentLineItems={formData.financialLineItems || []}
                operatingCostLineItems={formData.operatingCostLineItems || []}
                discountRate={formData.discountRate || 8.0}
                inflationRate={formData.inflationRate || 3.0}
              />
            </TabsContent> */}

            {/* Risks Tab */}
            <TabsContent value="risk" className="mt-0">
              <RisksTab
                risks={formData.risks}
                deliveryTimelineRisks={formData.deliveryTimelineRisks}
                strategicOrganisationalRisks={formData.strategicOrganisationalRisks}
                onRisksChange={handleRisksChange}
                onDeliveryTimelineRisksChange={handleDeliveryTimelineRisksChange}
                onStrategicOrganisationalRisksChange={handleStrategicOrganisationalRisksChange}
                onAddComment={handleAddComment}
                onViewComments={() => setIsCommentPanelOpen(true)}
                commentCount={getCommentCountForSection}
              />
            </TabsContent>

            {/* Governance Tab */}
            <TabsContent value="governance" className="mt-0 h-full">
              <div className="h-full overflow-auto p-6 bg-slate-50">
                <div className="max-w-5xl mx-auto space-y-6">
                  {/* Governance Tab - Sections are collapsible internally */}
                  <GovernanceTab businessCase={formData} onUpdate={handleGovernanceUpdate} />

                  {/* Approval Workflow Section */}
                  <div>
                    <ApprovalTab 
                      businessCaseId={formData.id}
                      businessCaseTitle={formData.title}
                      isOpen={isApprovalOpen}
                      onOpenChange={setIsApprovalOpen}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Integrations Tab */}
            <TabsContent value="integrations" className="mt-0 h-full">
              <div className="h-full overflow-auto p-6">
                <div className="max-w-5xl mx-auto">
                  <IntegrationsTab 
                    businessCase={formData}
                    onUpdate={handleGovernanceUpdate}
                  />
                </div>
              </div>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history" className="mt-0 h-full">
              <div className="h-full overflow-auto p-6">
                <div className="max-w-5xl mx-auto space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-slate-900 flex items-center gap-2">
                        <History className="h-5 w-5 text-[#742774]" />
                        Audit History
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Track all changes made to this business case with the ability to restore previous versions
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {auditLogs.filter(log => log.businessCaseId === formData.id).length} Changes
                    </Badge>
                  </div>

                  {/* Audit Logs */}
                  <div className="space-y-4">
                    {/* Sample audit logs for demonstration - showing realistic changes */}
                    {[
                      {
                        id: 'audit-inline-001',
                        businessCaseId: formData.id,
                        action: 'Updated',
                        userName: 'Sarah Johnson',
                        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
                        changes: [
                          { field: 'Status', oldValue: 'Draft', newValue: 'In Review' },
                          { field: 'Confidence Level', oldValue: 'Medium', newValue: 'High' }
                        ],
                        snapshot: formData
                      },
                      {
                        id: 'audit-inline-002',
                        businessCaseId: formData.id,
                        action: 'Added Requirements',
                        userName: 'Michael Chen',
                        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
                        changes: [
                          { field: 'Requirements', oldValue: '12 requirements', newValue: '18 requirements' },
                          { field: 'Functional Requirements', oldValue: '8', newValue: '12' },
                          { field: 'Non-Functional Requirements', oldValue: '4', newValue: '6' }
                        ],
                        snapshot: formData
                      },
                      {
                        id: 'audit-inline-003',
                        businessCaseId: formData.id,
                        action: 'Updated',
                        userName: 'Emily Rodriguez',
                        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
                        changes: [
                          { field: 'Title', oldValue: 'AI Learning Platform', newValue: formData.title },
                          { field: 'Portfolio', oldValue: 'Technology', newValue: formData.portfolio }
                        ],
                        snapshot: formData
                      },
                      {
                        id: 'audit-inline-004',
                        businessCaseId: formData.id,
                        action: 'Added Financial Data',
                        userName: 'David Park',
                        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
                        changes: [
                          { field: 'Investment (Option 1)', oldValue: '$0', newValue: '$450,000' },
                          { field: 'Operating Costs (Annual)', oldValue: '$0', newValue: '$85,000' },
                          { field: 'Expected Benefits (5yr)', oldValue: '$0', newValue: '$1.2M' }
                        ],
                        snapshot: formData
                      },
                      {
                        id: 'audit-inline-005',
                        businessCaseId: formData.id,
                        action: 'Added Risks',
                        userName: 'Sarah Johnson',
                        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
                        changes: [
                          { field: 'Risk Register', oldValue: '3 risks', newValue: '8 risks' },
                          { field: 'High Risks', oldValue: '1', newValue: '2' },
                          { field: 'Medium Risks', oldValue: '2', newValue: '4' }
                        ],
                        snapshot: formData
                      },
                      {
                        id: 'audit-inline-006',
                        businessCaseId: formData.id,
                        action: 'Created',
                        userName: 'Michael Chen',
                        timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
                        changes: [
                          { field: 'Business Case', oldValue: '', newValue: 'Created initial business case' }
                        ],
                        snapshot: formData
                      },
                      // Include actual audit logs if they exist
                      ...auditLogs.filter(log => log.businessCaseId === formData.id)
                    ]
                      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                      .map((log) => (
                        <Card key={log.id} className="p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge 
                                  variant="outline" 
                                  className={cn(
                                    "text-xs",
                                    log.action === 'Created' && "bg-green-50 text-green-700 border-green-300",
                                    log.action === 'Updated' && "bg-blue-50 text-blue-700 border-blue-300",
                                    log.action.includes('Added') && "bg-purple-50 text-purple-700 border-purple-300"
                                  )}
                                >
                                  {log.action}
                                </Badge>
                                <span className="text-sm text-slate-600">
                                  by <span className="font-medium">{log.userName}</span>
                                </span>
                                <span className="text-sm text-slate-400">
                                  •
                                </span>
                                <span className="text-sm text-slate-400">
                                  {new Date(log.timestamp).toLocaleString()}
                                </span>
                              </div>
                              {log.changes && log.changes.length > 0 && (
                                <div className="text-sm text-slate-700 mt-3 bg-slate-50 rounded-lg p-3">
                                  <p className="font-medium mb-2 text-slate-900">Changes:</p>
                                  <ul className="space-y-1.5 text-slate-600">
                                    {log.changes.map((change, idx) => (
                                      <li key={idx} className="flex items-start gap-2">
                                        <span className="text-slate-400 mt-0.5">•</span>
                                        <span>
                                          <span className="font-medium text-slate-700">{change.field}:</span>{' '}
                                          <span className="text-slate-500">{change.oldValue || '(empty)'}</span>
                                          {' → '}
                                          <span className="text-slate-900 font-medium">{change.newValue || '(empty)'}</span>
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                            {log.snapshot && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setFormData(log.snapshot!);
                                  setHasUnsavedChanges(true);
                                }}
                                className="flex items-center gap-2 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700"
                              >
                                <RotateCcw className="h-3 w-3" />
                                Restore
                              </Button>
                            )}
                          </div>
                        </Card>
                      ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Collaboration Tab */}
            <TabsContent value="comments" className="mt-0 h-full">
              <div className="h-full overflow-auto p-6 bg-slate-50">
                <div className="max-w-5xl mx-auto space-y-6">
                  {/* Comments & Feedback Collapsible Section */}
                  <Collapsible open={isCommentsOpen} onOpenChange={setIsCommentsOpen}>
                    <Card className="border border-slate-200 shadow-sm">
                      {/* Collapsible Header */}
                      <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                        <div className="flex items-center justify-between">
                          <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
                            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#6A2DE6] to-purple-700 flex items-center justify-center shadow-sm">
                              <MessageSquare className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <h2 className="text-slate-900 text-left">Comments & Feedback</h2>
                              <p className="text-sm text-slate-600 mt-0.5">
                                All comments and feedback for this business case across all sections
                              </p>
                            </div>
                          </CollapsibleTrigger>
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="text-xs">
                              {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
                            </Badge>
                            <CollapsibleTrigger className="p-1.5">
                              {isCommentsOpen ? (
                                <ChevronDown className="h-5 w-5 text-slate-400" />
                              ) : (
                                <ChevronDown className="h-5 w-5 text-slate-400 -rotate-90" />
                              )}
                            </CollapsibleTrigger>
                          </div>
                        </div>
                      </div>

                      {/* Collapsible Content */}
                      <CollapsibleContent>
                        <div className="p-6 space-y-6">
                          {/* Add Comment Button */}
                          <div className="flex justify-end">
                            <Button
                              size="sm"
                              className="gap-2 bg-[#742774] hover:bg-[#5a1d5a]"
                              onClick={() => setShowAddComment(!showAddComment)}
                            >
                              <Plus className="h-4 w-4" />
                              Add Comment
                            </Button>
                          </div>

                  {/* Add Comment Form */}
                  {showAddComment && (
                    <Card className="border-[#742774] border-2 shadow-md">
                      <div className="p-6">
                        <h3 className="font-medium text-slate-900 mb-4">Add New Comment</h3>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="comment-section">Section</Label>
                            <Select
                              value={newCommentSection}
                              onValueChange={setNewCommentSection}
                            >
                              <SelectTrigger id="comment-section">
                                <SelectValue placeholder="Select a section to comment on" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="factsheet">Factsheet</SelectItem>
                                <SelectItem value="value-financials">Assessments</SelectItem>
                                <SelectItem value="options">Options Analysis</SelectItem>
                                <SelectItem value="requirements">Requirements</SelectItem>
                                <SelectItem value="risks">Risks & Dependencies</SelectItem>
                                <SelectItem value="people-capability">People</SelectItem>
                                <SelectItem value="stakeholders">Stakeholders</SelectItem>
                                <SelectItem value="governance">Governance & Approval</SelectItem>
                                <SelectItem value="documentation">Documentation</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="comment-content">Comment</Label>
                            <Textarea
                              id="comment-content"
                              placeholder="Enter your comment or feedback..."
                              value={newCommentContent}
                              onChange={(e) => setNewCommentContent(e.target.value)}
                              rows={4}
                              className="resize-none"
                            />
                          </div>
                          <div className="flex items-center gap-2 justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setShowAddComment(false);
                                setNewCommentSection('');
                                setNewCommentContent('');
                              }}
                            >
                              Cancel
                            </Button>
                            <Button
                              size="sm"
                              className="bg-[#742774] hover:bg-[#5a1d5a]"
                              onClick={() => {
                                if (newCommentSection && newCommentContent.trim()) {
                                  const sectionNames: Record<string, string> = {
                                    'factsheet': 'Factsheet',
                                    'value-financials': 'Assessments',
                                    'options': 'Options Analysis',
                                    'requirements': 'Requirements',
                                    'risks': 'Risks & Dependencies',
                                    'people-capability': 'People',
                                    'stakeholders': 'Stakeholders',
                                    'governance': 'Governance & Approval',
                                    'documentation': 'Documentation'
                                  };
                                  handleAddComment(
                                    newCommentSection,
                                    sectionNames[newCommentSection] || newCommentSection,
                                    newCommentContent
                                  );
                                  setShowAddComment(false);
                                  setNewCommentSection('');
                                  setNewCommentContent('');
                                }
                              }}
                              disabled={!newCommentSection || !newCommentContent.trim()}
                            >
                              Post Comment
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  )}

                  {/* Comments List */}
                  <div className="space-y-4">
                    {comments.length > 0 ? (
                      comments.map((comment) => (
                        <Card key={comment.id} className="border-slate-200 shadow-sm overflow-hidden">
                          <div className="p-6">
                            {/* Comment Header */}
                            <div className="flex items-start gap-4 mb-4">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-medium flex-shrink-0">
                                {comment.author ? comment.author.split(' ').map(n => n[0]).join('') : comment.authorAvatar || '?'}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-1">
                                  <span className="font-medium text-slate-900">{comment.author || 'Unknown User'}</span>
                                  <span className="text-xs text-slate-500">
                                    {typeof comment.timestamp === 'string' ? comment.timestamp : new Date(comment.timestamp).toLocaleString()}
                                  </span>
                                  {comment.sectionId && (
                                    <Badge 
                                      variant="outline" 
                                      className="text-xs cursor-pointer hover:bg-[#742774] hover:text-white transition-colors"
                                      onClick={() => {
                                        const sectionTabMap: Record<string, string> = {
                                          'factsheet': 'factsheet',
                                          'value-financials': 'value',
                                          'financials-costs': 'value',
                                          'benefits-efficiency': 'value',
                                          'options': 'options',
                                          'option-2': 'options',
                                          'requirements': 'requirements',
                                          'requirements-functional': 'requirements',
                                          'risks': 'risks',
                                          'risks-security': 'risks',
                                          'people-capability': 'people',
                                          'stakeholders': 'stakeholders',
                                          'governance': 'governance',
                                          'documentation': 'documentation',
                                          'timeline': 'factsheet',
                                          'benefits-quantitative': 'value'
                                        };
                                        const targetTab = sectionTabMap[comment.sectionId] || 'factsheet';
                                        setActiveTab(targetTab);
                                      }}
                                    >
                                      {comment.sectionName || comment.sectionId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                    </Badge>
                                  )}
                                  {comment.resolved && (
                                    <Badge className="bg-green-100 text-green-700 border-green-300 text-xs">
                                      <CheckCircle2 className="h-3 w-3 mr-1" />
                                      Resolved
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-slate-700 text-sm leading-relaxed">{comment.content}</p>
                              </div>
                            </div>

                            {/* Reactions */}
                            {comment.reactions && comment.reactions.length > 0 && (
                              <div className="flex items-center gap-2 mb-3 pl-14">
                                {comment.reactions.map((reaction, idx) => {
                                  const emoji = reaction.type === 'thumbsUp' ? '👍' : reaction.type === 'thumbsDown' ? '👎' : '❤️';
                                  return (
                                    <Badge key={idx} variant="outline" className="text-xs bg-slate-50">
                                      {emoji} {reaction.users.length}
                                    </Badge>
                                  );
                                })}
                              </div>
                            )}

                            {/* Replies */}
                            {comment.replies && comment.replies.length > 0 && (
                              <div className="pl-14 space-y-3 mt-4 border-l-2 border-slate-200">
                                {comment.replies.map((reply) => (
                                  <div key={reply.id} className="pl-4">
                                    <div className="flex items-start gap-3">
                                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                                        {reply.author ? reply.author.split(' ').map(n => n[0]).join('') : reply.authorAvatar || '?'}
                                      </div>
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                          <span className="font-medium text-slate-900 text-sm">{reply.author || 'Unknown User'}</span>
                                          <span className="text-xs text-slate-500">
                                            {typeof reply.timestamp === 'string' ? reply.timestamp : new Date(reply.timestamp).toLocaleString()}
                                          </span>
                                        </div>
                                        <p className="text-slate-700 text-sm">{reply.content}</p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Actions */}
                            <div className="flex items-center gap-3 pt-3 pl-14 border-t border-slate-100 mt-4">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 text-xs hover:bg-purple-50 hover:text-[#742774]"
                                onClick={() => setReplyingToComment(replyingToComment === comment.id ? null : comment.id)}
                              >
                                Reply
                              </Button>
                              {!comment.resolved && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 text-xs hover:bg-green-50 hover:text-green-700"
                                  onClick={() => handleResolveComment(comment.id)}
                                >
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                  Resolve
                                </Button>
                              )}
                            </div>

                            {/* Reply Form */}
                            {replyingToComment === comment.id && (
                              <div className="mt-4 pl-14">
                                <div className="flex gap-3">
                                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                                    YO
                                  </div>
                                  <div className="flex-1 space-y-2">
                                    <Textarea
                                      placeholder="Write a reply..."
                                      value={replyContent}
                                      onChange={(e) => setReplyContent(e.target.value)}
                                      rows={2}
                                      className="resize-none text-sm"
                                    />
                                    <div className="flex gap-2 justify-end">
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                          setReplyingToComment(null);
                                          setReplyContent('');
                                        }}
                                      >
                                        Cancel
                                      </Button>
                                      <Button
                                        size="sm"
                                        className="bg-[#742774] hover:bg-[#5a1d5a]"
                                        onClick={() => {
                                          if (replyContent.trim()) {
                                            handleReplyToComment(comment.id, replyContent);
                                            setReplyingToComment(null);
                                            setReplyContent('');
                                          }
                                        }}
                                        disabled={!replyContent.trim()}
                                      >
                                        Post Reply
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </Card>
                      ))
                    ) : (
                      <Card className="border-2 border-dashed border-slate-300">
                        <div className="flex flex-col items-center justify-center py-16 px-6">
                          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
                            <MessageSquare className="h-8 w-8 text-slate-400" />
                          </div>
                          <h3 className="text-slate-900 text-lg mb-2">No Comments Yet</h3>
                          <p className="text-slate-500 text-center max-w-md text-sm">
                            Comments and feedback from stakeholders will appear here
                          </p>
                        </div>
                      </Card>
                    )}
                  </div>
                        </div>
                      </CollapsibleContent>
                    </Card>
                  </Collapsible>
                </div>
              </div>
            </TabsContent>

            {/* OLD Financial Benefits Tab 2 - HIDDEN */}
            <TabsContent value="financial-benefits-old-2" className="mt-0">
              <div className="space-y-6 pb-8">
                {/* Introduction Banner */}
                <div className="px-6 pt-2 pb-4">
                  <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 border border-green-200 rounded-lg px-5 py-3.5">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                        <TrendingUp className="h-4 w-4 text-[#742774]" />
                      </div>
                      <div>
                        <h5 className="text-slate-900 mb-1">Financial Benefits</h5>
                        <p className="text-sm text-slate-700">
                          Quantifiable financial benefits expected from each option, including cost savings, revenue generation, and cost avoidance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Per-Option Financial Benefits Sections */}
                <div className="px-6 space-y-6">
                  {formData.options && formData.options.length > 0 ? (
                    formData.options.map(option => (
                      <OptionFinancialBenefitsSection
                        key={option.id}
                        option={option}
                        benefitLineItems={formData.benefitLineItems || []}
                        onUpdateBenefits={handleBenefitLineItemsChange}
                        isPreferred={option.isPreferred}
                      />
                    ))
                  ) : (
                    <Card className="border-2 border-dashed border-slate-300">
                      <div className="flex flex-col items-center justify-center py-16 px-6">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4">
                          <TrendingUp className="h-8 w-8 text-slate-400" />
                        </div>
                        <h3 className="text-slate-900 text-lg mb-2">No Options Defined</h3>
                        <p className="text-slate-500 text-center max-w-md text-sm mb-4">
                          Create options in the <span className="font-medium">Options & Scenarios</span> tab to track financial benefits per option.
                        </p>
                        <Button
                          onClick={() => setActiveTab('options')}
                          className="shadow-sm"
                          style={{ backgroundColor: '#742774' }}
                        >
                          Go to Options & Scenarios
                        </Button>
                      </div>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Business Benefits Tab */}
            <TabsContent value="business-benefits" className="mt-0 h-full">
              <BenefitsGrid
                benefits={(formData.benefitLineItems || []).filter(b => 
                  b.tier1Category !== 'Top Line' && 
                  b.tier1Category !== 'Bottom Line'
                )}
                onUpdateBenefits={handleBenefitLineItemsChange}
                options={formData.options || []}
              />
            </TabsContent>

            {/* Benefits Comparison Tab */}
            <TabsContent value="benefits-comparison" className="mt-0 h-full">
              <div className="h-full overflow-auto">
                <OptionsBenefitsCompareView
                  options={formData.options || []}
                  benefitLineItems={formData.benefitLineItems || []}
                />
              </div>
            </TabsContent>

            {/* Documentation Tab */}
            <TabsContent value="documentation" className="mt-0">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-slate-900 flex items-center gap-2">
                      <Folder className="h-5 w-5 text-[#742774]" />
                      Document Library
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Supporting documents and artifacts for this business case
                    </p>
                  </div>
                  <Button
                    style={{ backgroundColor: '#742774' }}
                    className="shadow-sm"
                    onClick={() => setIsDocumentDrawerOpen(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Link Document
                  </Button>
                </div>

                {/* Documents Table */}
                <Card className="overflow-hidden border-slate-200 shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="text-left px-6 py-4 text-sm text-slate-700">Document Name</th>
                          <th className="text-left px-6 py-4 text-sm text-slate-700">Last Modified</th>
                          <th className="text-left px-6 py-4 text-sm text-slate-700">Owner</th>
                          <th className="text-right px-6 py-4 text-sm text-slate-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {documents.map((doc) => {
                          const getDocIcon = (iconName: string) => {
                            const icons: Record<string, any> = {
                              FileText,
                              FileCheck,
                              Calendar
                            };
                            return icons[iconName] || FileText;
                          };
                          const DocIcon = getDocIcon(doc.icon);
                          return (
                            <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="h-10 w-10 rounded-lg bg-purple-50 flex items-center justify-center">
                                    <DocIcon className="h-5 w-5 text-[#742774]" />
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-900">{doc.name}</p>
                                    <p className="text-xs text-slate-500">{doc.type}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-600">
                                {doc.modified}
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs">
                                    {doc.owner.split(' ').map(n => n[0]).join('')}
                                  </div>
                                  <span className="text-sm text-slate-700">{doc.owner}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                      <Download className="h-4 w-4 mr-2" />
                                      Download
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Share2 className="h-4 w-4 mr-2" />
                                      Share
                                    </DropdownMenuItem>
                                    <DropdownMenuItem 
                                      className="text-red-600"
                                      onClick={() => handleDeleteDocument(doc.id)}
                                    >
                                      <X className="h-4 w-4 mr-2" />
                                      Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* Placeholder tabs for new navigation items */}
            {[
              'background',
              'dependencies', 'assurance-notes', 
              'team-impact'
            ].map(tabId => {
              const tabLabels: Record<string, string> = {
                background: 'Background',
                'operating-costs': 'Operating Costs',
                'preferred-option': 'Preferred Option',
                risk: 'Key Risks',
                governance: 'Governance & Controls',
                dependencies: 'Dependencies',
                'assurance-notes': 'Assurance Notes',
                'team-impact': 'Team Impact'
              };
              
              return (
                <TabsContent key={tabId} value={tabId} className="mt-0">
                  <Card className="mx-auto max-w-2xl mt-12 shadow-sm border-slate-200">
                    <div className="flex flex-col items-center justify-center py-16 px-6">
                      <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center mb-6 shadow-sm">
                        <BookOpen className="h-10 w-10 text-[#742774]" />
                      </div>
                      <h3 className="text-slate-900 text-xl mb-2">
                        {tabLabels[tabId]}
                      </h3>
                      <p className="text-slate-500 text-center max-w-md text-sm">
                        This section is being developed. Fields and functionality will be available soon.
                      </p>
                      <Badge variant="outline" className="mt-4 text-xs border-purple-200 text-[#742774] bg-purple-50">
                        Coming Soon
                      </Badge>
                    </div>
                  </Card>
                </TabsContent>
              );
            })}
        </div>
      </Tabs>

      {/* Link Objectives Dialog */}
      <LinkObjectivesDialog
        isOpen={isLinkObjectivesDialogOpen}
        onClose={() => setIsLinkObjectivesDialogOpen(false)}
        masterObjectives={masterObjectives}
        currentObjectiveIds={(formData.objectives || []).map(obj => obj.id)}
        onLinkObjectives={handleLinkObjectives}
      />

      {/* Audit History Panel */}
      <AuditHistoryPanel
        businessCase={formData}
        auditLogs={auditLogs}
        isOpen={isAuditHistoryOpen}
        onClose={() => setIsAuditHistoryOpen(false)}
        onRestore={(snapshot) => {
          setFormData(snapshot);
          setHasUnsavedChanges(true);
          setIsAuditHistoryOpen(false);
        }}
      />



      {/* Download Options Dialog */}
      <DownloadOptionsDialog
        open={isDownloadDialogOpen}
        onOpenChange={setIsDownloadDialogOpen}
        onDownloadAll={handleDownloadAll}
        onDownloadFinancials={handleDownloadFinancials}
        onDownloadBenefits={handleDownloadBenefits}
        businessCaseId={formData.id}
      />

      {/* Document Upload Drawer */}
      <Sheet open={isDocumentDrawerOpen} onOpenChange={setIsDocumentDrawerOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Link Document</SheetTitle>
            <SheetDescription>
              Link an existing document to the business case library
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="docName" className="text-slate-700 font-medium">
                Document Name
              </Label>
              <Input
                id="docName"
                value={documentForm.name}
                onChange={(e) => setDocumentForm({ ...documentForm, name: e.target.value })}
                className="bg-white h-10 border-slate-300"
                placeholder="Enter document name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="docType" className="text-slate-700 font-medium">
                Document Type
              </Label>
              <Select
                value={documentForm.type}
                onValueChange={(value) => setDocumentForm({ ...documentForm, type: value })}
              >
                <SelectTrigger id="docType" className="bg-white h-10 border-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PDF Document">PDF Document</SelectItem>
                  <SelectItem value="Word Document">Word Document</SelectItem>
                  <SelectItem value="Excel Spreadsheet">Excel Spreadsheet</SelectItem>
                  <SelectItem value="PowerPoint Presentation">PowerPoint Presentation</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="docOwner" className="text-slate-700 font-medium">
                Owner
              </Label>
              <Input
                id="docOwner"
                value={documentForm.owner}
                onChange={(e) => setDocumentForm({ ...documentForm, owner: e.target.value })}
                className="bg-white h-10 border-slate-300"
                placeholder="Enter owner name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="docLocation" className="text-slate-700 font-medium">
                Document Location
              </Label>
              <Input
                id="docLocation"
                className="bg-white h-10 border-slate-300"
                placeholder="Enter SharePoint URL, file path, or location"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              onClick={() => setIsDocumentDrawerOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              style={{ backgroundColor: '#742774' }}
              onClick={handleAddDocument}
              className="flex-1"
            >
              Link Document
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function TrendingUp({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );
}
