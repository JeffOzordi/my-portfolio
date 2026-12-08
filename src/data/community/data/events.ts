import hsl1 from "../../../assets/IMG_0539.jpg";
import hsl2 from "../../../assets/IMG_0322 - Copy.jpg";
import hsl3 from "../../../assets/IMG_0292.jpg";
import hsl4 from "../../../assets/IMG_0323.jpg";
import hsl5 from "../../../assets/IMG_0454.jpg";
import hsl6 from "../../../assets/IMG_0498.jpg";
import hsl7 from "../../../assets/IMG_0520.jpg";
import hsl8 from "../../../assets/IMG_0543 - Copy.jpg";
import hsl9 from "../../../assets/photo_2026-06-08_21-08-37.jpg";

import interledger1 from "../../../assets/interledger1.jpg"
import interledger2 from "../../../assets/interledger2.jpg"
import interledger3 from "../../../assets/interledger3.jpg"
import interledger4 from "../../../assets/interledger4.jpg"
import interledger5 from "../../../assets/interledger5.jpg";
import interledger6 from "../../../assets/interledger6.jpg";
import interledger7 from "../../../assets/interledger7.jpg";
import interledger8 from "../../../assets/interledger8.jpg";

import devlag1 from "../../../assets/dev-lag1.jpg";
import devlag2 from "../../../assets/dev-lag2.jpg";
import devlag3 from "../../../assets/dev-lag3.jpg";
import devlag4 from "../../../assets/dev-lag4.jpg";
import devlag5 from "../../../assets/dev-lag5.jpg";
import devlag6 from "../../../assets/dev-lag6.jpg";

import devajah1 from "../../../assets/653A8958.jpg"
import devajah2 from "../../../assets/653A8972.jpg"
import devajah3 from "../../../assets/653A8981 (1).jpg"
import devajah4 from "../../../assets/653A9009 (1).jpg"
import devajah5 from "../../../assets/653A9152 (1).jpg"
import devajah6 from "../../../assets/653A9173.jpg"

import cowrywise1 from "../../../assets/cowry_.jpg";
import cowrywise2 from "../../../assets/cowry_2.jpg";
import cowrywise3 from "../../../assets/cowry_3.jpg";
import cowrywise4 from "../../../assets/cowry_4.jpg";
import cowrywise5 from "../../../assets/cowry_5.jpg";

import tedx1 from "../../../assets/tedxcu.png";
import tedx2 from "../../../assets/tedxcu5.png";
import tedx3 from "../../../assets/tedxcu2.png";
import tedx4 from "../../../assets/tedxcu3.png";
import tedx5 from "../../../assets/tedxcu4.png";
import tedx6 from "../../../assets/tedxcu6.png";

import apiConfig1 from "../../../assets/api-conf.jpg";
import apiConfig2 from "../../../assets/api-conf1.jpg";

import notion from "../../../assets/notion.jpg";

import beza from "../../../assets/beza.jpg";
import projectPlaceholder from "../../../assets/project-placeholder.svg";
import type {
  CommunityEvent,
  EventImage,
} from "../types/community.types";

function image(
  id: string,
  src: string,
  alt: string,
  position = "center",
): EventImage {
  return { id, src, alt, position };
}

const placeholder = (id: string, alt: string) =>
  image(id, projectPlaceholder, alt);

const hslEventImages = [
  image("hsl-0539", hsl1, "HSL community photograph"),
  image("hsl-0322", hsl2, "HSL community photograph"),
  image("hsl-0292", hsl3, "HSL community photograph"),
  image("hsl-0323", hsl4, "HSL community photograph"),
  image("hsl-0454", hsl5, "HSL community photograph"),
  image("hsl-0498", hsl6, "HSL community photograph"),
  image("hsl-0520", hsl7, "HSL community photograph"),
  image("hsl-0543", hsl8, "HSL community photograph"),
  image("hsl-photo-2026-06-08", hsl9, "HSL community photograph"),
];
const interledgerEventImages = [
  image("interledger-0539", interledger1, "Interledger community photograph"),
  image("interledger-0322", interledger2, "Interledger community photograph"),
  image("interledger-0292", interledger3, "Interledger community photograph"),
  image("interledger-0323", interledger4, "Interledger community photograph"),
  image("interledger-0454", interledger5, "Interledger community photograph"),
  image("interledger-0498", interledger6, "Interledger community photograph"),
  image("interledger-0520", interledger7, "Interledger community photograph"),
  image("interledger-0543", interledger8, "Interledger community photograph"),
];
const devlagEventImages = [
  image("devlag-0539", devlag1, "DEVLAG community photograph"),
  image("devlag-0322", devlag2, "DEVLAG community photograph"),
  image("devlag-0292", devlag3, "DEVLAG community photograph"),
  image("devlag-0323", devlag4, "DEVLAG community photograph"),
  image("devlag-0454", devlag5, "DEVLAG community photograph"),
  image("devlag-0498", devlag6, "DEVLAG community photograph"),
];
const devajahEventImages = [
  image("devajah-0539", devajah1, "DEVAJAH community photograph"),
  image("devajah-0322", devajah2, "DEVAJAH community photograph"),
  image("devajah-0292", devajah3, "DEVAJAH community photograph"),
  image("devajah-0323", devajah4, "DEVAJAH community photograph"),
  image("devajah-0454", devajah5, "DEVAJAH community photograph"),
  image("devajah-0498", devajah6, "DEVAJAH community photograph"),
];
const cowryiseUnderTheHoodEventImages = [
  image("cowryise-0539", cowrywise1, "COWRYISE community photograph"),
  image("cowryise-0322", cowrywise2, "COWRYISE community photograph"),
  image("cowryise-0292", cowrywise3, "COWRYISE community photograph"),
  image("cowryise-0323", cowrywise4, "COWRYISE community photograph"),
  image("cowryise-0454", cowrywise5, "COWRYISE community photograph"),
];
const apiConfigEventImages = [
  image("api-config-0539", apiConfig1, "API Config Lagos event photograph"),
  image("api-config-0322", apiConfig2, "API Config Lagos event photograph"),
];

const tedxcuEventImages = [
  image("tedxcu-0539", tedx1, "TEDx CU community photograph"),
  image("tedxcu-0322", tedx2, "TEDx CU community photograph"),
  image("tedxcu-0292", tedx3, "TEDx CU community photograph"),
  image("tedxcu-0323", tedx4, "TEDx CU community photograph"),
  image("tedxcu-0454", tedx5, "TEDx CU community photograph"),
  image("tedxcu-0498", tedx6, "TEDx CU community photograph"),
];
const bezaEventImages = [
  image("beza-0539", beza, "BEZA community photograph"),
];
const notionEventImages = [
  image("notion-0539", notion, "NOTION community photograph"),
];

export const communityEvents: CommunityEvent[] = [
  {
    id: "gdg-devfest-lagos",
    slug: "devfest-lagos",
    communityId: "gdg",
    title: "DEVFEST Lagos 2026",
    date: "2026",
    description:
      "DevFest Lagos is a developer-focused conference that brings together software engineers, tech enthusiasts, industry experts, and students to explore emerging technologies, share practical knowledge, and connect with the broader tech community. From a Computer Science undergraduate's perspective, it provides an opportunity to gain industry insights, discover new tools, learn from experienced developers, network with professionals, and bridge the gap between academic learning and real-world software development.",
    coverImage: devlagEventImages[0],
    galleryImages: devlagEventImages.slice(0, 5),
    heightVariant: "tall",
  },
  {
    id: "gdg-devfest-ajah",
    slug: "devfest-ajah",
    communityId: "gdg",
    title: "DEVFEST Ajah 2026",
    date: "2026",
    description:
      "A GDG Ajah event bringing developers together for community learning, practical sessions, and collaboration around technology.",
    coverImage: devajahEventImages[5],
    galleryImages: devajahEventImages.slice(0, 5),
    heightVariant: "medium",
  },
  {
    id: "gdg-cu-community-session",
    slug: "gdg-cu-community-session",
    communityId: "gdg",
    title: "GDG CU community Session",
    date: "Community experience",
    description:
      "A GDG Covenant University community session centered on sharing knowledge, meeting builders, and learning through developer-led conversations.",
    coverImage: placeholder("gdg-cu-cover", "GDG CU community session placeholder"),
    galleryImages: [placeholder("gdg-cu-gallery", "GDG CU community session placeholder")],
    heightVariant: "short",
  },
  {
    id: "hsl & beza",
    slug: "beza",
    communityId: "hsl",
    title: "HSL & Beza",
    date: "Community experience",
    description:
      "A Hebron Startup Lab collaboration with Beza focused on educating creators about what it takes to succeed in the space: navigating brand deals, gaining visibility maintianing viewership and relevance.",
    coverImage: bezaEventImages[0],
    galleryImages: bezaEventImages.slice(0, 3),
    heightVariant: "medium",
  },
  {
    id: "hsl-community-session",
    slug: "hsl-community-session",
    communityId: "hsl",
    title: "HSL Community Session",
    date: "Community experience",
    description:
      "HSL Weekly Community Meetings are regular engagement sessions designed to connect members across different communities, share updates, discuss ongoing initiatives, encourage collaboration, and strengthen the HSL ecosystem through knowledge sharing, accountability, and collective growth.",
    coverImage: hslEventImages[1],
    galleryImages: hslEventImages.slice(3, 6),
    heightVariant: "short",
  },
  {
    id: "hsl-masterclass",
    slug: "hsl-masterclass",
    communityId: "hsl",
    title: "HSL Masterclass",
    date: "Community experience",
    description:
      "The HSL 2026 Masterclass was a capacity-building initiative by Hebron Startup Lab. I had the pleasant oppurtunity to co-organise this 2 day series designed to equip members with practical knowledge, industry insights, and essential skills through expert-led sessions, fostering a culture of execution, innovation, and entrepreneurial excellence.",
    coverImage: hslEventImages[7],
    galleryImages: hslEventImages.slice(1, 8),
    heightVariant: "tall",
  },
  {
    id: "hsl-notion",
    slug: "hsl-notion",
    communityId: "hsl",
    title: "HSL & Notion",
    date: "Community experience",
    description:
      "A collaboration between Hebron Startup Lab and Notion exploring how better documentation and organized workflows support builders and teams.",
    coverImage: notionEventImages[0],
    galleryImages: notionEventImages.slice(0),
    heightVariant: "medium",
  },
  {
    id: "cowrywise-cu-session",
    slug: "cowrywise-cu-community-session",
    communityId: "cowrywise",
    title: "Cowrywise CU Community Session",
    date: "Community experience",
    description:
      "A Cowrywise community experience at Covenant University focused on financial literacy, personal growth, and building better habits.",
    coverImage: placeholder("cowrywise-cu-cover", "Cowrywise CU community session placeholder"),
    galleryImages: [placeholder("cowrywise-cu-gallery", "Cowrywise CU community session placeholder")],
    heightVariant: "medium",
  },
  {
    id: "cowrywise-under-the-hood",
    slug: "under-the-hood-at-cowrywise",
    communityId: "cowrywise",
    title: "Under the hood at Cowrywise",
    date: "Community experience",
    description:
      "The Cowrywise infrastructure session offered a valuable background perspective on how fin-tech companies design, structure, and scale their systems. It was an opportunity to understand the engineering decisions, architecture, and intentionality behind building reliable, scalable systems, while gaining insights into how thoughtful engineering translates into sustainable business operations.",
    coverImage: cowryiseUnderTheHoodEventImages[0],
    galleryImages: cowryiseUnderTheHoodEventImages.slice(0, 4),
    heightVariant: "tall",
  },
  {
    id: "cowrywise-cufs",
    slug: "cufs-cowrywise-cu",
    communityId: "cowrywise",
    title: "Cowrywise CU & CUFS",
    date: "Community experience",
    description:
      "A community learning experience connecting Covenant University Finance Society members with Cowrywise community conversations. The event focused on financial literacy, personal growth, and building better habits. We also played a little who want so be a millionare game to test our knowledge of financial literacy.",
    coverImage: placeholder("cowrywise-cufs-cover", "CUFS and Cowrywise CU event placeholder"),
    galleryImages: [placeholder("cowrywise-cufs-gallery", "CUFS and Cowrywise CU event placeholder")],
    heightVariant: "short",
  },
  {
    id: "tedx-cu-xpress",
    slug: "tedx-cu-xpress",
    communityId: null,
    title: "TEDx CU: XPRESS",
    date: "Community experience",
    description:
      "TEDxCU XPRESS was a reminder that expression is more than finding your voice; it is having the courage to use it authentically. Whether through creativity, leadership, culture, storytelling, or everyday actions, we should strive to live and communicate in ways that genuinely reflect who we are.",
    coverImage: tedxcuEventImages[0],
    galleryImages: tedxcuEventImages.slice(1, 6 ),
    organizer: "TEDx Covenant University",
    heightVariant: "tall",
  },
  {
    id: "interledger-open-payments",
    slug: "interledger-open-payments-hackathon",
    communityId: null,
    title: "Interledger Open Payments Hackathon",
    date: "Community experience",
    description:
      "The Interledger Open Payments Conference offered valuable insights into financial literacy, global payment infrastructure, and the technology powering seamless cross-border transactions. It was an opportunity to understand how payment systems work beyond the surface, explore the intersection of technology and finance, and be amazed by the innovative, real-world solutions and products pitched by participants at the hackathon.",
    coverImage: interledgerEventImages[4],
    galleryImages: interledgerEventImages.slice(0, 7),
    organizer: "Interledger",
    heightVariant: "medium",
  },
  {
    id: "korabytes-build-in-public",
    slug: "korabytes-build-in-public",
    communityId: null,
    title: "Korabytes Build in Public Hackathon",
    date: "2026",
    description:
      "An independent build-in-public hackathon experience focused on shipping with a team, sharing progress, and learning from a fast-moving product environment.",
    coverImage: placeholder("korabytes-cover", "Korabytes Build in Public hackathon placeholder"),
    galleryImages: [placeholder("korabytes-gallery", "Korabytes Build in Public hackathon placeholder")],
    organizer: "KoraBytes",
    heightVariant: "medium",
  },
  {
    id: "api-config-lagos",
    slug: "api-config-lagos",
    communityId: null,
    title: "API Config Lagos 2026",
    date: "2026",
    description:
      "An independent API-focused developer event in Lagos centered on API architecture, tooling, and the practical work of building connected products.",
    coverImage: apiConfigEventImages[0],
    galleryImages: apiConfigEventImages.slice(0, 2),
    organizer: "API Conference",
    heightVariant: "short",
  },
];
