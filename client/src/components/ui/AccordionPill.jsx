import { Plus, Minus } from 'lucide-react';
import './uiPrimitives.css';

export default function AccordionPill({
  id,
  title,
  subtitle,
  icon,
  open = false,
  onToggle,
  children,
}) {
  const panelId = `${id}-panel`;

  return (
    <div className="ui-accordion">
      <button
        type="button"
        id={`${id}-trigger`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="glass-pill glass-pill--deep ui-accordion__trigger"
      >
        <span className="ui-accordion__left">
          {icon && (
            <span className="ui-accordion__icon" aria-hidden="true">
              {icon}
            </span>
          )}
          <span>
            <span className="ui-accordion__title">{title}</span>
            {subtitle && <span className="ui-accordion__subtitle">{subtitle}</span>}
          </span>
        </span>

        <span className="glass-orb" aria-hidden="true">
          {open ? <Minus size={18} strokeWidth={2.2} /> : <Plus size={18} strokeWidth={2.2} />}
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={`${id}-trigger`}
        className={`ui-accordion__panel ${open ? 'ui-accordion__panel--open' : ''}`}
      >
        <div className="ui-accordion__panel-inner">
          <div className="glass-panel ui-accordion__content">{children}</div>
        </div>
      </div>
    </div>
  );
}
