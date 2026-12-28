import ChecklistItem from "./ChecklistItem";
import type { CheckTier } from "./types";

export default function ChecklistTier({ tasks, title }: CheckTier) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <h2>{title}</h2>
      {tasks.map(({ task }, index) => {
        return <ChecklistItem task={task} id={index} key={index} />;
      })}
    </div>
  );
}
