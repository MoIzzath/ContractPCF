import { BusinessCase } from '../types/business-case';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import { 
  MoreHorizontal, 
  Eye, 
  Maximize2, 
  Send, 
  FileText, 
  Copy,
  Lock,
  Unlock,
  Edit
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface RowActionsMenuProps {
  businessCase: BusinessCase;
  onPeek: (businessCase: BusinessCase) => void;
  onOpen: (businessCase: BusinessCase) => void;
  onQuickView?: (businessCase: BusinessCase) => void;
  onDuplicate?: (businessCase: BusinessCase) => void;
  isReadOnly?: boolean;
}

export function RowActionsMenu({
  businessCase,
  onPeek,
  onOpen,
  onQuickView,
  onDuplicate,
  isReadOnly = false,
}: RowActionsMenuProps) {
  const handleSubmitForReview = () => {
    toast.success(`${businessCase.id} submitted for review`, {
      description: 'Reviewers have been notified',
    });
  };

  const handleExportOnePager = () => {
    toast.success(`Exporting one-pager for ${businessCase.id}`, {
      description: 'PDF will download shortly',
    });
    
    // In a real implementation, this would generate and download a PDF
    setTimeout(() => {
      toast.success('One-pager exported successfully');
    }, 1500);
  };

  const handleDuplicate = () => {
    if (onDuplicate) {
      onDuplicate(businessCase);
      toast.success('Business case duplicated', {
        description: `Created a copy of ${businessCase.id}`,
      });
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {onQuickView && (
          <DropdownMenuItem onClick={(e) => {
            e.stopPropagation();
            onQuickView(businessCase);
          }}>
            <Eye className="h-4 w-4 mr-2" />
            Quick View
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={(e) => {
          e.stopPropagation();
          onOpen(businessCase);
        }}>
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem onClick={(e) => {
          e.stopPropagation();
          onPeek(businessCase);
        }}>
          <Maximize2 className="h-4 w-4 mr-2" />
          Peek Drawer
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {!isReadOnly && (
          <>
            <DropdownMenuItem onClick={(e) => {
              e.stopPropagation();
              handleSubmitForReview();
            }}>
              <Send className="h-4 w-4 mr-2" />
              Submit for Review
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={(e) => {
          e.stopPropagation();
          handleExportOnePager();
        }}>
          <FileText className="h-4 w-4 mr-2" />
          Export One-Pager
        </DropdownMenuItem>
        {!isReadOnly && onDuplicate && (
          <DropdownMenuItem onClick={(e) => {
            e.stopPropagation();
            handleDuplicate();
          }}>
            <Copy className="h-4 w-4 mr-2" />
            Duplicate
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled className="text-xs text-slate-500">
          {isReadOnly ? (
            <>
              <Lock className="h-3 w-3 mr-2" />
              Read-only
            </>
          ) : (
            <>
              <Unlock className="h-3 w-3 mr-2" />
              Edit access
            </>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
