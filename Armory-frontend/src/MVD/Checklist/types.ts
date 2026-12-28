export interface CheckItem {
  task: string;
}

export interface CheckTier {
  tasks: CheckItem[];
  title: string;
}

export interface CheckData {
  tiers: CheckTier[];
}
