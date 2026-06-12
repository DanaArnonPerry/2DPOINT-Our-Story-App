export interface ProjectSubject {
  id: string;
  name: string;
  relationship: string;
  contextText: string;
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  relationship: string;
  hasContributed: boolean;
  avatarColor?: string;
}

export interface MemoryEntry {
  id: string;
  participantId: string;
  content: string;
  audioUrl?: string;
  imageUrl?: string;
  createdAt: string;
  title?: string;
}

export interface FamilyTreeNode {
  id: string;
  name: string;
  relationship: string;
  imageUrl?: string;
  children?: FamilyTreeNode[];
}
