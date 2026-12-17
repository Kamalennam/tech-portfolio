export function TagList({ tags, label }: { tags: readonly string[]; label?: string }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="border border-line bg-surface px-2 py-1 text-[13px] leading-snug text-ink"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
