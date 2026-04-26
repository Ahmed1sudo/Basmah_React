import { Link } from 'react-router-dom';

const EventCard = ({ title, description, image, tag, path, ctaLabel }) => (
  <article className="event-card reveal">
    {image ? (
      <div className="event-card-image-wrap">
        <img src={image} alt={title} className="event-card-image" loading="lazy" />
        <span className="event-image-overlay" aria-hidden="true" />
        {tag ? <span className="event-tag event-tag-floating">{tag}</span> : null}
      </div>
    ) : null}
    <div className="event-card-content">
      {!image && tag ? <span className="event-tag">{tag}</span> : null}
      <h3>{title}</h3>
      <p>{description}</p>
      {path && ctaLabel ? (
        <Link className="text-link" to={path}>
          <span>{ctaLabel}</span>
          <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  </article>
);

export default EventCard;
