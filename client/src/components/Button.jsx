const styles = {
  primary: 'bg-teal text-white hover:bg-teal-dark',
  light: 'bg-white text-deep hover:bg-mist',
  outline: 'border border-field bg-white hover:bg-mist',
};

// `as` lets a link look like a button: <Button as={Link} to="/signup">
export default function Button({ as: Tag = 'button', variant = 'primary', className = '', ...props }) {
  return (
    <Tag
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-semibold whitespace-nowrap disabled:opacity-60 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}