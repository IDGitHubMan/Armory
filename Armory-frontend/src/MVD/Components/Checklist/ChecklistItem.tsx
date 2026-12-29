import type { CheckItem } from "../types";

export default function ChecklistItem({ task, completion }: CheckItem) {
  let formatTask = task.replaceAll(" ", "");
  return (
    <div>
      {completion ? (
        <label>
          <input
            type="checkbox"
            id={formatTask + "Status"}
            name={formatTask + "Status"}
            checked
          />
          {task}
        </label>
      ) : (
        <label>
          <input
            type="checkbox"
            id={formatTask + "Status"}
            name={formatTask + "Status"}
          />
          {task}
        </label>
      )}
    </div>
  );
}
