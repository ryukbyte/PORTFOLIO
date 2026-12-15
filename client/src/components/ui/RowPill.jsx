import './uiPrimitives.css';

export default function RowPill({
  active = false,
  badge,
  icon,
  label,
  meta,
  showNode = false,
  nodeRose = false,
  onClick,
  expanded,
  controlsId,
  className = '',
  children,
}) {
  const rowClasses = [
    'row-pill',
    active ? 'row-pill--active' : '',
    onClick ? 'ui-row-pill__trigger' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      <span className="ui-row-pill__main">
        {badge && <span className="file-badge">{badge}</span>}
        {icon && (
          <span className="ui-row-pill__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <span className="ui-row-pill__label">{label}</span>
      </span>

      <span className="ui-row-pill__right">
        {meta && <span className="ui-row-pill__meta">{meta}</span>}
        {showNode && (
          <span
            aria-hidden="true"
            className={`node ${active || nodeRose ? 'node--rose' : ''}`}
          />
        )}
      </span>
    </>
  );

  return (
    <div className="ui-row-pill-wrap">
      {onClick ? (
        <button
          type="button"
          className={rowClasses}
          onClick={onClick}
          aria-expanded={expanded}
          aria-controls={controlsId}
        >
          {inner}
        </button>
      ) : (
        <div className={rowClasses}>{inner}</div>
      )}

      {children && (
        <div
          id={controlsId}
          className={`ui-row-pill__body ${expanded ? 'ui-row-pill__body--open' : ''}`}
        >
          <div className="ui-row-pill__body-inner">
            <div className="ui-row-pill__content">{children}</div>
          </div>
        </div>
      )}
    </div>
  );
}
