import type { CommonplaceEntry } from "../types";

export default function EntryCard({ date, text, notes }: CommonplaceEntry) {
  return (
    <div>
      <p>{date}</p>
      <p>{text}</p>
      <p>{notes}</p>
    </div>
  );
}
