// Rendered in app/layout.js, so it appears at the top of every page.
export default function UnofficialBanner() {
  return (
    <p
      role="note"
      className="bg-gold px-3 py-2 text-center text-sm sm:px-4 sm:py-2.5 sm:text-base leading-snug text-pitch"
    >
      <strong className="font-bold">UNOFFICIAL FAN SITE</strong>
      {' — '}
      <span className="font-semibold">
        Not affiliated with the filmmakers, studios, or rights holders.
      </span>
    </p>
  );
}
