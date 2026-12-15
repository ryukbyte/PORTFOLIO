export default function GlassPill({
  as: Component = 'div',
  deep = false,
  className = '',
  children,
  ...props
}) {
  const classes = ['glass-pill', deep ? 'glass-pill--deep' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
