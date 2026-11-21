import { skillGroups } from "../data/portfolio";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills" title="Technical skills">
        Tools I use to design, ship, and operate production systems.
      </SectionHeading>
      <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <li key={group.title} className="min-w-0 border-t border-line pt-5">
            <h3 className="text-[0.72rem] font-semibold tracking-[0.16em] text-accent uppercase">
              {group.title}
            </h3>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-[15px] text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
