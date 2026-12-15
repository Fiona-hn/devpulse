type PulseIconProps = {
  className?: string;
};

export default function PulseIcon({ className }: PulseIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2.5 12h4l2.1-5.6 4.2 11.2 2.1-5.6h6.6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
