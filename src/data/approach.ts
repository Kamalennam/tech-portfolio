/** "How I build" steps. Leave the array empty to hide the section. */
export const engineeringSteps: readonly { title: string; text: string }[] = [
  {
    title: "Understand",
    text: "Clarify the requirement, who it is for, and the constraints before changing the system.",
  },
  {
    title: "Design",
    text: "Settle the architecture, the API contract, and the data model so the boundaries are explicit.",
  },
  {
    title: "Build",
    text: "Implement the service, the data access, and the integrations behind that contract.",
  },
  {
    title: "Test",
    text: "Check authentication, authorization, data access, payments, and the failure paths.",
  },
  {
    title: "Deploy",
    text: "Ship through CI/CD onto AWS, with containers and a release that does not require downtime.",
  },
  {
    title: "Monitor",
    text: "Watch the running system and use what it shows to fix the next bottleneck.",
  },
];
