"use client";

import { Plus, Search, Filter, Sparkles, Command as CommandIcon, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface ModernPageHeaderProps {
  title: string;
  description?: string;
  onAddNew?: () => void;
  onToggleFilters?: () => void;
  filterCount?: number;
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  onOpenSmartSearch?: () => void;
  showFilterDropdown?: boolean;
  onSavedFiltersClick?: () => void;
  onCustomiseColumnsClick?: () => void;
}

export function ModernPageHeader({
  title,
  description,
  onAddNew,
  onToggleFilters,
  filterCount = 0,
  searchPlaceholder = 'Search...',
  onSearch,
  onOpenSmartSearch,
  showFilterDropdown = true,
  onSavedFiltersClick,
  onCustomiseColumnsClick,
}: ModernPageHeaderProps) {
  if (title === 'Roadmap' || title === 'Business Case Roadmap') return null;
  
  return (
    <div className="bg-[rgb(111,49,204)] border-b border-slate-200 px-8 py-3">
      <div className="max-w-[1920px] mx-auto">
        <div className="flex items-center justify-between">
          <div>
            {title !== 'Roadmap' && title !== 'Business Case Roadmap' && <h1 className="text-[rgb(249,250,252)] mb-1">{title}</h1>}
            {title !== 'Roadmap' && title !== 'Business Case Roadmap' && description && <p className="text-[rgb(249,251,255)]">{description}</p>}
          </div>
          {onAddNew && (
            <Button
              onClick={onAddNew}
              className="bg-[#742774] hover:bg-[#5a1d5a] gap-2"
            >
              <Plus className="h-4 w-4" />
              New Business Case
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}