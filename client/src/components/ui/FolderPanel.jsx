import './uiPrimitives.css';

export default function FolderPanel({
  title,
  headerRight,
  className = '',
  children,
  ...props
}) {
  const classes = ['glass-folder', className].filter(Boolean).join(' ');

  return (
    <section className={classes} {...props}>
      <div className="glass-folder__tab">{title}</div>
      {headerRight && <div className="ui-folder-header">{headerRight}</div>}
      {children}
    </section>
  );
}
