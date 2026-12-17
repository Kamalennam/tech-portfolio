import type { ProjectStatus } from "../data";

const dot: Record<ProjectStatus, string> = {
  Production: "bg-emerald-500",
  "In Development": "bg-amber-500",
  Prototype: "bg-violet-400",
  Completed: "bg-sky-500",
  Planned: "bg-stone-400",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 border border-line-strong px-2 py-0.5 text-[0.72rem] font-semibold tracking-[0.1em] text-ink uppercase">
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
}
