export type CommunityId = "gdg" | "hsl" | "cowrywise";

export type EventImage = {
  id: string;
  src: string;
  alt: string;
  position?: string;
};

export type Community = {
  id: CommunityId;
  name: string;
  slug: string;
  overview: string;
  role: string;
  involvement: string;
};

export type CommunityEvent = {
  id: string;
  slug: string;
  communityId: CommunityId | null;
  title: string;
  date?: string;
  description: string;
  coverImage: EventImage;
  galleryImages: EventImage[];
  organizer?: string;
  heightVariant: "short" | "medium" | "tall";
};

export type CommunityFilter =
  | "all"
  | "gdg"
  | "hsl"
  | "cowrywise"
  | "others";

export type CommunityGalleryItem = {
  id: string;
  title: string;
  slug: string;
  communityId: CommunityId | null;
  category: CommunityFilter;
  image: EventImage;
};
