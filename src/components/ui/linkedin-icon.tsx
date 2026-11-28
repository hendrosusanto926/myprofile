interface LinkedInIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export function LinkedInIcon({ className, size = 24, width, height, ...props }: LinkedInIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width={width ?? size}
      height={height ?? size}
      className={className}
      {...props}
    >
      <path d="M19 3A3 3 0 0 1 22 6v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14zm-9.25 15.5v-7.2H6.47v7.2h3.28zm-1.64-8.27a1.91 1.91 0 1 0 0-3.82 1.91 1.91 0 0 0 0 3.82zM19.5 18.5v-4.05c0-2.2-.47-4.08-3.04-4.08-1.24 0-2.07.68-2.41 1.32h-.03V10.3h-3.14v8.2h3.27v-4.05c0-1.07.2-2.11 1.53-2.11 1.31 0 1.33 1.23 1.33 2.2v3.96h3.49z" />
    </svg>
  );
}
