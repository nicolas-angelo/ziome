export const proactivityModes = [
  { label: "Suggest", description: "Human approves everything first." },
  {
    label: "Auto",
    description:
      "Agent runs safe work via your two-layer check and asks on risky tasks.",
  },
  {
    label: "Unrestricted",
    description: "Agent acts independently without safety pauses.",
  },
] as const;
