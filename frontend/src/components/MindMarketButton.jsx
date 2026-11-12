import React from 'react';

const ArrowIcon = () => (
  <span className="c-icon">
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 20 20"
      className="svg-arrow-right"
      aria-hidden="true"
      focusable="false"
      data-icon="arrow-right"
    >
      <path fill="none" d="m8 14 4-4-4-4" />
    </svg>
  </span>
);

const MindMarketButton = ({
  href,
  onClick,
  children,
  variant = 'button-green button-secondary',
  className = '',
  dataDeluxeCalloutAction = false,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ariaLabel,
}) => {
  const combinedClass = `c-button ${variant} ${className}`.trim();

  const innerContent = (
    <>
      <span className="c-button_icon -hover" aria-hidden="true">
        <ArrowIcon />
      </span>
      <span className="c-button_label">{children}</span>
      <span className="c-button_icon -default" aria-hidden="true">
        <ArrowIcon />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={combinedClass}
        data-deluxe-callout-action={dataDeluxeCalloutAction ? 'true' : undefined}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onFocus}
        onBlur={onBlur}
        aria-label={ariaLabel}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={combinedClass}
      data-deluxe-callout-action={dataDeluxeCalloutAction ? 'true' : undefined}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      aria-label={ariaLabel}
    >
      {innerContent}
    </button>
  );
};

export default MindMarketButton;

