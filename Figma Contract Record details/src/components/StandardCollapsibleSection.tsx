import { ReactNode } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ChevronDown, LucideIcon } from 'lucide-react';
import { cn } from './ui/utils';
import { Badge } from './ui/badge';

interface StandardCollapsibleSectionProps {
  /** Unique identifier for this section */
  id?: string;
  /** Main title of the section */
  title: string;
  /** Subtitle/description text */
  subtitle: string;
  /** Icon component from lucide-react */
  icon: LucideIcon;
  /** Icon background color (e.g., 'blue', 'purple', 'amber') */
  iconColor?: 'blue' | 'purple' | 'amber' | 'green' | 'emerald' | 'indigo' | 'pink' | 'red' | 'orange' | 'cyan' | 'teal';
  /** Whether the section is open by default */
  defaultOpen?: boolean;
  /** Content to render inside the collapsible */
  children: ReactNode;
  /** Optional badge text (e.g., "4 options") */
  badgeText?: string;
  /** Optional additional badges to show on the right */
  rightContent?: ReactNode;
  /** Optional className for the wrapper */
  className?: string;
}

/**
 * StandardCollapsibleSection
 * 
 * A consistent collapsible section component used across all tabs in AlignX™ Business Case Management.
 * Ensures uniform sizing, spacing, and styling of accordion items throughout the application.
 * 
 * STANDARD SPECIFICATIONS (DO NOT MODIFY):
 * - Icon container: w-10 h-10 (40px × 40px)
 * - Icon size: h-5 w-5 (20px × 20px)
 * - Title text: font-semibold text-slate-900
 * - Subtitle text: text-xs text-slate-500
 * - Padding: px-6 py-4 (24px horizontal, 16px vertical)
 * - Chevron size: h-5 w-5 (20px × 20px)
 * - Border: border border-slate-200
 * - Hover state: hover:bg-slate-50/50
 * 
 * @example
 * ```tsx
 * <StandardCollapsibleSection
 *   title="Investment"
 *   subtitle="Upfront one-off expenditure"
 *   icon={DollarSign}
 *   iconColor="blue"
 *   defaultOpen={true}
 *   badgeText="4 options"
 * >
 *   <div className="p-6">
 *     Your content here
 *   </div>
 * </StandardCollapsibleSection>
 * ```
 */
export function StandardCollapsibleSection({
  id,
  title,
  subtitle,
  icon: Icon,
  iconColor = 'blue',
  defaultOpen = false,
  children,
  badgeText,
  rightContent,
  className
}: StandardCollapsibleSectionProps) {
  return (
    <Collapsible defaultOpen={defaultOpen} className={cn("w-full", className)}>
      <div className="w-full group bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
          <CollapsibleTrigger className="flex items-center gap-3 flex-1 text-left">
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center",
              iconColor === 'blue' && "bg-blue-100",
              iconColor === 'purple' && "bg-purple-100",
              iconColor === 'amber' && "bg-amber-100",
              iconColor === 'green' && "bg-green-100",
              iconColor === 'emerald' && "bg-emerald-100",
              iconColor === 'indigo' && "bg-indigo-100",
              iconColor === 'pink' && "bg-pink-100",
              iconColor === 'red' && "bg-red-100",
              iconColor === 'orange' && "bg-orange-100",
              iconColor === 'cyan' && "bg-cyan-100",
              iconColor === 'teal' && "bg-teal-100"
            )}>
              <Icon className={cn(
                "h-5 w-5",
                iconColor === 'blue' && "text-blue-600",
                iconColor === 'purple' && "text-purple-600",
                iconColor === 'amber' && "text-amber-600",
                iconColor === 'green' && "text-green-600",
                iconColor === 'emerald' && "text-emerald-600",
                iconColor === 'indigo' && "text-indigo-600",
                iconColor === 'pink' && "text-pink-600",
                iconColor === 'red' && "text-red-600",
                iconColor === 'orange' && "text-orange-600",
                iconColor === 'cyan' && "text-cyan-600",
                iconColor === 'teal' && "text-teal-600"
              )} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="text-xs text-slate-500">{subtitle}</p>
            </div>
          </CollapsibleTrigger>
          <div className="flex items-center gap-3">
            {badgeText && (
              <Badge variant="outline" className="text-xs font-medium">
                {badgeText}
              </Badge>
            )}
            {rightContent}
            <CollapsibleTrigger>
              <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
          </div>
        </div>
        <CollapsibleContent>
          <div className="border-t border-slate-200">
            {children}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}