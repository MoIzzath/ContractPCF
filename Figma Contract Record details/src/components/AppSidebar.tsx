import { LayoutGrid, BarChart3, Settings, History, Sparkles, ChevronLeft, ChevronRight, Kanban, Map, Square } from 'lucide-react';

interface AppSidebarProps {
  currentPage: 'dashboard' | 'analytics' | 'settings' | 'business-case-detail';
  onPageChange: (page: 'dashboard' | 'analytics' | 'settings' | 'business-case-detail') => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onOpenHistory: () => void;
}

export function AppSidebar({ 
  currentPage, 
  onPageChange, 
  isCollapsed, 
  onToggleCollapse,
  onOpenHistory 
}: AppSidebarProps) {
  const navItems = [
    { id: 'dashboard' as const, label: 'Business Cases', icon: LayoutGrid },
    { id: 'analytics' as const, label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-40 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo / Brand */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#742774] to-purple-600 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="text-sm text-slate-900">AlignX™</div>
              <div className="text-xs text-slate-500">Business Case</div>
            </div>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="h-8 w-8 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#742774] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-3 border-t border-slate-200">
        <button
          onClick={() => onPageChange('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
            currentPage === 'settings'
              ? 'bg-slate-900 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
          title={isCollapsed ? 'Settings' : undefined}
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          {!isCollapsed && <span>Settings</span>}
        </button>

        {!isCollapsed && (
          <div className="mt-3 p-3 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-[#742774]" />
              <span className="text-xs text-slate-900">AI Insights</span>
            </div>
            <p className="text-xs text-slate-600">
              Get AI-powered recommendations
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}