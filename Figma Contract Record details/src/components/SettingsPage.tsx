import { useState } from 'react';
import { User, Bell, Shield, Palette, Database, Zap, Mail, Globe, Lock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    updates: false,
    reports: true,
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-slate-900 mb-2">Settings</h1>
          <p className="text-slate-600">Manage your account settings and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-white border border-slate-200 p-1">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2">
              <Palette className="h-4 w-4" />
              Appearance
            </TabsTrigger>
            <TabsTrigger value="integrations" className="gap-2">
              <Zap className="h-4 w-4" />
              Integrations
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="mb-4 text-slate-900">Personal Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="John" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Smith" className="mt-1.5" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="john.smith@company.com" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" defaultValue="Portfolio Manager" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Select defaultValue="pmo">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pmo">PMO</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="operations">Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-slate-200">
                <Button variant="outline">Cancel</Button>
                <Button className="bg-[#742774] hover:bg-[#5a1d5a]">Save Changes</Button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="mb-4 text-slate-900">Avatar</h3>
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-[#742774] to-purple-600 flex items-center justify-center text-white text-2xl">
                  JS
                </div>
                <div>
                  <Button variant="outline" size="sm">Change Photo</Button>
                  <p className="text-xs text-slate-500 mt-2">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Bell className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-slate-900">Notification Preferences</h3>
                  <p className="text-sm text-slate-600">Choose how you want to be notified</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-slate-400 mt-0.5" />
                    <div>
                      <Label htmlFor="email-notif">Email Notifications</Label>
                      <p className="text-sm text-slate-500">Receive email updates about your cases</p>
                    </div>
                  </div>
                  <Switch
                    id="email-notif"
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                  />
                </div>

                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-slate-400 mt-0.5" />
                    <div>
                      <Label htmlFor="push-notif">Push Notifications</Label>
                      <p className="text-sm text-slate-500">Receive push notifications in your browser</p>
                    </div>
                  </div>
                  <Switch
                    id="push-notif"
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                  />
                </div>

                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-slate-400 mt-0.5" />
                    <div>
                      <Label htmlFor="updates-notif">Product Updates</Label>
                      <p className="text-sm text-slate-500">Get notified about new features and updates</p>
                    </div>
                  </div>
                  <Switch
                    id="updates-notif"
                    checked={notifications.updates}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, updates: checked })}
                  />
                </div>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-start gap-3">
                    <Database className="h-5 w-5 text-slate-400 mt-0.5" />
                    <div>
                      <Label htmlFor="reports-notif">Weekly Reports</Label>
                      <p className="text-sm text-slate-500">Receive weekly portfolio summary reports</p>
                    </div>
                  </div>
                  <Switch
                    id="reports-notif"
                    checked={notifications.reports}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, reports: checked })}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-red-50 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <h3 className="text-slate-900">Security Settings</h3>
                  <p className="text-sm text-slate-600">Manage your security preferences</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="mb-3">Change Password</h4>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" className="mt-1.5" />
                    </div>
                    <Button className="bg-[#742774] hover:bg-[#5a1d5a]">Update Password</Button>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-3">
                      <Lock className="h-5 w-5 text-slate-400 mt-0.5" />
                      <div>
                        <Label>Two-Factor Authentication</Label>
                        <p className="text-sm text-slate-500">Add an extra layer of security to your account</p>
                      </div>
                    </div>
                    <Button variant="outline">Enable</Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="mb-4">Active Sessions</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                  <div>
                    <div className="text-sm text-slate-900">Current Session</div>
                    <div className="text-xs text-slate-500">Chrome on MacOS • Sydney, Australia</div>
                  </div>
                  <span className="text-xs text-green-600 px-2 py-1 rounded-full bg-green-50">Active Now</span>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance" className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Palette className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-slate-900">Appearance Settings</h3>
                  <p className="text-sm text-slate-600">Customize how AlignX looks</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="theme">Theme</Label>
                  <Select defaultValue="light">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="auto">Auto (System)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="density">Display Density</Label>
                  <Select defaultValue="comfortable">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="compact">Compact</SelectItem>
                      <SelectItem value="comfortable">Comfortable</SelectItem>
                      <SelectItem value="spacious">Spacious</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Accent Color</Label>
                  <div className="flex gap-3 mt-2">
                    {['#742774', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'].map((color) => (
                      <button
                        key={color}
                        className="h-10 w-10 rounded-lg border-2 border-transparent hover:border-slate-300 transition-colors"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Integrations Tab */}
          <TabsContent value="integrations" className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-green-50 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-slate-900">Integrations</h3>
                  <p className="text-sm text-slate-600">Connect AlignX with your tools</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { name: 'Microsoft Teams', description: 'Sync notifications and updates', connected: true },
                  { name: 'Slack', description: 'Get updates in your workspace', connected: false },
                  { name: 'Jira', description: 'Link business cases to Jira tickets', connected: true },
                  { name: 'Power BI', description: 'Export data to Power BI dashboards', connected: false },
                ].map((integration) => (
                  <div
                    key={integration.name}
                    className="flex items-center justify-between p-4 rounded-lg border border-slate-200"
                  >
                    <div>
                      <div className="text-sm text-slate-900">{integration.name}</div>
                      <div className="text-xs text-slate-500">{integration.description}</div>
                    </div>
                    {integration.connected ? (
                      <Button variant="outline" size="sm">Disconnect</Button>
                    ) : (
                      <Button size="sm" className="bg-[#742774] hover:bg-[#5a1d5a]">Connect</Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
