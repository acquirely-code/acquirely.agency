export const BOOKING_URL = "https://booknow.acquirely.in/#/FRCNA";
export const IMG = "/online-schools/img";

export function BookButton({ className = "" }: { className?: string }) {
  return (
    <a className={`btn ${className}`} href={BOOKING_URL}>
      Book your free audit
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
