import ChecklistTier from "./ChecklistTier";
import type { CheckData } from "./types";

export default function Checklist({ tiers }: CheckData) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {tiers.map(({ tasks, title }, index) => {
        return (
          <ChecklistTier tasks={tasks} title={title} id={index} key={index} />
        );
      })}
    </div>
  );
}
