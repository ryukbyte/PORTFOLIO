export default function GlassPanel({
  as: Component = 'div',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'glass-panel',
    interactive ? 'glass-panel--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
