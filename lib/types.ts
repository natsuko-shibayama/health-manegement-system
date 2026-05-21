export type CheckStatus = 'done' | 'doing' | 'not-started';
export type CheckTag = 'must' | 'optional';

export interface CheckItem {
  id: string;
  title: string;
  status: CheckStatus;
  tag: CheckTag;
}

export interface CheckSection {
  id: string;
  title: string;
  items: CheckItem[];
}

export type TaskStatus = 'done' | 'doing' | 'pending' | 'alert';

export interface Task {
  id: string;
  label: string;
  date: string;
  status: TaskStatus;
}

export type DeadlineStatus = 'doing' | 'not-started' | 'alert' | 'planned';

export interface Deadline {
  id: string;
  date: string;
  label: string;
  status: DeadlineStatus;
}

export type EvidenceFileType = 'pdf' | 'photo' | 'list' | 'users';
export type EvidenceCategoryColor = 'green' | 'yellow' | 'blue' | 'purple';

export interface EvidenceFile {
  type: EvidenceFileType;
  name: string;
}

export interface Evidence {
  id: string;
  category: string;
  categoryColor: EvidenceCategoryColor;
  title: string;
  date: string;
  files: EvidenceFile[];
}

export interface CategoryProgress {
  name: string;
  pct: number;
  color: string;
}
