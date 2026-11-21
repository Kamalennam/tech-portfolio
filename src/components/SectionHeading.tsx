export function SectionHeading({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2
        id={`${id}-heading`}
        className="font-serif text-[1.75rem] font-medium leading-tight tracking-[-0.02em] text-balance text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {children ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-[1.0625rem]">{children}</p>
      ) : null}
    </div>
  );
}
