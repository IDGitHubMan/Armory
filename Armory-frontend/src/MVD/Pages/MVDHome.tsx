import Checklist from "../Checklist/Checklist";
import type { CheckTier } from "../Checklist/types";

var tiers: CheckTier[] = [
  {
    title: "Good",
    tasks: [
      { task: "Work", id: 0 },
      { task: "Eat", id: 1 },
      { task: "Basic Exercise", id: 2 },
      { task: "Hygiene", id: 3 },
    ],
    id: 0,
  },
  {
    title: "Great",
    tasks: [
      { task: "Next day prep", id: 0 },
      { task: "Dedicated workout", id: 1 },
      { task: "Journal", id: 2 },
      { task: "Reading", id: 3 },
    ],
    id: 1,
  },

  {
    title: "Excellent",
    tasks: [{ task: "30 min project time", id: 0 }],
    id: 2,
  },
];

export default function MVDHome() {
  return <Checklist tiers={tiers} />;
}
