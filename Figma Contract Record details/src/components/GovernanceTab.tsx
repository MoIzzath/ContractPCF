import { useState } from 'react';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Shield, FileCheck, CheckCircle2, ChevronDown, Plus, X } from 'lucide-react';
import { BusinessCase } from '../types/business-case';

interface GovernanceTabProps {
  businessCase: BusinessCase;
  onUpdate: (field: keyof BusinessCase, value: any) => void;
}

interface ComplianceNote {
  id: string;
  team: string;
  note: string;
  date: string;
  addedBy: string;
}

export function GovernanceTab({ businessCase, onUpdate }: GovernanceTabProps) {
  // Section states - all default to open
  const [isSummaryOpen, setIsSummaryOpen] = useState(true);
  const [isApprovalsOpen, setIsApprovalsOpen] = useState(true);
  const [isComplianceOpen, setIsComplianceOpen] = useState(true);

  // Compliance checklist state
  const [complianceChecks, setComplianceChecks] = useState({
    cyberPrivacy: false,
    dataClassification: false,
    noRegulatory: false
  });

  // Compliance notes from teams
  const [complianceNotes, setComplianceNotes] = useState<ComplianceNote[]>([
    {
      id: '1',
      team: 'IT Security',
      note: 'Ensure data encryption standards are met for all customer data',
      date: '2024-01-15',
      addedBy: 'Sarah Chen'
    },
    {
      id: '2',
      team: 'Legal & Compliance',
      note: 'Review GDPR requirements for international data storage',
      date: '2024-01-20',
      addedBy: 'Michael Brown'
    }
  ]);

  const [isComplianceNoteDrawerOpen, setIsComplianceNoteDrawerOpen] = useState(false);
  const [complianceNoteForm, setComplianceNoteForm] = useState<ComplianceNote>({
    id: '',
    team: '',
    note: '',
    date: '',
    addedBy: ''
  });

  // Required Approvals - simple pre-populated structure
  const [approvals, setApprovals] = useState([
    {
      id: '1',
      deliverable: 'Concept Review',
      approver: '',
      status: 'Not Started' as 'Not Started' | 'In Progress' | 'Approved',
      date: ''
    },
    {
      id: '2',
      deliverable: 'Business Case Endorsement',
      approver: '',
      status: 'Not Started' as 'Not Started' | 'In Progress' | 'Approved',
      date: ''
    }
  ]);

  const handleApprovalChange = (id: string, field: string, value: any) => {
    setApprovals(approvals.map(a => 
      a.id === id ? { ...a, [field]: value } : a
    ));
  };

  const handleAddComplianceNote = () => {
    if (!complianceNoteForm.team || !complianceNoteForm.note) return;
    const newNote: ComplianceNote = {
      ...complianceNoteForm,
      id: Date.now().toString(),
      date: complianceNoteForm.date || new Date().toISOString().split('T')[0],
      addedBy: complianceNoteForm.addedBy || 'Current User'
    };
    setComplianceNotes([...complianceNotes, newNote]);
    setComplianceNoteForm({ id: '', team: '', note: '', date: '', addedBy: '' });
    setIsComplianceNoteDrawerOpen(false);
  };

  const handleDeleteComplianceNote = (id: string) => {
    setComplianceNotes(complianceNotes.filter(n => n.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Section 1: Governance Summary */}
      <Collapsible open={isSummaryOpen} onOpenChange={setIsSummaryOpen}>
        <Card className="border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#6A2DE6] to-purple-700 flex items-center justify-center shadow-sm">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-slate-900 font-semibold">Governance Summary</h3>
                  <p className="text-sm text-slate-600 mt-0.5">Early governance structure for this business case</p>
                </div>
              </CollapsibleTrigger>
              <CollapsibleTrigger className="p-1.5">
                <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${isSummaryOpen ? '' : '-rotate-90'}`} />
              </CollapsibleTrigger>
            </div>
          </div>

          <CollapsibleContent>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Steering Committee */}
                <div className="space-y-2">
                  <Label htmlFor="steeringCommittee" className="text-slate-700 font-medium">
                    Steering Committee
                  </Label>
                  <Select
                    value={businessCase.governanceSteeringCommittee || ''}
                    onValueChange={(value) => onUpdate('governanceSteeringCommittee', value)}
                  >
                    <SelectTrigger id="steeringCommittee" className="bg-white h-10 border-slate-300 focus:border-purple-500 focus:ring-purple-500">
                      <SelectValue placeholder="Select committee..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Executive Committee">Executive Committee</SelectItem>
                      <SelectItem value="Investment Review Board">Investment Review Board</SelectItem>
                      <SelectItem value="Portfolio Steering Group">Portfolio Steering Group</SelectItem>
                      <SelectItem value="IT Governance Board">IT Governance Board</SelectItem>
                      <SelectItem value="Strategic Investment Committee">Strategic Investment Committee</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Chairperson */}
                <div className="space-y-2">
                  <Label htmlFor="chairperson" className="text-slate-700 font-medium">
                    Chairperson
                  </Label>
                  <Input
                    id="chairperson"
                    value={businessCase.governanceChairperson || ''}
                    onChange={(e) => onUpdate('governanceChairperson', e.target.value)}
                    className="bg-white h-10 border-slate-300 focus:border-purple-500 focus:ring-purple-500"
                    placeholder="Enter chairperson name"
                  />
                </div>

                {/* Sponsor */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="sponsor" className="text-slate-700 font-medium">
                      Sponsor
                    </Label>
                    <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700 border-purple-200">
                      Inherited
                    </Badge>
                  </div>
                  <Input
                    id="sponsor"
                    value={businessCase.governanceExecutiveSponsor || businessCase.projectSponsor || ''}
                    className="bg-slate-50 h-10 border-slate-200 text-slate-600"
                    readOnly
                  />
                </div>

                {/* Business Case Owner / Author */}
                <div className="space-y-2">
                  <Label htmlFor="bcOwner" className="text-slate-700 font-medium">
                    Business Case Owner / Author
                  </Label>
                  <Input
                    id="bcOwner"
                    value={businessCase.governanceBusinessOwner || 'John Smith (Current User)'}
                    className="bg-white h-10 border-slate-300 focus:border-purple-500 focus:ring-purple-500"
                    onChange={(e) => onUpdate('governanceBusinessOwner', e.target.value)}
                    placeholder="Enter owner name"
                  />
                </div>
              </div>

              {/* Governance Notes - Full Width */}
              <div className="space-y-2 mt-6">
                <Label htmlFor="govNotes" className="text-slate-700 font-medium">
                  Governance Notes
                </Label>
                <Textarea
                  id="govNotes"
                  value={businessCase.governanceNotes || ''}
                  onChange={(e) => onUpdate('governanceNotes', e.target.value)}
                  className="bg-white min-h-24 resize-none border-slate-300 focus:border-purple-500 focus:ring-purple-500"
                  placeholder="Add any relevant governance notes or context..."
                />
              </div>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Section 2: Required Approvals */}
      <Collapsible open={isApprovalsOpen} onOpenChange={setIsApprovalsOpen}>
        <Card className="border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-slate-900 font-semibold">Required Approvals</h3>
                  <p className="text-sm text-slate-600 mt-0.5">Approvals needed to progress this business case</p>
                </div>
              </CollapsibleTrigger>
              <CollapsibleTrigger className="p-1.5">
                <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${isApprovalsOpen ? '' : '-rotate-90'}`} />
              </CollapsibleTrigger>
            </div>
          </div>

          <CollapsibleContent>
            <div className="p-6">
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Deliverable / Gate</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Approver</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {approvals.map((approval) => (
                      <tr key={approval.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-4 py-4">
                          <span className="text-sm font-medium text-slate-900">{approval.deliverable}</span>
                        </td>
                        <td className="px-4 py-4">
                          <Input
                            value={approval.approver}
                            onChange={(e) => handleApprovalChange(approval.id, 'approver', e.target.value)}
                            className="bg-white h-9 border-slate-300 text-sm"
                            placeholder="Enter approver name"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <Select
                            value={approval.status}
                            onValueChange={(value) => handleApprovalChange(approval.id, 'status', value)}
                          >
                            <SelectTrigger className={`h-9 w-36 border ${getStatusColor(approval.status)}`}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Not Started">Not Started</SelectItem>
                              <SelectItem value="In Progress">In Progress</SelectItem>
                              <SelectItem value="Approved">Approved</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="px-4 py-4">
                          <Input
                            type="date"
                            value={approval.date}
                            onChange={(e) => handleApprovalChange(approval.id, 'date', e.target.value)}
                            className="bg-white h-9 border-slate-300 text-sm w-40"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <button className="mt-4 text-sm text-slate-500 hover:text-slate-700 transition-colors">
                + Add custom gate
              </button>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Section 3: Compliance Readiness */}
      <Collapsible open={isComplianceOpen} onOpenChange={setIsComplianceOpen}>
        <Card className="border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <CollapsibleTrigger className="flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm">
                  <FileCheck className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-slate-900 font-semibold">Compliance Readiness</h3>
                  <p className="text-sm text-slate-600 mt-0.5">Early compliance considerations</p>
                </div>
              </CollapsibleTrigger>
              <CollapsibleTrigger className="p-1.5">
                <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${isComplianceOpen ? '' : '-rotate-90'}`} />
              </CollapsibleTrigger>
            </div>
          </div>

          <CollapsibleContent>
            <div className="p-6">
              {/* Compliance Checklist */}
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <input
                    type="checkbox"
                    id="cyberPrivacy"
                    checked={complianceChecks.cyberPrivacy}
                    onChange={(e) => setComplianceChecks({ ...complianceChecks, cyberPrivacy: e.target.checked })}
                    className="mt-0.5 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <label htmlFor="cyberPrivacy" className="text-sm text-slate-700 cursor-pointer flex-1">
                    Cyber/privacy considerations reviewed
                  </label>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <input
                    type="checkbox"
                    id="dataClassification"
                    checked={complianceChecks.dataClassification}
                    onChange={(e) => setComplianceChecks({ ...complianceChecks, dataClassification: e.target.checked })}
                    className="mt-0.5 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <label htmlFor="dataClassification" className="text-sm text-slate-700 cursor-pointer flex-1">
                    Data classification understood
                  </label>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <input
                    type="checkbox"
                    id="noRegulatory"
                    checked={complianceChecks.noRegulatory}
                    onChange={(e) => setComplianceChecks({ ...complianceChecks, noRegulatory: e.target.checked })}
                    className="mt-0.5 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <label htmlFor="noRegulatory" className="text-sm text-slate-700 cursor-pointer flex-1">
                    No known regulatory or high-risk issues
                  </label>
                </div>
              </div>

              {/* Compliance Notes */}
              <div className="space-y-2">
                <Label htmlFor="complianceNotes" className="text-slate-700 font-medium">
                  Compliance Notes
                </Label>
                <Textarea
                  id="complianceNotes"
                  value={businessCase.governanceComplianceNotes || ''}
                  onChange={(e) => onUpdate('governanceComplianceNotes', e.target.value)}
                  className="bg-white min-h-24 resize-none border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                  placeholder="Add any compliance considerations, notes, or early-stage observations..."
                />
              </div>

              {/* Compliance Notes from Teams */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-slate-900 font-semibold">Compliance Notes from Teams</h4>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsComplianceNoteDrawerOpen(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Note
                  </Button>
                </div>
                <div className="mt-2">
                  {complianceNotes.map(note => (
                    <div key={note.id} className="bg-slate-50 p-4 rounded-lg mb-2 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{note.team}</p>
                        <p className="text-sm text-slate-600">{note.note}</p>
                        <p className="text-xs text-slate-500 mt-1">Added by {note.addedBy} on {note.date}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteComplianceNote(note.id)}
                      >
                        <X className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Compliance Note Drawer */}
      <Sheet open={isComplianceNoteDrawerOpen} onOpenChange={setIsComplianceNoteDrawerOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add Compliance Note</SheetTitle>
            <SheetDescription>
              Add a compliance note from a team to track early-stage observations and considerations.
            </SheetDescription>
          </SheetHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="team" className="text-slate-700 font-medium">
                Team
              </Label>
              <Input
                id="team"
                value={complianceNoteForm.team}
                onChange={(e) => setComplianceNoteForm({ ...complianceNoteForm, team: e.target.value })}
                className="bg-white h-10 border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                placeholder="Enter team name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date" className="text-slate-700 font-medium">
                Date
              </Label>
              <Input
                type="date"
                id="date"
                value={complianceNoteForm.date}
                onChange={(e) => setComplianceNoteForm({ ...complianceNoteForm, date: e.target.value })}
                className="bg-white h-10 border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="note" className="text-slate-700 font-medium">
                Note
              </Label>
              <Textarea
                id="note"
                value={complianceNoteForm.note}
                onChange={(e) => setComplianceNoteForm({ ...complianceNoteForm, note: e.target.value })}
                className="bg-white min-h-24 resize-none border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                placeholder="Enter compliance note..."
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="addedBy" className="text-slate-700 font-medium">
                Added By
              </Label>
              <Input
                id="addedBy"
                value={complianceNoteForm.addedBy}
                onChange={(e) => setComplianceNoteForm({ ...complianceNoteForm, addedBy: e.target.value })}
                className="bg-white h-10 border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                placeholder="Enter your name"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsComplianceNoteDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="ml-2"
              onClick={handleAddComplianceNote}
            >
              Add Note
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}