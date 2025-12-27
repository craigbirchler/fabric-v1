export type NodeType = 'focus_area' | 'artifact' | 'outcome' | 'question_set';

export type NodeStatus = 'active' | 'dormant' | 'historical';

export type ContentBlockKind = 'bullets' | 'section';

export interface BulletsContent {
  kind: 'bullets';
  title: string;
  items: string[];
}

export interface SectionContent {
  kind: 'section';
  title: string;
  body: string;
}

export type ContentBlock = BulletsContent | SectionContent;

export interface Node {
  id: string;
  type: NodeType;
  title: string;
  status: NodeStatus;
  tags: string[];
  content: ContentBlock[];
}

export type EdgeRelation =
  | 'evidenced_by'
  | 'informs'
  | 'visualizes'
  | 'constrained_by'
  | 'references'
  | 'about'
  | 'uses'
  | 'supports';

export type ValidationStatus = 'pending' | 'approved' | 'rejected' | null;

export type Strength = 'strong' | 'moderate' | 'weak' | null;

export type Basis = 'objective' | 'subjective' | null;

export interface Edge {
  id: string;
  from: string;
  rel: EdgeRelation;
  to: string;
  rationale?: string;
  strength?: Strength;
  basis?: Basis;
  validation_status?: ValidationStatus;
  validated_by?: string;
  validated_at?: string;
  created_at?: string;
  updated_at?: string;
  source?: string;
}

export type EventType = 'revision' | 'movement' | 'validation' | string;

export interface Event {
  id: string;
  timestamp: string;
  type: EventType;
  summary: string;
  affects: string[];
  payload_json?: string;
  source?: string;
}

export interface ThinkingMapMeta {
  schemaVersion: string;
  updatedAt: string;
  timezone: string;
  owner: string;
  notes: string[];
}

export interface ThinkingMap {
  meta: ThinkingMapMeta;
  nodes: Node[];
  edges: Edge[];
  events: Event[];
}

export interface ThinkingMapData {
  thinkingMap: ThinkingMap;
  isLoading: boolean;
  error: string | null;
}

