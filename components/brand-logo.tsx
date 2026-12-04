type BrandLogoProps = {
  className?: string;
  size?: number;
};

/** TD monogram — warm titanium mark for Twinkling · Разработка. */
export function BrandLogo({ className = "", size = 24 }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      width={size}
      height={size}
      className={`shrink-0 ${className}`.trim()}
      aria-hidden
    >
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7"
        fill="#F2EFEA"
        stroke="#D6CEC5"
        strokeWidth="1"
      />
      <path fill="#090909" d="M4 5H28V10H14V27H9V10H4V5Z" />
      <path
        fill="#6E6056"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 12H20.5A7.5 7.5 0 0 1 20.5 27H16V12ZM19.5 15.5V23.5H20.5A4 4 0 0 0 20.5 15.5H19.5Z"
      />
    </svg>
  );
}
