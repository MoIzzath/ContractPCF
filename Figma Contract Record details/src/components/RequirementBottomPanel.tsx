import { Requirement, STATUSES, REQUIREMENT_TYPES, COMPLEXITY_LEVELS } from '../types/requirements';
import { X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { useState } from 'react';
import { RiskBadge } from './RiskBadge';
import { motion, AnimatePresence } from 'motion/react';

interface RequirementBottomPanelProps {
  requirement: Requirement;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (requirement: Requirement) => void;
}

export function RequirementBottomPanel({
  requirement,
  isOpen,
  onClose,
  onUpdate
}: RequirementBottomPanelProps) {
  const [editedReq, setEditedReq] = useState<Requirement>(requirement);
  const [newTag, setNewTag] = useState('');
  const [newLinkedReq, setNewLinkedReq] = useState('');

  const handleSave = () => {
    onUpdate(editedReq);
  };

  const addTag = () => {
    if (newTag.trim() && !(editedReq.tags || []).includes(newTag.trim())) {
      const updated = {
        ...editedReq,
        tags: [...(editedReq.tags || []), newTag.trim()]
      };
      setEditedReq(updated);
      onUpdate(updated);
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    const updated = {
      ...editedReq,
      tags: (editedReq.tags || []).filter(t => t !== tag)
    };
    setEditedReq(updated);
    onUpdate(updated);
  };

  const addLinkedReq = () => {
    if (newLinkedReq.trim() && !(editedReq.linkedReq || []).includes(newLinkedReq.trim())) {
      const updated = {
        ...editedReq,
        linkedReq: [...(editedReq.linkedReq || []), newLinkedReq.trim()]
      };
      setEditedReq(updated);
      onUpdate(updated);
      setNewLinkedReq('');
    }
  };

  const removeLinkedReq = (linked: string) => {
    const updated = {
      ...editedReq,
      linkedReq: (editedReq.linkedReq || []).filter(l => l !== linked)
    };
    setEditedReq(updated);
    onUpdate(updated);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-2xl z-50"
          style={{ height: '60vh' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-3 border-b bg-slate-50">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-slate-600">{editedReq.id}</span>
              <Separator orientation="vertical" className="h-6" />
              <Badge variant="outline" className="text-xs">
                {editedReq.type}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {editedReq.release}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={onClose}>
                <ChevronDown className="h-4 w-4 mr-1" />
                Minimize
              </Button>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(60vh-60px)] overflow-y-auto">
            <div className="grid grid-cols-3 gap-6 p-6">
              {/* Main Content - 2 columns */}
              <div className="col-span-2 space-y-6">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Textarea
                    value={editedReq.title}
                    onChange={(e) => {
                      const updated = { ...editedReq, title: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    rows={2}
                    className="resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={editedReq.description || ''}
                    onChange={(e) => {
                      const updated = { ...editedReq, description: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    rows={3}
                    placeholder="Add a detailed description..."
                    className="resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Rationale</Label>
                  <Textarea
                    value={editedReq.rationale}
                    onChange={(e) => {
                      const updated = { ...editedReq, rationale: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    rows={2}
                    placeholder="Why is this requirement needed?"
                    className="resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Acceptance Criteria</Label>
                  <Textarea
                    value={editedReq.acceptanceCriteria}
                    onChange={(e) => {
                      const updated = { ...editedReq, acceptanceCriteria: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    rows={4}
                    placeholder="Given/When/Then format..."
                    className="resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Module / Component</Label>
                  <Input
                    value={editedReq.module}
                    onChange={(e) => {
                      const updated = { ...editedReq, module: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Linked Requirements</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add requirement ID..."
                      value={newLinkedReq}
                      onChange={(e) => setNewLinkedReq(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addLinkedReq()}
                    />
                    <Button type="button" onClick={addLinkedReq} size="sm">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(editedReq.linkedReq || []).map((linked) => (
                      <Badge key={linked} variant="outline" className="gap-1 pr-1">
                        {linked}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0 hover:bg-transparent"
                          onClick={() => removeLinkedReq(linked)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Tags</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add tag..."
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    />
                    <Button type="button" onClick={addTag} size="sm">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(editedReq.tags || []).map((tag) => (
                      <Badge key={tag} variant="secondary" className="gap-1 pr-1">
                        {tag}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0 hover:bg-transparent"
                          onClick={() => removeTag(tag)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar - 1 column */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select
                    value={editedReq.status}
                    onValueChange={(value: any) => {
                      const updated = { ...editedReq, status: value };
                      setEditedReq(updated);
                      onUpdate(updated);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUSES.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select
                    value={editedReq.type}
                    onValueChange={(value: any) => {
                      const updated = { ...editedReq, type: value };
                      setEditedReq(updated);
                      onUpdate(updated);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {REQUIREMENT_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Complexity</Label>
                  <Select
                    value={editedReq.complexity || ''}
                    onValueChange={(value: any) => {
                      const updated = { ...editedReq, complexity: value };
                      setEditedReq(updated);
                      onUpdate(updated);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select complexity..." />
                    </SelectTrigger>
                    <SelectContent>
                      {COMPLEXITY_LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Owner</Label>
                  <Input
                    value={editedReq.owner}
                    onChange={(e) => {
                      const updated = { ...editedReq, owner: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    placeholder="Owner name..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Source</Label>
                  <Input
                    value={editedReq.source}
                    onChange={(e) => {
                      const updated = { ...editedReq, source: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    placeholder="Source..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Release</Label>
                  <Input
                    value={editedReq.release}
                    onChange={(e) => {
                      const updated = { ...editedReq, release: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    placeholder="H1, H2, etc..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Baseline Date</Label>
                  <Input
                    type="date"
                    value={editedReq.baselineDate || ''}
                    onChange={(e) => {
                      const updated = { ...editedReq, baselineDate: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Risk Score</Label>
                  <div className="flex items-center gap-3">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={editedReq.riskScore || 0}
                      onChange={(e) => {
                        const updated = {
                          ...editedReq,
                          riskScore: parseInt(e.target.value) || 0
                        };
                        setEditedReq(updated);
                      }}
                      onBlur={handleSave}
                      className="w-20"
                    />
                    <RiskBadge score={editedReq.riskScore || 0} showLabel={false} size="sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Version</Label>
                  <Input
                    value={editedReq.version || ''}
                    onChange={(e) => {
                      const updated = { ...editedReq, version: e.target.value };
                      setEditedReq(updated);
                    }}
                    onBlur={handleSave}
                    placeholder="v1.0.0"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
