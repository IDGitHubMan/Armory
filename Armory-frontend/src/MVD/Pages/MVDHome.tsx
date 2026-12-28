import Checklist from "../Checklist/Checklist";
import type { CheckTier } from "../Checklist/types";

var tiers: CheckTier[] = [
  {
    title: "Good",
    tasks: [
      { task: "Work" },
      { task: "Eat" },
      { task: "Basic Exercise" },
      { task: "Hygiene" },
    ],
  },
  {
    title: "Great",
    tasks: [
      { task: "Next day prep" },
      { task: "Dedicated workout" },
      { task: "Journal" },
      { task: "Reading" },
    ],
  },

  {
    title: "Excellent",
    tasks: [{ task: "30 min project time" }],
  },
];

export default function MVDHome() {
  return <Checklist tiers={tiers} />;
}
