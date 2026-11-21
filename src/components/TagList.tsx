export function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="border border-line bg-paper px-2 py-1 text-[13px] leading-snug text-ink"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
