import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  download?: string;
  external?: boolean;
};

const variants = {
  primary:
    "border border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover",
  secondary: "border border-line-strong bg-surface text-ink hover:border-accent",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  download,
  external = false,
}: ButtonLinkProps) {
  const classes = `inline-flex min-h-11 items-center justify-center px-4 text-center text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`;

  if (download) {
    return (
      <a href={href} download={download} type="application/pdf" className={classes}>
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link to={href} className={classes}>
      {children}
    </Link>
  );
}
