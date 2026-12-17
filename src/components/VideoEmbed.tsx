import { useState } from "react";
import type { VideoEntry } from "../lib/content";

/**
 * Click-to-load video. The third-party player is not requested until the
 * visitor presses play, which keeps the page fast and avoids early tracking.
 * Unsupported hosts fall back to a plain link.
 */
export function VideoEmbed({ video, headingLevel = 3 }: { video: VideoEntry; headingLevel?: 2 | 3 | 4 }) {
  const [playing, setPlaying] = useState(false);
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";

  return (
    <figure className="min-w-0">
      <div className="relative aspect-video w-full overflow-hidden border border-line bg-surface">
        {video.embed && playing ? (
          <iframe
            src={video.embed.embedUrl}
            title={video.title}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : video.embed ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-3 text-ink"
            aria-label={`Play video: ${video.title}`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="text-sm text-muted">
              Play on {video.embed.provider === "loom" ? "Loom" : "YouTube"}
            </span>
          </button>
        ) : (
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Watch video
            <span aria-hidden="true" className="ml-1.5">
              ↗
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
      <figcaption className="mt-3">
        <Heading className="font-serif text-lg font-medium text-ink">{video.title}</Heading>
        {video.description ? <p className="mt-1 text-sm leading-relaxed text-muted">{video.description}</p> : null}
        {video.embed && playing ? (
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover"
          >
            Open on {video.embed.provider === "loom" ? "Loom" : "YouTube"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
