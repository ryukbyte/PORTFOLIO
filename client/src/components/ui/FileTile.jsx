import './uiPrimitives.css';

export default function FileTile({
  variant = 'green',
  badge,
  title,
  subtitle,
  icon,
  href,
  download,
  external = false,
  onClick,
  ariaDisabled = false,
  titleAttr,
  className = '',
  children,
  ...props
}) {
  const variantClass =
    variant === 'rose'
      ? 'file-tile--rose'
      : variant === 'empty'
        ? 'file-tile--empty'
        : 'file-tile--green';

  const classes = ['file-tile', variantClass, 'ui-file-tile', className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <div className="ui-file-tile__top">
        {badge ? <span className="file-badge">{badge}</span> : <span />}
        {children}
      </div>

      <div className="ui-file-tile__bottom">
        <div>
          {title && <span className="ui-file-tile__title">{title}</span>}
          {subtitle && <span className="ui-file-tile__subtitle">{subtitle}</span>}
        </div>
        {icon && (
          <span className="ui-file-tile__icon" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-disabled={ariaDisabled ? 'true' : undefined}
        title={titleAttr}
        onClick={onClick}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-disabled={ariaDisabled ? 'true' : undefined}
        title={titleAttr}
        className={classes}
        {...props}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={classes} {...props}>
      {content}
    </div>
  );
}
