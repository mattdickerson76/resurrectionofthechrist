// Rendered in app/layout.js, so it appears at the top of every page.
export default function UnofficialBanner() {
  return (
    <p
      role="note"
      className="bg-gold px-3 py-2 text-center text-sm font-semibold leading-snug text-pitch sm:py-2.5 sm:text-base"
    >
      <strong className="mr-2 whitespace-nowrap rounded-sm bg-pitch px-2 py-0.5 font-bold tracking-wide text-flame">
        UNOFFICIAL FAN SITE
      </strong>
      <span className="sr-only"> — </span>
      Not affiliated with the filmmakers, studios, or rights holders.
    </p>
  );
}
