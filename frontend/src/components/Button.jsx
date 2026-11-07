export default function Button({
  href,
  onClick,
  variant = 'primary',
  children,
  className = '',
  ...rest
}) {
  const styles = {
    primary:
      'bg-accent text-on-accent hover:bg-accent-strong border border-transparent',
    secondary:
      'bg-transparent text-text border border-border hover:border-accent hover:text-accent',
  }
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none ${styles[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  )
}
