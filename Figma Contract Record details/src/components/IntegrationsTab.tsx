import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { CheckCircle2, XCircle, AlertCircle, ChevronDown, Link2, RefreshCw, Settings, CheckCircle, Clock, FileText } from 'lucide-react';
import { BusinessCase } from '../types/business-case';
import { useState } from 'react';

interface IntegrationsTabProps {
  businessCase: BusinessCase;
  onUpdate: (field: keyof BusinessCase, value: any) => void;
}

export function IntegrationsTab({ businessCase, onUpdate }: IntegrationsTabProps) {
  const [asanaOpen, setAsanaOpen] = useState(true);
  const [jiraOpen, setJiraOpen] = useState(false);
  const [sharepointOpen, setSharepointOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* Page Intro */}
      <p className="text-[#6A6A6A] text-sm leading-relaxed px-[15px] py-[10px]">
        Connect and sync this business case with external project management and collaboration tools to streamline workflows and maintain data consistency across platforms.
      </p>

      {/* Asana Integration */}
      <Collapsible open={asanaOpen} onOpenChange={setAsanaOpen}>
        <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <CollapsibleTrigger className="w-full">
            <div className="px-6 py-5 border-b border-[#E9E9E9] hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#F06A6A] to-[#E44D4D] flex items-center justify-center shadow-sm">
                    <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="7" cy="7" r="3" />
                      <circle cx="17" cy="7" r="3" />
                      <circle cx="12" cy="17" r="3" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <h3 className="text-slate-900 text-lg">Asana Integration</h3>
                    <p className="text-xs text-slate-500">Connect to Asana projects and tasks</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Connected
                  </Badge>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${asanaOpen ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="p-6 space-y-6">
              {/* Connection Status */}
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-green-900">Connected to Asana</p>
                    <p className="text-xs text-green-700">Last synced: 2 hours ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Sync Now
                </Button>
              </div>

              {/* Linked Project */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">Linked Asana Project</Label>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Search Asana projects..."
                    defaultValue="Customer Portal Design Project"
                    className="flex-1"
                  />
                  <Button variant="outline" size="sm">
                    <Link2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Sync Settings */}
              <div className="space-y-4">
                <Label className="text-sm font-medium text-slate-700">Sync Settings</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Sync Tasks</p>
                      <p className="text-xs text-slate-500">Automatically sync task updates</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Sync Milestones</p>
                      <p className="text-xs text-slate-500">Keep milestones in sync</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Sync Team Members</p>
                      <p className="text-xs text-slate-500">Update team assignments automatically</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>

              {/* Sync Frequency */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">Sync Frequency</Label>
                <Select defaultValue="hourly">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="realtime">Real-time</SelectItem>
                    <SelectItem value="15min">Every 15 minutes</SelectItem>
                    <SelectItem value="hourly">Every hour</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="manual">Manual only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t border-slate-200">
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Advanced Settings
                </Button>
                <Button variant="outline" size="sm" className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50">
                  <XCircle className="h-4 w-4" />
                  Disconnect
                </Button>
              </div>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Jira Integration */}
      <Collapsible open={jiraOpen} onOpenChange={setJiraOpen}>
        <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <CollapsibleTrigger className="w-full">
            <div className="px-6 py-5 border-b border-[#E9E9E9] hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#0052CC] to-[#0747A6] flex items-center justify-center shadow-sm">
                    <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <h3 className="text-slate-900 text-lg">Jira Integration</h3>
                    <p className="text-xs text-slate-500">Connect to Jira issues and sprints</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                    <Clock className="h-3 w-3 mr-1" />
                    Pending Setup
                  </Badge>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${jiraOpen ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="p-6 space-y-6">
              {/* Connection Status */}
              <div className="flex items-center justify-between p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                  <div>
                    <p className="text-sm font-medium text-amber-900">Not Connected</p>
                    <p className="text-xs text-amber-700">Configure connection to start syncing with Jira</p>
                  </div>
                </div>
                <Button size="sm" className="gap-2 bg-[#0052CC] hover:bg-[#0747A6]">
                  <Link2 className="h-4 w-4" />
                  Connect Jira
                </Button>
              </div>

              {/* Jira Configuration */}
              <div className="space-y-4">
                <div className="space-y-3">
                  <Label className="text-sm font-medium text-slate-700">Jira Site URL</Label>
                  <Input placeholder="https://yourcompany.atlassian.net" />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium text-slate-700">API Token</Label>
                  <Input type="password" placeholder="Enter your Jira API token" />
                  <p className="text-xs text-slate-500">
                    Generate an API token from your{' '}
                    <a href="#" className="text-blue-600 hover:underline">Jira Account Settings</a>
                  </p>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium text-slate-700">Project Key</Label>
                  <Input placeholder="e.g., PROJ-123" />
                </div>
              </div>

              {/* Sync Options */}
              <div className="space-y-4">
                <Label className="text-sm font-medium text-slate-700">What to Sync</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Issues & Epics</p>
                      <p className="text-xs text-slate-500">Sync Jira issues and epics</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Sprint Information</p>
                      <p className="text-xs text-slate-500">Keep sprint data up to date</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Comments & Activity</p>
                      <p className="text-xs text-slate-500">Sync comments and activity logs</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t border-slate-200">
                <Button className="gap-2 bg-[#0052CC] hover:bg-[#0747A6]">
                  <CheckCircle className="h-4 w-4" />
                  Save & Connect
                </Button>
                <Button variant="outline" size="sm">
                  Test Connection
                </Button>
              </div>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* SharePoint Integration */}
      <Collapsible open={sharepointOpen} onOpenChange={setSharepointOpen}>
        <Card className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <CollapsibleTrigger className="w-full">
            <div className="px-6 py-5 border-b border-[#E9E9E9] hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#0078D4] to-[#106EBE] flex items-center justify-center shadow-sm">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-slate-900 text-lg">SharePoint Integration</h3>
                    <p className="text-xs text-slate-500">Sync documents and files with SharePoint</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Connected
                  </Badge>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${sharepointOpen ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="p-6 space-y-6">
              {/* Connection Status */}
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-green-900">Connected to SharePoint</p>
                    <p className="text-xs text-green-700">Last synced: 30 minutes ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Sync Now
                </Button>
              </div>

              {/* Document Library */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">SharePoint Document Library</Label>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Select document library..."
                    defaultValue="Project Documents - Customer Portal"
                    className="flex-1"
                  />
                  <Button variant="outline" size="sm">
                    Browse
                  </Button>
                </div>
              </div>

              {/* Site Information */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">SharePoint Site</Label>
                <Input 
                  defaultValue="https://company.sharepoint.com/sites/projects"
                  disabled
                  className="bg-slate-50"
                />
              </div>

              {/* Sync Settings */}
              <div className="space-y-4">
                <Label className="text-sm font-medium text-slate-700">Document Sync Settings</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Auto-upload Documents</p>
                      <p className="text-xs text-slate-500">Upload new documents to SharePoint automatically</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Sync Metadata</p>
                      <p className="text-xs text-slate-500">Keep document properties in sync</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Version Control</p>
                      <p className="text-xs text-slate-500">Track document versions in SharePoint</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              {/* Folder Mapping */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">Folder Mapping</Label>
                <Select defaultValue="root">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="root">Root folder</SelectItem>
                    <SelectItem value="business-cases">Business Cases</SelectItem>
                    <SelectItem value="project-docs">Project Documentation</SelectItem>
                    <SelectItem value="custom">Custom mapping...</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Recent Activity */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">Recent Activity</Label>
                <div className="space-y-2">
                  <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                    <FileText className="h-4 w-4 text-slate-400 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-900 truncate">Business_Case_v2.docx</p>
                      <p className="text-xs text-slate-500">Uploaded 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                    <FileText className="h-4 w-4 text-slate-400 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-900 truncate">Financial_Analysis.xlsx</p>
                      <p className="text-xs text-slate-500">Updated 5 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t border-slate-200">
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Advanced Settings
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <FileText className="h-4 w-4" />
                  View in SharePoint
                </Button>
                <Button variant="outline" size="sm" className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50">
                  <XCircle className="h-4 w-4" />
                  Disconnect
                </Button>
              </div>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  );
}
