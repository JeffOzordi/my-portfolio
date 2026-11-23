import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  type CommunityFilter,
  getCommunityById,
  getCommunityGalleryItems,
  getFilteredEvents,
} from "../data/community";

export function CommunityPage() {
  const [selectedFilter, setSelectedFilter] =
    useState<CommunityFilter>("all");
  const scopeRef = useRef<HTMLElement | null>(null);
  const visibleEvents = getFilteredEvents(selectedFilter);
  const galleryItems =
    selectedFilter === "all"
      ? getCommunityGalleryItems()
      : getCommunityGalleryItems().filter(
          (item) =>
            visibleEvents.some((event) => event.id === item.id),
        );
  const filters: Array<{ value: CommunityFilter; label: string }> = [
    { value: "all", label: "All" },
    { value: "gdg", label: "GDG" },
    { value: "hsl", label: "HSL" },
    { value: "cowrywise", label: "Cowrywise" },
    { value: "others", label: "Others" },
  ];

  return (
    <main ref={scopeRef} className="page-shell community-shell">
      <section className="section-shell community-intro-shell">
        <div className="container community-intro">
          <p className="eyebrow">Community &amp; experience</p>
          <h1>Building in good company.</h1>
          <p>
            Learning, sharing, and building with communities across technology,
            startups, fintech and personal growth.
          </p>
        </div>
      </section>

      <section className="community-gallery-shell">
        <div className="container">
          <div
            className="filter-bar community-filter-bar"
            role="group"
            aria-label="Community filters"
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={
                  selectedFilter === filter.value
                    ? "filter-button active"
                    : "filter-button"
                }
                aria-pressed={selectedFilter === filter.value}
                onClick={() => setSelectedFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div
            className="community-masonry"
            key={selectedFilter}
            aria-live="polite"
          >
            {galleryItems.map((item) => {
              const event = visibleEvents.find(
                (candidate) => candidate.id === item.id,
              );
              const community = getCommunityById(item.communityId);
              const destination = community
                ? `/community/${community.slug}/${item.slug}`
                : `/community/event/${item.slug}`;

              return (
                <Link
                  to={destination}
                  className={`community-gallery-card ${event?.heightVariant ?? "medium"}`}
                  key={item.id}
                  aria-label={`View ${item.title}${community ? ` from ${community.name}` : ""}`}
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    style={{ objectPosition: item.image.position ?? "center" }}
                  />
                  <span className="community-card-community">
                    {community?.name ?? "Independent"}
                  </span>
                  <span className="community-card-caption">
                    <span>{community?.name ?? "Independent"}</span>
                    <strong>{item.title}</strong>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
