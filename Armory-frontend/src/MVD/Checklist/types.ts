export interface CheckItem {
  task: string;
  completion: boolean;
}

export interface CheckTier {
  tasks: CheckItem[];
  title: string;
}

export interface CheckData {
  tiers: CheckTier[];
}
