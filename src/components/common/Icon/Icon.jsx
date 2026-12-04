import styles from "./Icon.module.css";

const iconPaths = {
  camera: (
    <>
      <rect x="4" y="2" width="16" height="17" rx="2" />
      <circle cx="12" cy="10" r="4" />
      <path d="M12 19v3M5 22h14M9 16h6" />
    </>
  ),

  shield: <path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5L12 2Z" />,

  sensor: (
    <>
      <rect x="7" y="2" width="10" height="7" rx="1.5" />
      <path d="M10 5.5h.01M14 5.5h.01" />
      <path d="M8 12a6 6 0 0 0 8 0" />
      <path d="M4.5 15.5a11 11 0 0 0 15 0" />
      <path d="M1.5 19a16 16 0 0 0 21 0" />
    </>
  ),

  protection: (
    <>
      <path d="m8 4 4-3 4 3" />
      <circle cx="5" cy="8" r="2" />
      <circle cx="12" cy="8" r="2" />
      <circle cx="19" cy="8" r="2" />
      <circle cx="5" cy="14" r="2" />
      <circle cx="12" cy="14" r="2" />
      <circle cx="19" cy="14" r="2" />
      <circle cx="5" cy="20" r="2" />
      <circle cx="12" cy="20" r="2" />
      <circle cx="19" cy="20" r="2" />
    </>
  ),

  shipping: (
    <>
      <path d="M3 5h12v13H8M15 9h4l3 4v5h-3" />
      <path d="M1 9h8M1 13h6M1 17h3" />
      <circle cx="6" cy="19" r="2.5" />
      <circle cx="17" cy="19" r="2.5" />
    </>
  ),

  "chevron-down": (
    <path d="m5 9 7 8 7-8H5Z" fill="currentColor" stroke="none" />
  ),

  "chevron-up": <path d="m5 15 7-8 7 8H5Z" fill="currentColor" stroke="none" />,

  check: <path d="m5 12 4 4L19 6" />,
};

export default function Icon({ name, size = 24, className = "" }) {
  const paths = iconPaths[name];

  if (!paths) {
    return null;
  }

  return (
    <svg
      className={`${styles.icon} ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths}
    </svg>
  );
}
