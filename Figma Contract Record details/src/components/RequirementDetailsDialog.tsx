import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Requirement, STATUSES, ARTIFACT_TYPES } from '../types/requirements';
import { useState } from 'react';
import { X } from 'lucide-react';

interface RequirementDetailsDialogProps {
  requirement: Requirement | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (requirement: Requirement) => void;
}

export function RequirementDetailsDialog({
  requirement,
  open,
  onOpenChange,
  onSave
}: RequirementDetailsDialogProps) {
  const [editedReq, setEditedReq] = useState<Requirement | null>(requirement);
  const [newAssignee, setNewAssignee] = useState('');
  const [newReviewer, setNewReviewer] = useState('');
  const [newLinkedReq, setNewLinkedReq] = useState('');

  if (!requirement || !editedReq) return null;

  const handleSave = () => {
    onSave(editedReq);
    onOpenChange(false);
  };

  const addAssignee = () => {
    if (newAssignee.trim() && !editedReq.assignees.includes(newAssignee.trim())) {
      setEditedReq({
        ...editedReq,
        assignees: [...editedReq.assignees, newAssignee.trim()]
      });
      setNewAssignee('');
    }
  };

  const removeAssignee = (assignee: string) => {
    setEditedReq({
      ...editedReq,
      assignees: editedReq.assignees.filter(a => a !== assignee)
    });
  };

  const addReviewer = () => {
    if (newReviewer.trim() && !editedReq.reviewers.includes(newReviewer.trim())) {
      setEditedReq({
        ...editedReq,
        reviewers: [...editedReq.reviewers, newReviewer.trim()]
      });
      setNewReviewer('');
    }
  };

  const removeReviewer = (reviewer: string) => {
    setEditedReq({
      ...editedReq,
      reviewers: editedReq.reviewers.filter(r => r !== reviewer)
    });
  };

  const addLinkedReq = () => {
    if (newLinkedReq.trim() && !editedReq.linkedReq.includes(newLinkedReq.trim())) {
      setEditedReq({
        ...editedReq,
        linkedReq: [...editedReq.linkedReq, newLinkedReq.trim()]
      });
      setNewLinkedReq('');
    }
  };

  const removeLinkedReq = (linked: string) => {
    setEditedReq({
      ...editedReq,
      linkedReq: editedReq.linkedReq.filter(l => l !== linked)
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Requirement Details</DialogTitle>
          <DialogDescription>
            View and edit requirement information
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label>ID</Label>
            <Input value={editedReq.id} disabled className="bg-muted" />
          </div>

          <div className="space-y-2">
            <Label>Title</Label>
            <Textarea
              value={editedReq.title}
              onChange={(e) => setEditedReq({ ...editedReq, title: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Module / Component</Label>
            <Input
              value={editedReq.module}
              onChange={(e) => setEditedReq({ ...editedReq, module: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={editedReq.status}
                onValueChange={(value: any) => setEditedReq({ ...editedReq, status: value })}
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
              <Label>Artifact Type</Label>
              <Select
                value={editedReq.artifactType}
                onValueChange={(value: any) => setEditedReq({ ...editedReq, artifactType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ARTIFACT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Assignees</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add assignee..."
                value={newAssignee}
                onChange={(e) => setNewAssignee(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addAssignee()}
              />
              <Button type="button" onClick={addAssignee}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {editedReq.assignees.map((assignee) => (
                <Badge key={assignee} variant="secondary" className="gap-1">
                  {assignee}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeAssignee(assignee)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Reviewers</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add reviewer..."
                value={newReviewer}
                onChange={(e) => setNewReviewer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addReviewer()}
              />
              <Button type="button" onClick={addReviewer}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {editedReq.reviewers.map((reviewer) => (
                <Badge key={reviewer} variant="secondary" className="gap-1">
                  {reviewer}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeReviewer(reviewer)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Linked Requirements</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add linked requirement ID..."
                value={newLinkedReq}
                onChange={(e) => setNewLinkedReq(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addLinkedReq()}
              />
              <Button type="button" onClick={addLinkedReq}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {editedReq.linkedReq.map((linked) => (
                <Badge key={linked} variant="outline" className="gap-1">
                  {linked}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeLinkedReq(linked)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
