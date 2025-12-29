import { useState, useRef, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { X, Plus } from 'lucide-react';
import { cn } from './ui/utils';

interface InlineTagsEditorProps {
  tags: string[];
  onUpdate: (tags: string[]) => void;
  maxDisplay?: number;
  readOnly?: boolean;
}

export function InlineTagsEditor({ tags, onUpdate, maxDisplay = 3, readOnly = false }: InlineTagsEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTag, setNewTag] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleAddTag = () => {
    const trimmed = newTag.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onUpdate([...tags, trimmed]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdate(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setNewTag('');
    }
  };

  if (readOnly) {
    return (
      <div className="flex gap-1 flex-wrap">
        {tags.slice(0, maxDisplay).map(tag => (
          <Badge key={tag} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
        {tags.length > maxDisplay && (
          <Badge variant="secondary" className="text-xs">
            +{tags.length - maxDisplay}
          </Badge>
        )}
      </div>
    );
  }

  return (
    <div 
      className="flex gap-1 flex-wrap items-center min-h-[24px]" 
      onClick={(e) => {
        e.stopPropagation();
        if (!isEditing) setIsEditing(true);
      }}
    >
      {tags.map(tag => (
        <Badge 
          key={tag} 
          variant="secondary" 
          className="text-xs group hover:bg-slate-200 transition-colors cursor-pointer"
        >
          {tag}
          <button
            onClick={(e) => handleRemoveTag(tag, e)}
            className="ml-1 hover:text-red-600 transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
      
      {isEditing ? (
        <div className="inline-flex items-center" onClick={(e) => e.stopPropagation()}>
          <Input
            ref={inputRef}
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              if (newTag.trim()) {
                handleAddTag();
              }
              setIsEditing(false);
            }}
            placeholder="Add tag..."
            className="h-6 text-xs w-24 inline-block"
          />
        </div>
      ) : (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsEditing(true);
          }}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 transition-colors px-2 py-0.5 rounded hover:bg-slate-100"
        >
          <Plus className="h-3 w-3" />
          Tag
        </button>
      )}
    </div>
  );
}
