import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";
import { VideoEmbed } from "../components/VideoEmbed";
import { allVideos } from "../lib/content";

export function Videos() {
  if (allVideos.length === 0) return null;

  return (
    <Section id="videos">
      <SectionHeading id="videos" title="Introductions & product demos">
        Short recorded walkthroughs, so you can see the work running.
      </SectionHeading>
      <ul className="mt-10 grid gap-8 md:grid-cols-2">
        {allVideos.map((video) => (
          <li key={video.id} className="min-w-0">
            <VideoEmbed video={video} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
