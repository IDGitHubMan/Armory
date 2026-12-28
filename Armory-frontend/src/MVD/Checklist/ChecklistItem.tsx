import type { CheckItem } from "./types";

export default function ChecklistItem({ task, id }: CheckItem) {
  return (
    <div>
      <input type="checkbox" id={id + "Status"} name={id + "Status"} />
      <label htmlFor={id + "Status"}>{task}</label>
    </div>
  );
}
