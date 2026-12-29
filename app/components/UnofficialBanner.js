// Rendered in app/layout.js, so it appears at the top of every page.
export default function UnofficialBanner() {
  return (
    <p
      role="note"
      className="bg-gold px-4 py-2.5 text-center text-base leading-snug text-pitch"
    >
      <strong className="font-bold">UNOFFICIAL FAN SITE</strong>
      {' — '}
      <span className="font-medium">
        Not affiliated with the filmmakers, studios, or rights holders.
      </span>
    </p>
  );
}
