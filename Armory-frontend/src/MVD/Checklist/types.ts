export interface CheckItem {
  task: string;
  id: number;
}

export interface CheckTier {
  tasks: CheckItem[];
  title: string;
  id: number;
}

export interface CheckData {
  tiers: CheckTier[];
}
