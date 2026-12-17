import { socialLinks } from "./socialLinks";
import type { VideoItem } from "./types";

/**
 * Videos. An entry with an empty `url` is never rendered.
 * Loom share links (https://www.loom.com/share/<id>) and YouTube links work.
 *
 * Project walkthroughs can also be set with `demoVideoUrl` on a project, which
 * adds them to the videos section automatically.
 */
export const videos: readonly VideoItem[] = [
  {
    id: "introduction",
    kind: "introduction",
    title: "Introduction",
    description: "A short walkthrough of who I am and the kind of engineering work I do.",
    // Set socialLinks.loomIntroduction in socialLinks.ts to publish this.
    url: socialLinks.loomIntroduction,
    visible: true,
  },
  // {
  //   id: "workmanage-walkthrough",
  //   kind: "product-demo",
  //   title: "WorkManage walkthrough",
  //   url: "https://www.loom.com/share/...",
  //   projectId: "workmanage",
  //   visible: true,
  // },
  // {
  //   id: "workmanage-architecture",
  //   kind: "architecture",
  //   title: "WorkManage architecture",
  //   url: "https://www.loom.com/share/...",
  //   projectId: "workmanage",
  //   visible: true,
  // },
];
