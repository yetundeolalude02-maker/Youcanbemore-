import React from 'react';

function ArrowIcon() {
  return (
    <svg className="btn__arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path
        d="M2.5 8h10.5M8.5 4.5 12.5 8l-4 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Button({
  children,
  variant = 'primary',
  href,
  placeholder = false,
  arrow = true,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, className].filter(Boolean).join(' ');

  if (placeholder) {
    return (
      <button
        type="button"
        className={`${classes} btn--placeholder`.trim()}
        disabled
        title="Placeholder — not available in this phase"
        {...rest}
      >
        <span>{children}</span>
        <span className="sr-only"> (placeholder — not available in this phase)</span>
      </button>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        <span>{children}</span>
        {arrow && <ArrowIcon />}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      <span>{children}</span>
      {arrow && <ArrowIcon />}
    </button>
  );
}
