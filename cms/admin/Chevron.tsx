/** The admin's one arrow icon (row links, week navigation). `back` points left. */
export function Chevron({ back = false, className = "tw:shrink-0 tw:opacity-40" }: { back?: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={back ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"} />
    </svg>
  );
}
