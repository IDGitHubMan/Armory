export interface CommonplaceEntry {
  id: number;
  text: string;
  tags: number[];
  notes: string;
  author: number;
  source: number;
  date: string;
}

export interface Author {
  id: number;
  name: string;
  works: number[];
}

export interface Source {
  id: number;
  author: number;
  name: string;
  type: number;
}

export interface Tag {
  id: number;
  tag: string;
}
