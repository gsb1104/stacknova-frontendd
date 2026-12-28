interface StackNovaLogoProps {
  className?: string;
}

export function StackNovaLogo({ className = '' }: StackNovaLogoProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M4 15.5L12 19.5L20 15.5L12 11.5L4 15.5Z" fill="#006A61" />
      <path d="M4 10.5L12 14.5L20 10.5L12 6.5L4 10.5Z" fill="#4F46E5" />
      <path d="M12 2.5L16.5 4.75L12 7L7.5 4.75L12 2.5Z" fill="#3525CD" />
    </svg>
  );
}
