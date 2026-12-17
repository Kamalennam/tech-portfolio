import { currentlyExploring, skillGroups } from "../data";
import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";
import { TagList } from "../components/TagList";

export function Skills() {
  const groups = skillGroups.filter((group) => group.items.length > 0);
  if (groups.length === 0) return null;

  return (
    <Section id="skills">
      <SectionHeading id="skills" title="Technical skills">
        Tools and practices I use to design, ship, and operate production systems.
      </SectionHeading>
      <ul className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <li key={group.id} className="min-w-0 border-t border-line pt-5">
            <h3 className="text-[0.72rem] font-semibold tracking-[0.16em] text-accent uppercase">
              {group.title}
            </h3>
            <div className="mt-4">
              <TagList tags={group.items} />
            </div>
          </li>
        ))}
      </ul>

      {currentlyExploring.items.length > 0 ? (
        <div className="mt-12 max-w-3xl border border-dashed border-line-strong p-5 sm:p-6">
          <h3 className="text-[0.72rem] font-semibold tracking-[0.16em] text-muted uppercase">
            {currentlyExploring.title}
          </h3>
          <p className="mt-2 text-sm text-muted">{currentlyExploring.note}</p>
          <div className="mt-4">
            <TagList tags={currentlyExploring.items} />
          </div>
        </div>
      ) : null}
    </Section>
  );
}
