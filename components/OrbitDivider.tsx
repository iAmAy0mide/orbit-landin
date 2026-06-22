export function OrbitDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-10 w-full max-w-6xl overflow-hidden px-6"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M 0 4 Q 600 56 1200 4"
          fill="none"
          stroke="var(--color-hairline)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
