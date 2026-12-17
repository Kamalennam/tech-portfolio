import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";
import { TagList } from "../components/TagList";
import { formatDate, visibleArticles } from "../lib/content";

export function Writing() {
  if (visibleArticles.length === 0) return null;

  return (
    <Section id="writing">
      <SectionHeading id="writing" title="Technical writing">
        Notes on the engineering problems I have worked through.
      </SectionHeading>
      <ul className="mt-10 max-w-3xl divide-y divide-line border-y border-line">
        {visibleArticles.map((article) => {
          const date = formatDate(article.publishedAt);
          const meta = [article.platform, date].filter(Boolean).join(" · ");
          return (
            <li key={article.id} className="py-5">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                {meta ? <span className="block text-sm text-muted">{meta}</span> : null}
                <span className="mt-1 block font-serif text-xl font-medium text-ink group-hover:text-accent">
                  {article.title}
                </span>
                <span className="mt-2 block text-[15px] leading-relaxed text-muted">{article.summary}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {article.tags?.length ? (
                <div className="mt-3">
                  <TagList tags={article.tags} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
