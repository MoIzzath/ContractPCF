import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import { CommentableSection } from "./CommentableSection";
import {
  BusinessCase,
  ObjectiveItem,
  OptionItem,
  RiskItem,
  BusinessCapability,
} from "../types/business-case";
import { OptionsCardView } from "./OptionsCardView";
import { OptionsGrid } from "./OptionsGrid";
import { RisksTab } from "./RisksTab";
import { GovernanceTab } from "./GovernanceTab";
import { RequirementsSection } from "./RequirementsSection";
import { CapabilitySection } from "./people/CapabilitySection";
import {
  FileText,
  Target,
  Calendar,
  ChevronDown,
  Plus,
  Link2,
  X,
  Check,
  ChevronsUpDown,
  Link,
  Building2,
  Clock,
  Activity,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Save,
  XCircle,
  ChevronRight,
  LayoutGrid,
  Table,
  GitBranch,
  AlertTriangle,
  Shield,
  FileCheck,
} from "lucide-react";
import { cn } from "./ui/utils";

interface FactsheetTabProps {
  formData: BusinessCase;
  isNew: boolean;
  portfolios: string[];
  availableInitiatives: any[];
  initiativeComboboxOpen: boolean;
  initiativeSearchValue: string;
  optionsViewMode: "grid" | "cards";
  handleChange: (field: keyof BusinessCase, value: any) => void;
  handlePortfolioChange: (value: string) => void;
  handleObjectivesChange: (objectives: ObjectiveItem[]) => void;
  handleAddObjective: () => void;
  handleDeleteObjective: (id: string) => void;
  handleUpdateObjective: (
    id: string,
    field: keyof ObjectiveItem,
    value: any,
  ) => void;
  handleCreateNewInitiative: () => void;
  handleOptionsChange: (options: OptionItem[]) => void;
  setIsLinkObjectivesDialogOpen: (open: boolean) => void;
  setInitiativeComboboxOpen: (open: boolean) => void;
  setInitiativeSearchValue: (value: string) => void;
  setOptionsViewMode: (mode: "grid" | "cards") => void;
  getPortfolioCode: (portfolio: string) => string;
  getCommentCountForSection: (sectionId: string) => number;
  getUnresolvedCountForSection: (sectionId: string) => number;
  handleAddComment: (
    sectionId: string,
    comment: string,
  ) => void;
  setIsCommentPanelOpen: (open: boolean) => void;
  // Risk handlers
  onRisksChange?: (risks: RiskItem[]) => void;
  onDeliveryTimelineRisksChange?: (text: string) => void;
  onStrategicOrganisationalRisksChange?: (text: string) => void;
  // Governance handler
  handleGovernanceUpdate?: (
    field: keyof BusinessCase,
    value: any,
  ) => void;
  // Capability handlers
  onUpdateCapabilities?: (
    capabilities: BusinessCapability[],
  ) => void;
}

// Status configurations with colors and icons
const statusConfig = {
  Draft: {
    color: "bg-slate-500",
    textColor: "text-slate-700",
    bgLight: "bg-slate-50",
    icon: AlertCircle,
    label: "Draft",
  },
  "In Review": {
    color: "bg-blue-500",
    textColor: "text-blue-700",
    bgLight: "bg-blue-50",
    icon: Activity,
    label: "In Review",
  },
  Approved: {
    color: "bg-green-500",
    textColor: "text-green-700",
    bgLight: "bg-green-50",
    icon: CheckCircle2,
    label: "Approved",
  },
  "On Hold": {
    color: "bg-amber-500",
    textColor: "text-amber-700",
    bgLight: "bg-amber-50",
    icon: Clock,
    label: "On Hold",
  },
  Rejected: {
    color: "bg-red-500",
    textColor: "text-red-700",
    bgLight: "bg-red-50",
    icon: X,
    label: "Rejected",
  },
  Closed: {
    color: "bg-gray-400",
    textColor: "text-gray-600",
    bgLight: "bg-gray-50",
    icon: CheckCircle2,
    label: "Closed",
  },
};

export function FactsheetTab({
  formData,
  isNew,
  portfolios,
  availableInitiatives,
  initiativeComboboxOpen,
  initiativeSearchValue,
  optionsViewMode,
  handleChange,
  handlePortfolioChange,
  handleObjectivesChange,
  handleAddObjective,
  handleDeleteObjective,
  handleUpdateObjective,
  handleCreateNewInitiative,
  handleOptionsChange,
  setIsLinkObjectivesDialogOpen,
  setInitiativeComboboxOpen,
  setInitiativeSearchValue,
  setOptionsViewMode,
  getPortfolioCode,
  getCommentCountForSection,
  getUnresolvedCountForSection,
  handleAddComment,
  setIsCommentPanelOpen,
  onRisksChange,
  onDeliveryTimelineRisksChange,
  onStrategicOrganisationalRisksChange,
  handleGovernanceUpdate,
  onUpdateCapabilities,
}: FactsheetTabProps) {
  const [editingSection, setEditingSection] = useState<
    string | null
  >(null);
  const [tempFormData, setTempFormData] =
    useState<BusinessCase>(formData);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(formData.title);
  const [isDependencyPanelOpen, setIsDependencyPanelOpen] =
    useState(false);
  const [dependencies, setDependencies] = useState([
    {
      id: "1",
      name: "Customer Portal Enhancement",
      type: "Requires Completion",
      relatedProject: "BC-2024-015",
      impact: "High",
      status: "In Progress",
      description:
        "This project requires the customer portal to be enhanced before implementation can begin.",
    },
    {
      id: "2",
      name: "Data Migration Platform",
      type: "Shared Resources",
      relatedProject: "BC-2024-022",
      impact: "Medium",
      status: "Planned",
      description:
        "Shares development team resources with the data migration initiative.",
    },
    {
      id: "3",
      name: "API Gateway Upgrade",
      type: "Technical Dependency",
      relatedProject: "BC-2024-008",
      impact: "Critical",
      status: "Completed",
      description:
        "Requires the new API gateway infrastructure to be in place.",
    },
  ]);

  const currentStatus =
    statusConfig[
      formData.status as keyof typeof statusConfig
    ] || statusConfig["Draft"];
  const StatusIcon = currentStatus.icon;

  const startEditing = (section: string) => {
    setTempFormData({ ...formData });
    setEditingSection(section);
  };

  const saveSection = () => {
    // Copy all temp changes back to form
    Object.keys(tempFormData).forEach((key) => {
      handleChange(
        key as keyof BusinessCase,
        tempFormData[key as keyof BusinessCase],
      );
    });
    setEditingSection(null);
  };

  const cancelEditing = () => {
    setTempFormData({ ...formData });
    setEditingSection(null);
  };

  const updateTempData = (
    field: keyof BusinessCase,
    value: any,
  ) => {
    setTempFormData({ ...tempFormData, [field]: value });
  };

  const isEditing = (section: string) =>
    editingSection === section;

  const startEditingTitle = () => {
    setTempTitle(formData.title);
    setIsEditingTitle(true);
  };

  const saveTitleEdit = () => {
    handleChange("title", tempTitle);
    setIsEditingTitle(false);
  };

  const cancelTitleEdit = () => {
    setTempTitle(formData.title);
    setIsEditingTitle(false);
  };

  // Calculate completion status
  const getBusinessContextStatus = () => {
    // DEMO: Force to show "In Progress"
    return "In Progress";
  };

  const getScopeStatus = () => {
    // DEMO: Force to show "Not Started"
    return "Not Started";
  };

  const getStrategicStatus = () => {
    // DEMO: Force to show "In Progress"
    return "In Progress";
  };

  const getPlanningStatus = () => {
    // DEMO: Force to show "Completed"
    return "Completed";
  };

  const getOptionsStatus = () => {
    if (!formData.options || formData.options.length === 0)
      return "Not Started";
    if (formData.options.some((opt) => opt.isPreferred))
      return "Completed";
    return "In Progress";
  };

  const getStatusBadge = (status: string) => {
    const config = {
      Completed: {
        bg: "bg-green-100",
        text: "text-green-700",
        dot: "bg-green-500",
      },
      "In Progress": {
        bg: "bg-amber-100",
        text: "text-amber-700",
        dot: "bg-amber-500",
      },
      "Not Started": {
        bg: "bg-slate-100",
        text: "text-slate-600",
        dot: "bg-slate-400",
      },
    };
    const style =
      config[status as keyof typeof config] ||
      config["Not Started"];

    return (
      <Badge
        variant="outline"
        className={cn(
          "px-3 py-1 text-xs font-medium border-0",
          style.bg,
          style.text,
        )}
      >
        <div
          className={cn(
            "w-1.5 h-1.5 rounded-full mr-2",
            style.dot,
          )}
        />
        {status}
      </Badge>
    );
  };

  return (
    <div className="space-y-3 pb-8 min-h-[calc(100vh-280px)]">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
              Business Case Name
            </Label>
            {!isEditingTitle ? (
              <div className="flex items-center gap-3 group">
                <h1 className="text-2xl font-semibold text-slate-900">
                  {formData.title || "Untitled Business Case"}
                </h1>
                <Button
                  onClick={startEditingTitle}
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Edit2 className="h-4 w-4 text-slate-400 hover:text-slate-600" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 mb-3">
                <Input
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  className="text-2xl font-semibold h-12"
                  placeholder="Enter business case name"
                  autoFocus
                />
                <Button
                  onClick={saveTitleEdit}
                  size="sm"
                  className="h-9 px-3 bg-emerald-600 hover:bg-emerald-700"
                >
                  <Save className="h-4 w-4" />
                </Button>
                <Button
                  onClick={cancelTitleEdit}
                  variant="ghost"
                  size="sm"
                  className="h-9 px-3"
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col gap-1">
              <Label className="text-xs text-slate-500">
                Status
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  onChange({ ...formData, status: value })
                }
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="In Review">
                    In Review
                  </SelectItem>
                  <SelectItem value="Approved">
                    Approved
                  </SelectItem>
                  <SelectItem value="Rejected">
                    Rejected
                  </SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                  <SelectItem value="On Hold">
                    On Hold
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <Label className="text-xs text-slate-500">
                Stage (PMI Process)
              </Label>
              <Select
                value={formData.stage || "Planning"}
                onValueChange={(value) =>
                  onChange({ ...formData, stage: value })
                }
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Initiating">
                    Initiating
                  </SelectItem>
                  <SelectItem value="Planning">
                    Planning
                  </SelectItem>
                  <SelectItem value="Executing">
                    Executing
                  </SelectItem>
                  <SelectItem value="Monitoring">
                    Monitoring & Controlling
                  </SelectItem>
                  <SelectItem value="Closing">
                    Closing
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-600">
          {formData.portfolio && (
            <span className="flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-slate-400" />
              {formData.portfolio}
            </span>
          )}
          {formData.plannedStartDate &&
            formData.plannedEndDate && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-slate-400" />
                {formData.plannedStartDate} →{" "}
                {formData.plannedEndDate}
              </span>
            )}
          <Button
            variant="link"
            className="h-auto p-0 text-blue-600 hover:text-blue-700"
            onClick={() => window.open("/project", "_blank")}
          >
            Go To Project:{" "}
            {formData.projectTitle || "Customer Portal Design"}
          </Button>
        </div>
      </div>

      {/* Business Context */}
      <CommentableSection
        sectionId="business-context"
        sectionName="Business Context"
        commentCount={getCommentCountForSection(
          "business-context",
        )}
        unresolvedCount={getUnresolvedCountForSection(
          "business-context",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-blue-100",
                  )}
                >
                  <Building2 className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Business Context
                  </h3>
                  <p className="text-xs text-slate-500">
                    Why this matters and what drives it
                  </p>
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
                <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  {getStatusBadge(getBusinessContextStatus())}
                  <div className="flex items-center gap-2">
                    {!isEditing("businessContext") ? (
                      <Button
                        onClick={() =>
                          startEditing("businessContext")
                        }
                        variant="ghost"
                        size="sm"
                        className="h-8 px-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      >
                        <Edit2 className="h-4 w-4 mr-1.5" />
                        Edit
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={() => saveSection()}
                          size="sm"
                          className="h-8 px-3 bg-blue-600 hover:bg-blue-700"
                        >
                          <Save className="h-4 w-4 mr-1.5" />
                          Save
                        </Button>
                        <Button
                          onClick={() => cancelEditing()}
                          variant="ghost"
                          size="sm"
                          className="h-8 px-3"
                        >
                          <XCircle className="h-4 w-4 mr-1.5" />
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                {!isEditing("businessContext") ? (
                  // VIEW MODE
                  <div className="px-6 py-6 space-y-6">
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Purpose{" "}
                        <span className="text-slate-400">
                          (What are we trying to achieve?)
                        </span>
                      </Label>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                        {formData.purpose || (
                          <span className="text-slate-400 italic">
                            Not specified
                          </span>
                        )}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Rationale{" "}
                        <span className="text-slate-400">
                          (Why now? Why this approach?)
                        </span>
                      </Label>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                        {formData.rationale || (
                          <span className="text-slate-400 italic">
                            Not specified
                          </span>
                        )}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Background{" "}
                        <span className="text-slate-400">
                          (Context and history)
                        </span>
                      </Label>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                        {formData.background || (
                          <span className="text-slate-400 italic">
                            Not specified
                          </span>
                        )}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Key Challenges{" "}
                        <span className="text-slate-400">
                          (Problems we're solving)
                        </span>
                      </Label>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                        {formData.keyChallenges || (
                          <span className="text-slate-400 italic">
                            Not specified
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                ) : (
                  // EDIT MODE
                  <div className="px-6 py-6 space-y-6 bg-slate-50/50">
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Purpose
                      </Label>
                      <Textarea
                        value={tempFormData.purpose}
                        onChange={(e) =>
                          updateTempData(
                            "purpose",
                            e.target.value,
                          )
                        }
                        className="min-h-24 resize-none bg-white"
                        placeholder="To enhance student engagement and retention through a personalized AI learning assistant..."
                      />
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Rationale
                      </Label>
                      <Textarea
                        value={tempFormData.rationale}
                        onChange={(e) =>
                          updateTempData(
                            "rationale",
                            e.target.value,
                          )
                        }
                        className="min-h-24 resize-none bg-white"
                        placeholder="Strategic imperative to address declining student satisfaction scores..."
                      />
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Background
                      </Label>
                      <Textarea
                        value={tempFormData.background}
                        onChange={(e) =>
                          updateTempData(
                            "background",
                            e.target.value,
                          )
                        }
                        className="min-h-24 resize-none bg-white"
                        placeholder="Following feedback from students and analysis of engagement metrics..."
                      />
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Key Challenges
                      </Label>
                      <Textarea
                        value={tempFormData.keyChallenges}
                        onChange={(e) =>
                          updateTempData(
                            "keyChallenges",
                            e.target.value,
                          )
                        }
                        className="min-h-24 resize-none bg-white"
                        placeholder="Limited student engagement in online modules, high support ticket volumes..."
                      />
                    </div>
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>

      {/* Scope Definition */}
      <CommentableSection
        sectionId="scope-definition"
        sectionName="Scope Definition"
        commentCount={getCommentCountForSection(
          "scope-definition",
        )}
        unresolvedCount={getUnresolvedCountForSection(
          "scope-definition",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-purple-100",
                  )}
                >
                  <Target className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Scope Definition
                  </h3>
                  <p className="text-xs text-slate-500">
                    Clear boundaries and deliverables
                  </p>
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
                <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  {getStatusBadge(getScopeStatus())}
                  <div className="flex items-center gap-2">
                    {!isEditing("scope") ? (
                      <Button
                        onClick={() => startEditing("scope")}
                        variant="ghost"
                        size="sm"
                        className="h-8 px-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      >
                        <Edit2 className="h-4 w-4 mr-1.5" />
                        Edit
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={() => saveSection()}
                          size="sm"
                          className="h-8 px-3 bg-purple-600 hover:bg-purple-700"
                        >
                          <Save className="h-4 w-4 mr-1.5" />
                          Save
                        </Button>
                        <Button
                          onClick={() => cancelEditing()}
                          variant="ghost"
                          size="sm"
                          className="h-8 px-3"
                        >
                          <XCircle className="h-4 w-4 mr-1.5" />
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                {!isEditing("scope") ? (
                  // VIEW MODE
                  <div className="px-6 py-6 space-y-6">
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Scope Outline{" "}
                        <span className="text-slate-400">
                          (What's included)
                        </span>
                      </Label>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                        {formData.scopeOutline || (
                          <span className="text-slate-400 italic">
                            Not specified
                          </span>
                        )}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Out of Scope{" "}
                        <span className="text-slate-400">
                          (What's excluded)
                        </span>
                      </Label>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                        {formData.outOfScope || (
                          <span className="text-slate-400 italic">
                            Not specified
                          </span>
                        )}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Expected Outcomes{" "}
                        <span className="text-slate-400">
                          (Success looks like...)
                        </span>
                      </Label>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                        {formData.expectedOutcomes || (
                          <span className="text-slate-400 italic">
                            Not specified
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                ) : (
                  // EDIT MODE
                  <div className="px-6 py-6 space-y-6 bg-slate-50/50">
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Scope Outline
                      </Label>
                      <Textarea
                        value={tempFormData.scopeOutline}
                        onChange={(e) =>
                          updateTempData(
                            "scopeOutline",
                            e.target.value,
                          )
                        }
                        className="min-h-24 resize-none bg-white"
                        placeholder="AI chatbot integration, student dashboard, analytics platform..."
                      />
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Out of Scope
                      </Label>
                      <Textarea
                        value={tempFormData.outOfScope}
                        onChange={(e) =>
                          updateTempData(
                            "outOfScope",
                            e.target.value,
                          )
                        }
                        className="min-h-24 resize-none bg-white"
                        placeholder="Full LMS replacement, faculty training portal..."
                      />
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Expected Outcomes
                      </Label>
                      <Textarea
                        value={tempFormData.expectedOutcomes}
                        onChange={(e) =>
                          updateTempData(
                            "expectedOutcomes",
                            e.target.value,
                          )
                        }
                        className="min-h-24 resize-none bg-white"
                        placeholder="NSS score increase by 10%, student retention improvement..."
                      />
                    </div>
                    <div className="flex gap-3 pt-4 border-t border-slate-200">
                      <Button
                        onClick={saveSection}
                        size="sm"
                        className="h-9 bg-purple-600 hover:bg-purple-700"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button
                        onClick={cancelEditing}
                        variant="outline"
                        size="sm"
                        className="h-9"
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>

      {/* Strategic Alignment - Continuing... */}
      <CommentableSection
        sectionId="strategic-alignment"
        sectionName="Strategic Alignment"
        commentCount={getCommentCountForSection(
          "strategic-alignment",
        )}
        unresolvedCount={getUnresolvedCountForSection(
          "strategic-alignment",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-amber-100",
                  )}
                >
                  <TrendingUp className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Strategic Alignment
                  </h3>
                  <p className="text-xs text-slate-500">
                    Portfolio linkage, project details &
                    objectives
                  </p>
                </div>
              </CollapsibleTrigger>
              <div className="flex items-center gap-3">
                {formData.objectives &&
                  formData.objectives.length > 0 && (
                    <Badge
                      variant="outline"
                      className="text-xs font-medium"
                    >
                      {formData.objectives.length} objectives
                    </Badge>
                  )}
                <CollapsibleTrigger>
                  <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </div>
            </div>
            <CollapsibleContent>
              <div className="border-t border-slate-200">
                <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  {getStatusBadge(getStrategicStatus())}
                  <div className="flex items-center gap-2">
                    {!isEditing("strategic") ? (
                      <Button
                        onClick={() =>
                          startEditing("strategic")
                        }
                        variant="ghost"
                        size="sm"
                        className="h-8 px-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      >
                        <Edit2 className="h-4 w-4 mr-1.5" />
                        Edit
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={() => saveSection()}
                          size="sm"
                          className="h-8 px-3 bg-amber-600 hover:bg-amber-700"
                        >
                          <Save className="h-4 w-4 mr-1.5" />
                          Save
                        </Button>
                        <Button
                          onClick={() => cancelEditing()}
                          variant="ghost"
                          size="sm"
                          className="h-8 px-3"
                        >
                          <XCircle className="h-4 w-4 mr-1.5" />
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                {!isEditing("strategic") ? (
                  // VIEW MODE
                  <div className="px-6 py-6 space-y-6">
                    {/* Portfolio, Program & Initiative */}
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Portfolio
                        </Label>
                        <p className="text-sm text-slate-900 font-medium">
                          {formData.portfolio || (
                            <span className="text-slate-400 italic">
                              Not specified
                            </span>
                          )}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Program
                        </Label>
                        <p className="text-sm text-slate-900 font-medium">
                          {formData.program || (
                            <span className="text-slate-400 italic">
                              Not specified
                            </span>
                          )}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Project
                        </Label>
                        <p className="text-sm text-slate-900">
                          {formData.initiative || (
                            <span className="text-slate-400 italic">
                              Not linked
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                    {/* Planning Details */}
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Project Categorization
                        </Label>
                        <p className="text-sm text-slate-900 font-medium">
                          {formData.priority || "-"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Type
                        </Label>
                        <p className="text-sm text-slate-900 font-medium">
                          {formData.type || "-"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Confidence Level
                        </Label>
                        <p className="text-sm text-slate-900 font-medium">
                          {formData.confidenceLevel || "-"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Planned Start Date
                        </Label>
                        <p className="text-sm text-slate-900 font-medium">
                          {formData.plannedStartDate || "-"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Planned End Date
                        </Label>
                        <p className="text-sm text-slate-900 font-medium">
                          {formData.plannedEndDate || "-"}
                        </p>
                      </div>
                    </div>
                    {/* Objectives */}
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                        Strategic Objectives (
                        {formData.objectives?.length || 0})
                      </Label>
                      {formData.objectives &&
                      formData.objectives.length > 0 ? (
                        <div className="space-y-2">
                          {formData.objectives.map((obj) => (
                            <div
                              key={obj.id}
                              className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2"
                            >
                              <div>
                                <p className="text-sm font-medium text-slate-900">
                                  {obj.name}
                                </p>
                                {obj.statement && (
                                  <p className="text-xs text-slate-600 mt-1">
                                    {obj.statement}
                                  </p>
                                )}
                              </div>
                              {obj.contribution && (
                                <div>
                                  <Label className="text-xs uppercase tracking-wide text-slate-500 mb-1 block">
                                    Contribution to this BC
                                  </Label>
                                  <p className="text-xs text-slate-700 leading-relaxed">
                                    {obj.contribution}
                                  </p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-slate-400 italic">
                          No objectives aligned
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  // EDIT MODE
                  <div className="px-6 py-6 space-y-6 bg-slate-50/50">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Portfolio *
                        </Label>
                        <Select
                          value={formData.portfolio || ""}
                          onValueChange={handlePortfolioChange}
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select portfolio" />
                          </SelectTrigger>
                          <SelectContent>
                            {portfolios.map((portfolio) => (
                              <SelectItem
                                key={portfolio}
                                value={portfolio}
                              >
                                {portfolio}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Program
                        </Label>
                        <Input
                          value={tempFormData.program || ""}
                          onChange={(e) =>
                            updateTempData(
                              "program",
                              e.target.value,
                            )
                          }
                          className="h-10"
                          placeholder="e.g., Digital Transformation"
                        />
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Project
                        </Label>
                        <Select
                          value={tempFormData.initiative || ""}
                          onValueChange={(value) =>
                            updateTempData("initiative", value)
                          }
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select project" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Customer Portal Design">
                              Customer Portal Design
                            </SelectItem>
                            <SelectItem value="AI Learning Assistant">
                              AI Learning Assistant
                            </SelectItem>
                            <SelectItem value="Digital Transformation Programme">
                              Digital Transformation Programme
                            </SelectItem>
                            <SelectItem value="Cloud Migration Initiative">
                              Cloud Migration Initiative
                            </SelectItem>
                            <SelectItem value="Mobile App Development">
                              Mobile App Development
                            </SelectItem>
                            <SelectItem value="Data Analytics Platform">
                              Data Analytics Platform
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Project Categorization
                        </Label>
                        <Select
                          value={tempFormData.priority}
                          onValueChange={(value) =>
                            updateTempData("priority", value)
                          }
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select categorization" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Basic">
                              Basic
                            </SelectItem>
                            <SelectItem value="Standard">
                              Standard
                            </SelectItem>
                            <SelectItem value="Complex">
                              Complex
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Type
                        </Label>
                        <Select
                          value={tempFormData.type}
                          onValueChange={(value) =>
                            updateTempData("type", value)
                          }
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Infrastructure">
                              Infrastructure
                            </SelectItem>
                            <SelectItem value="Platform">
                              Platform
                            </SelectItem>
                            <SelectItem value="Application">
                              Application
                            </SelectItem>
                            <SelectItem value="Process">
                              Process
                            </SelectItem>
                            <SelectItem value="Service">
                              Service
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Confidence Level
                        </Label>
                        <Select
                          value={tempFormData.confidenceLevel}
                          onValueChange={(value) =>
                            updateTempData(
                              "confidenceLevel",
                              value,
                            )
                          }
                        >
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="Select confidence" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Low">
                              Low
                            </SelectItem>
                            <SelectItem value="Medium">
                              Medium
                            </SelectItem>
                            <SelectItem value="High">
                              High
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Planned Start Date
                        </Label>
                        <Input
                          type="date"
                          value={tempFormData.plannedStartDate}
                          onChange={(e) =>
                            updateTempData(
                              "plannedStartDate",
                              e.target.value,
                            )
                          }
                          className="h-10"
                        />
                      </div>
                      <div>
                        <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block">
                          Planned End Date
                        </Label>
                        <Input
                          type="date"
                          value={tempFormData.plannedEndDate}
                          onChange={(e) =>
                            updateTempData(
                              "plannedEndDate",
                              e.target.value,
                            )
                          }
                          className="h-10"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block flex items-center justify-between">
                        <span>Strategic Objectives</span>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs border-purple-600 text-purple-600"
                            onClick={() =>
                              setIsLinkObjectivesDialogOpen(
                                true,
                              )
                            }
                          >
                            <Link2 className="h-3 w-3 mr-1" />
                            Align Existing
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            className="h-7 text-xs bg-purple-600 hover:bg-purple-700"
                            onClick={handleAddObjective}
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Create New
                          </Button>
                        </div>
                      </Label>
                      {formData.objectives &&
                      formData.objectives.length > 0 ? (
                        <div className="space-y-3 mt-2">
                          {formData.objectives.map((obj) => (
                            <div
                              key={obj.id}
                              className="p-3 bg-white rounded-lg border border-slate-200"
                            >
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <p className="text-sm font-medium text-slate-900">
                                    {obj.name}
                                  </p>
                                  <p className="text-xs text-slate-500 mt-0.5">
                                    {obj.objectiveIdentifier}
                                  </p>
                                </div>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 w-7 p-0"
                                  onClick={() =>
                                    handleDeleteObjective(
                                      obj.id,
                                    )
                                  }
                                >
                                  <X className="h-3.5 w-3.5" />
                                </Button>
                              </div>
                              <div>
                                <Label className="text-xs uppercase tracking-wide text-slate-500 mb-1 block">
                                  Contribution to this BC
                                </Label>
                                <Textarea
                                  value={obj.contribution || ""}
                                  onChange={(e) =>
                                    handleUpdateObjective(
                                      obj.id,
                                      "contribution",
                                      e.target.value,
                                    )
                                  }
                                  className="min-h-20 resize-none text-xs bg-white"
                                  placeholder="Describe how this objective contributes to this business case..."
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-slate-400 italic mt-2">
                          No objectives aligned
                        </p>
                      )}
                    </div>
                    <div className="flex gap-3 pt-4 border-t border-slate-200">
                      <Button
                        onClick={saveSection}
                        size="sm"
                        className="h-9 bg-amber-600 hover:bg-amber-700"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button
                        onClick={cancelEditing}
                        variant="outline"
                        size="sm"
                        className="h-9"
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>

      {/* Options & Scenarios */}
      <CommentableSection
        sectionId="options-scenarios"
        sectionName="Options & Scenarios"
        commentCount={getCommentCountForSection(
          "options-scenarios",
        )}
        unresolvedCount={getUnresolvedCountForSection(
          "options-scenarios",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-indigo-100",
                  )}
                >
                  <GitBranch className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Options & Scenarios
                  </h3>
                  <p className="text-xs text-slate-500">
                    Define and compare solution alternatives
                  </p>
                </div>
              </CollapsibleTrigger>
              <div className="flex items-center gap-3">
                {formData.options &&
                  formData.options.length > 0 && (
                    <Badge
                      variant="outline"
                      className="text-xs font-medium"
                    >
                      {formData.options.length}{" "}
                      {formData.options.length === 1
                        ? "option"
                        : "options"}
                    </Badge>
                  )}
                <CollapsibleTrigger>
                  <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </div>
            </div>
            <CollapsibleContent>
              <div className="border-t border-slate-200">
                {/* Options Content */}
                <div className="p-6">
                  {formData.options &&
                  formData.options.length > 0 ? (
                    <>
                      {/* Options Card View */}
                      <OptionsCardView
                        options={formData.options || []}
                        onChange={handleOptionsChange}
                      />

                      {/* Preferred Option Selection */}
                      <div className="mt-8 p-6 bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 rounded-xl border-2 border-purple-200">
                        <div className="flex items-center gap-2 mb-4">
                          <CheckCircle2 className="h-5 w-5 text-purple-600" />
                          <h3 className="font-semibold text-slate-900">
                            Preferred Option
                          </h3>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <Label className="text-sm font-medium text-slate-700 mb-2 block">
                              Select Preferred Option *
                            </Label>
                            <Select
                              value={
                                formData.preferredOptionId || ""
                              }
                              onValueChange={(value) =>
                                handleChange(
                                  "preferredOptionId",
                                  value,
                                )
                              }
                            >
                              <SelectTrigger className="h-11 bg-white border-purple-200 focus:ring-purple-500">
                                <SelectValue placeholder="Choose the recommended option..." />
                              </SelectTrigger>
                              <SelectContent>
                                {formData.options.map(
                                  (option) => (
                                    <SelectItem
                                      key={option.id}
                                      value={option.id}
                                    >
                                      {option.name}
                                    </SelectItem>
                                  ),
                                )}
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label className="text-sm font-medium text-slate-700 mb-2 block">
                              Justification *
                            </Label>
                            <Textarea
                              value={
                                formData.preferredOptionJustification ||
                                ""
                              }
                              onChange={(e) =>
                                handleChange(
                                  "preferredOptionJustification",
                                  e.target.value,
                                )
                              }
                              placeholder="Explain why this is the recommended option, including key factors such as ROI, strategic alignment, risk profile, and implementation feasibility..."
                              className="min-h-32 resize-none bg-white border-purple-200 focus:ring-purple-500"
                            />
                            <p className="text-xs text-slate-500 mt-1.5">
                              Provide a clear rationale for
                              stakeholders and decision-makers
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                        <GitBranch className="h-6 w-6 text-slate-400" />
                      </div>
                      <h4 className="text-slate-900 mb-1">
                        No Options Defined
                      </h4>
                      <p className="text-sm text-slate-500">
                        Create solution options to compare
                        alternatives
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>

      {/* Requirements */}
      <CommentableSection
        sectionId="requirements"
        sectionName="Requirements"
        commentCount={getCommentCountForSection("requirements")}
        unresolvedCount={getUnresolvedCountForSection(
          "requirements",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-teal-100",
                  )}
                >
                  <FileCheck className="h-5 w-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Requirements
                  </h3>
                  <p className="text-xs text-slate-500">
                    MoSCoW prioritized requirements register
                  </p>
                </div>
              </CollapsibleTrigger>
              <div className="flex items-center gap-3">
                <CollapsibleTrigger>
                  <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </div>
            </div>
            <CollapsibleContent>
              <RequirementsSection
                businessCase={formData}
                onUpdateBusinessCase={(updatedCase) => {
                  Object.keys(updatedCase).forEach((key) => {
                    handleChange(
                      key as keyof BusinessCase,
                      updatedCase[key as keyof BusinessCase],
                    );
                  });
                }}
              />
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>

      {/* Risks & Dependencies */}
      <CommentableSection
        sectionId="risks-dependencies"
        sectionName="Risks & Dependencies"
        commentCount={getCommentCountForSection(
          "risks-dependencies",
        )}
        unresolvedCount={getUnresolvedCountForSection(
          "risks-dependencies",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-red-100",
                  )}
                >
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Risks
                  </h3>
                  <p className="text-xs text-slate-500">
                    Risk register, heatmap and mitigation
                    strategies
                  </p>
                </div>
              </CollapsibleTrigger>
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="text-xs font-medium"
                >
                  {(formData.risks || []).length}{" "}
                  {(formData.risks || []).length === 1
                    ? "risk"
                    : "risks"}
                </Badge>
                <CollapsibleTrigger>
                  <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </div>
            </div>
            <CollapsibleContent>
              <div className="border-t border-slate-200">
                <RisksTab
                  risks={formData.risks}
                  deliveryTimelineRisks={
                    formData.deliveryTimelineRisks
                  }
                  strategicOrganisationalRisks={
                    formData.strategicOrganisationalRisks
                  }
                  onRisksChange={onRisksChange}
                  onDeliveryTimelineRisksChange={
                    onDeliveryTimelineRisksChange
                  }
                  onStrategicOrganisationalRisksChange={
                    onStrategicOrganisationalRisksChange
                  }
                />
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>

      {/* Dependencies */}
      <CommentableSection
        sectionId="dependencies"
        sectionName="Dependencies"
        commentCount={getCommentCountForSection("dependencies")}
        unresolvedCount={getUnresolvedCountForSection(
          "dependencies",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-purple-100",
                  )}
                >
                  <GitBranch className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Dependencies
                  </h3>
                  <p className="text-xs text-slate-500">
                    Project and business case dependencies
                  </p>
                </div>
              </CollapsibleTrigger>
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="text-xs font-medium"
                >
                  {dependencies.length}{" "}
                  {dependencies.length === 1
                    ? "dependency"
                    : "dependencies"}
                </Badge>
                <CollapsibleTrigger>
                  <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </div>
            </div>
            <CollapsibleContent>
              <div className="border-t border-slate-200">
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-slate-900">
                        Project Dependencies
                      </h4>
                      <Button
                        size="sm"
                        className="h-8 bg-purple-600 hover:bg-purple-700"
                        onClick={() =>
                          setIsDependencyPanelOpen(true)
                        }
                      >
                        <Plus className="h-4 w-4 mr-1.5" />
                        Add Dependency
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {dependencies.map((dep) => {
                        const impactColors = {
                          Critical:
                            "bg-red-100 text-red-700 border-red-200",
                          High: "bg-orange-100 text-orange-700 border-orange-200",
                          Medium:
                            "bg-amber-100 text-amber-700 border-amber-200",
                          Low: "bg-green-100 text-green-700 border-green-200",
                        };
                        const statusColors = {
                          Completed:
                            "bg-green-50 text-green-700",
                          "In Progress":
                            "bg-blue-50 text-blue-700",
                          Planned: "bg-slate-50 text-slate-700",
                          Blocked: "bg-red-50 text-red-700",
                        };
                        return (
                          <div
                            key={dep.id}
                            className="bg-white border border-slate-200 rounded-lg p-4 hover:border-purple-300 transition-colors"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h5 className="font-medium text-slate-900">
                                    {dep.name}
                                  </h5>
                                  <Badge
                                    className={cn(
                                      "text-xs",
                                      statusColors[
                                        dep.status as keyof typeof statusColors
                                      ],
                                    )}
                                  >
                                    {dep.status}
                                  </Badge>
                                </div>
                                <p className="text-xs text-slate-500 mb-2">
                                  {dep.description}
                                </p>
                                <div className="flex items-center gap-3 text-xs">
                                  <span className="text-slate-500">
                                    <span className="font-medium">
                                      Type:
                                    </span>{" "}
                                    {dep.type}
                                  </span>
                                  <span className="text-slate-300">
                                    •
                                  </span>
                                  <span className="text-slate-500">
                                    <span className="font-medium">
                                      Project:
                                    </span>{" "}
                                    {dep.relatedProject}
                                  </span>
                                </div>
                              </div>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "ml-3 text-xs",
                                  impactColors[
                                    dep.impact as keyof typeof impactColors
                                  ],
                                )}
                              >
                                {dep.impact} Impact
                              </Badge>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>

      {/* Dependency Side Panel */}
      <Sheet
        open={isDependencyPanelOpen}
        onOpenChange={setIsDependencyPanelOpen}
      >
        <SheetContent className="w-[500px] sm:w-[600px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Add Project Dependency</SheetTitle>
            <SheetDescription>
              Define a dependency on another project or business
              case
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-6 px-[15px] py-[0px]">
            <div className="space-y-2">
              <Label htmlFor="dep-name">
                Dependency Name *
              </Label>
              <Input
                id="dep-name"
                placeholder="e.g., Customer Portal Enhancement"
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dep-project">
                Related Project *
              </Label>
              <Select>
                <SelectTrigger
                  id="dep-project"
                  className="bg-white"
                >
                  <SelectValue placeholder="Select a project..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BC-2024-015">
                    BC-2024-015 - Customer Portal Enhancement
                  </SelectItem>
                  <SelectItem value="BC-2024-022">
                    BC-2024-022 - Data Migration Platform
                  </SelectItem>
                  <SelectItem value="BC-2024-008">
                    BC-2024-008 - API Gateway Upgrade
                  </SelectItem>
                  <SelectItem value="BC-2024-031">
                    BC-2024-031 - Cloud Infrastructure
                    Modernization
                  </SelectItem>
                  <SelectItem value="BC-2024-019">
                    BC-2024-019 - CRM System Integration
                  </SelectItem>
                  <SelectItem value="BC-2024-042">
                    BC-2024-042 - Mobile App Development
                  </SelectItem>
                  <SelectItem value="BC-2024-007">
                    BC-2024-007 - Security Framework Upgrade
                  </SelectItem>
                  <SelectItem value="BC-2024-029">
                    BC-2024-029 - Analytics Platform Deployment
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dep-type">
                Dependency Type *
              </Label>
              <Select defaultValue="requires-completion">
                <SelectTrigger
                  id="dep-type"
                  className="bg-white"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="requires-completion">
                    Requires Completion
                  </SelectItem>
                  <SelectItem value="shared-resources">
                    Shared Resources
                  </SelectItem>
                  <SelectItem value="technical-dependency">
                    Technical Dependency
                  </SelectItem>
                  <SelectItem value="data-dependency">
                    Data Dependency
                  </SelectItem>
                  <SelectItem value="business-dependency">
                    Business Dependency
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dep-impact">Impact Level *</Label>
              <Select defaultValue="medium">
                <SelectTrigger
                  id="dep-impact"
                  className="bg-white"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="critical">
                    Critical
                  </SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dep-status">Status *</Label>
              <Select defaultValue="planned">
                <SelectTrigger
                  id="dep-status"
                  className="bg-white"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="completed">
                    Completed
                  </SelectItem>
                  <SelectItem value="in-progress">
                    In Progress
                  </SelectItem>
                  <SelectItem value="planned">
                    Planned
                  </SelectItem>
                  <SelectItem value="blocked">
                    Blocked
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dep-description">
                Description
              </Label>
              <Textarea
                id="dep-description"
                placeholder="Describe the nature of this dependency and its impact on the project..."
                rows={4}
                className="bg-white resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4 border-t">
              <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Dependency
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setIsDependencyPanelOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Capability */}
      <CommentableSection
        sectionId="capability"
        sectionName="Capability"
        commentCount={getCommentCountForSection("capability")}
        unresolvedCount={getUnresolvedCountForSection(
          "capability",
        )}
        onAddComment={handleAddComment}
        onViewComments={() => setIsCommentPanelOpen(true)}
      >
        <Collapsible defaultOpen={false} className="w-full">
          <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center bg-indigo-100",
                  )}
                >
                  <Target className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Capabilities
                  </h3>
                  <p className="text-xs text-slate-500">
                    Business capabilities and competencies (
                    {(formData.capabilities || []).length}{" "}
                    capabilities)
                  </p>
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
                <CapabilitySection
                  capabilities={formData.capabilities || []}
                  onUpdateCapabilities={
                    onUpdateCapabilities || (() => {})
                  }
                />
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </CommentableSection>
    </div>
  );
}