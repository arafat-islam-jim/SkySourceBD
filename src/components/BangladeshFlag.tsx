export function BangladeshFlag({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 12"
      className={`rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)] ${className}`}
      aria-label="Bangladesh flag"
    >
      <rect width="20" height="12" fill="#006A4E" />
      <circle cx="9" cy="6" r="3.6" fill="#F42A41" />
    </svg>
  );
}
