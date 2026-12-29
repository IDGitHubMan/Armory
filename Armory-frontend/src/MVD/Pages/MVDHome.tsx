import Checklist from "../Components/Checklist/Checklist";
import type { CheckTier } from "../Components/Checklist/types";

var tiers: CheckTier[] = [
  {
    title: "Good",
    tasks: [
      { task: "Work", completion: false },
      { task: "Basic Exercise", completion: false },
      { task: "Hygiene", completion: false },
    ],
  },
  {
    title: "Great",
    tasks: [
      { task: "Next day prep", completion: false },
      { task: "Dedicated workout", completion: false },
      { task: "Journal", completion: false },
      { task: "Reading", completion: false },
    ],
  },

  {
    title: "Excellent",
    tasks: [{ task: "30 min project time", completion: false }],
  },
];

export default function MVDHome() {
  return <Checklist tiers={tiers} />;
}
