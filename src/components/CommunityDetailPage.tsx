import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  type CommunityEvent,
} from "../data/community";
import {
  getCommunityBySlug,
  getCommunityEvents,
  getEventBySlug,
} from "../data/community";

function EventImageCarousel({ event }: { event: CommunityEvent }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const showPrevious = () => {
    setCurrentIndex((index) =>
      index === 0 ? event.galleryImages.length - 1 : index - 1,
    );
  };

  const showNext = () => {
    setCurrentIndex((index) => (index + 1) % event.galleryImages.length);
  };

  const handleTouchEnd = (eventObject: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const distance =
      touchStartX.current -
      eventObject.changedTouches[eventObject.changedTouches.length - 1].clientX;
    touchStartX.current = null;
    if (Math.abs(distance) > 40) {
      if (distance > 0) showNext();
      else showPrevious();
    }
  };

  return (
    <div
      className="event-carousel"
      role="region"
      aria-label={`Images from ${event.title}`}
      onTouchStart={(touchEvent) => {
        touchStartX.current =
          touchEvent.touches[touchEvent.touches.length - 1].clientX;
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div className="event-carousel-viewport">
        {event.galleryImages.map((image, index) => (
          <img
            key={`${event.id}-carousel-${index}`}
            src={image.src}
            alt={image.alt}
            className={index === currentIndex ? "active" : ""}
            aria-hidden={index !== currentIndex}
          />
        ))}
      </div>
      {event.galleryImages.length > 1 ? (
        <>
          <button
            type="button"
            className="carousel-control previous"
            onClick={showPrevious}
            aria-label="Previous image"
          >
            ←
          </button>
          <button
            type="button"
            className="carousel-control next"
            onClick={showNext}
            aria-label="Next image"
          >
            →
          </button>
          <div className="carousel-indicators" aria-label="Choose carousel image">
            {event.galleryImages.map((_, index) => (
              <button
                key={`indicator-${index}`}
                type="button"
                className={index === currentIndex ? "active" : ""}
                aria-label={`Show image ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

export function CommunityDetailPage() {
  const { communitySlug, eventSlug } = useParams();
  const navigate = useNavigate();

  const community = communitySlug
    ? getCommunityBySlug(communitySlug)
    : undefined;
  const event = eventSlug ? getEventBySlug(eventSlug) : undefined;
  const eventMatchesRoute =
    event &&
    ((event.communityId === null && !communitySlug) ||
      (community !== undefined &&
        event.communityId === community.id));

  if (!eventMatchesRoute || !event) {
    return (
      <main className="page-shell">
        <section className="section-shell">
          <div className="container">
            <div className="placeholder-panel">
              <p className="eyebrow">Community</p>
              <h2>Event not found.</h2>
              <p>This community experience is not available in the archive.</p>
              <Link
                to="/community"
                className="secondary-button project-return-link"
              >
                Return to community
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const communityEventsList = community
    ? getCommunityEvents(community.id)
    : [];

  const selectEvent = (selectedEvent: CommunityEvent) => {
    if (community) {
      navigate(`/community/${community.slug}/${selectedEvent.slug}`);
    }
  };

  return (
    <main className="page-shell community-detail-shell">
      <section className="community-detail-hero">
        <div className="container">
          <Link to="/community" className="case-study-back arrow-link">
            <span aria-hidden="true">←</span>
            All community
          </Link>

          <div className="community-detail-heading">
            <p className="eyebrow">
              {community?.name ?? event.organizer ?? "Independent experience"}
              {event.date ? `, ${event.date}` : ""}
            </p>
            <h1>{event.title}</h1>
          </div>

          <div className="community-detail-lead">
            <img
              src={event.coverImage.src}
              alt={event.coverImage.alt}
              style={{ objectPosition: event.coverImage.position ?? "center" }}
            />
          </div>
        </div>
      </section>

      <section className="community-detail-main">
        <div className="container community-detail-layout">
          <aside className="community-detail-sidebar">
            {community ? (
              <>
                <div className="info-block">
                  <h3>Community</h3>
                  <p>{community.name}</p>
                </div>
                <div className="info-block">
                  <h3>My role</h3>
                  <p>{community.role}</p>
                </div>
                <nav className="community-event-nav" aria-label="Community events">
                  <h3>Events</h3>
                  {communityEventsList.map((communityEvent) => (
                    <button
                      type="button"
                      key={communityEvent.id}
                      className={
                        communityEvent.id === event.id
                          ? "community-event-link active"
                          : "community-event-link"
                      }
                      aria-current={
                        communityEvent.id === event.id ? "page" : undefined
                      }
                      onClick={() => selectEvent(communityEvent)}
                    >
                      {communityEvent.title}
                      <span aria-hidden="true">→</span>
                    </button>
                  ))}
                </nav>
              </>
            ) : (
              event.organizer ? (
                <div className="info-block">
                  <h3>Organizer</h3>
                  <p>{event.organizer}</p>
                </div>
              ) : null
            )}
          </aside>

          <div className="community-detail-body">
            {community ? (
              <article className="community-overview">
                <p className="section-label">About {community.name}</p>
                <h2>{community.overview}</h2>
                <p>{community.involvement}</p>
              </article>
            ) : null}

            <article className="community-event-story">
              <div className="community-event-copy">
                <p className="section-label">Event</p>
                <h2>{event.title}</h2>
                <p>{event.description}</p>
              </div>
              <EventImageCarousel key={event.id} event={event} />
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
