import React from 'react';
import Button from './Button';

function BlueprintIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="12.5" />
      <path d="M21.5 7.5 24.5 11l-3 10-3.5-10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CoachingIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
      <path
        d="M6 7.5A3.5 3.5 0 0 1 9.5 4h13A3.5 3.5 0 0 1 26 7.5v9a3.5 3.5 0 0 1-3.5 3.5H13l-5 4v-4H9.5A3.5 3.5 0 0 1 6 16.5v-9Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CommunityIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
      <circle cx="16" cy="7" r="4" />
      <circle cx="7" cy="23" r="4" />
      <circle cx="25" cy="23" r="4" />
      <path d="M12.5 11.5 9.5 19M19.5 11.5 22.5 19M11 23h10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = {
  blueprint: BlueprintIcon,
  coaching: CoachingIcon,
  community: CommunityIcon,
};

export default function OfferCard({ offer }) {
  const Icon = ICONS[offer.id] || BlueprintIcon;
  const destination = offer.action ? `#${offer.action}` : '#programmes';

  return (
    <article className="offer-card" id={offer.id} aria-labelledby={`${offer.id}-title`}>
      <div className="offer-card__icon" aria-hidden="true">
        <Icon />
      </div>
      <h3 className="offer-card__title" id={`${offer.id}-title`}>
        {offer.name}
      </h3>
      <p className="offer-card__tagline">{offer.tagline}</p>
      <p className="offer-card__body">{offer.body}</p>
      <div className="offer-card__action">
        {offer.placeholder ? (
          <Button placeholder variant="outline">
            {offer.cta}
          </Button>
        ) : (
          <Button href={destination} variant="outline">
            {offer.cta}
          </Button>
        )}
      </div>
    </article>
  );
}
