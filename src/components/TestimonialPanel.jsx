import React from 'react';

export default function TestimonialPanel({ placeholder }) {
  return (
    <div className="testimonials__panel">
      <span className="testimonials__mark" aria-hidden="true">
        &ldquo;
      </span>
      <div className="testimonials__rule" aria-hidden="true" />
      <p className="testimonials__placeholder">{placeholder}</p>
    </div>
  );
}
