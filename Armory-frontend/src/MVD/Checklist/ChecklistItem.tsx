import type { CheckItem } from "./types";

export default function ChecklistItem({ task }: CheckItem) {
  let formatTask = task.replaceAll(" ", "");
  return (
    <div>
      <label>
        <input
          type="checkbox"
          id={formatTask + "Status"}
          name={formatTask + "Status"}
        />
        {task}
      </label>
    </div>
  );
}
