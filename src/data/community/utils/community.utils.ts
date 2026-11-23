import { communities } from "../data/communities";
import { communityEvents } from "../data/events";
import type {
  Community,
  CommunityEvent,
  CommunityFilter,
  CommunityGalleryItem,
  CommunityId,
} from "../types/community.types";

const PRIMARY_COMMUNITIES = new Set<CommunityId>([
  "gdg",
  "hsl",
  "cowrywise",
]);

export function getCommunityById(id: CommunityId | null): Community | undefined {
  if (!id) return undefined;
  return communities.find((community) => community.id === id);
}

export function getCommunityBySlug(slug: string): Community | undefined {
  return communities.find((community) => community.slug === slug);
}

export function getEventById(id: string): CommunityEvent | undefined {
  return communityEvents.find((event) => event.id === id);
}

export function getEventBySlug(slug: string): CommunityEvent | undefined {
  return communityEvents.find((event) => event.slug === slug);
}

export function getCommunityEvents(communityId: CommunityId): CommunityEvent[] {
  return communityEvents.filter((event) => event.communityId === communityId);
}

export function getEventCategory(
  event: CommunityEvent,
): CommunityFilter {
  if (event.communityId && PRIMARY_COMMUNITIES.has(event.communityId)) {
    return event.communityId;
  }

  return "others";
}

export function getCommunityGalleryItems(): CommunityGalleryItem[] {
  return communityEvents.map((event) => ({
    id: event.id,
    title: event.title,
    slug: event.slug,
    communityId: event.communityId,
    category: getEventCategory(event),
    image: event.coverImage,
  }));
}

export function getFilteredEvents(
  filter: CommunityFilter,
): CommunityEvent[] {
  if (filter === "all") return communityEvents;
  return communityEvents.filter((event) => getEventCategory(event) === filter);
}
