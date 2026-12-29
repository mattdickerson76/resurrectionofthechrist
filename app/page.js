const sections = [
  {
    title: 'News',
    text: 'Fan-written updates, with links to the original sources.',
  },
  {
    title: 'Discussion',
    text: 'Thoughts, questions and reflections from fellow fans.',
  },
  {
    title: 'Background',
    text: 'Notes on the history and scripture behind the story.',
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <p className="border-b border-dawn/20 bg-dawn/10 px-4 py-3 text-center text-sm text-dawn">
        This is an unofficial fan site. It is not the official website.
      </p>

      <main className="flex-1">
        <section className="hero-glow border-b border-white/10 px-6 py-24 text-center sm:py-36">
          <h1 className="mx-auto max-w-4xl">
            <span className="block text-balance font-display text-4xl leading-tight text-stone-50 sm:text-6xl">
              Resurrection of the Christ
            </span>
            <span className="sr-only"> - </span>
            <span className="mt-5 block text-lg text-dawn sm:text-2xl">
              Unofficial Fan Site
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-stone-300 sm:text-lg">
            A place made by fans, for fans, to follow along and share what the
            story means to them.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#explore"
              className="w-full rounded-full bg-dawn px-7 py-3 font-medium text-night transition-colors hover:bg-amber-200 sm:w-auto"
            >
              Explore the site
            </a>
            <a
              href="#disclaimer"
              className="w-full rounded-full border border-white/20 px-7 py-3 font-medium text-stone-100 transition-colors hover:border-white/50 sm:w-auto"
            >
              Read the disclaimer
            </a>
          </div>
        </section>

        <section id="explore" className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="font-display text-3xl text-stone-50">Coming soon</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {sections.map((section) => (
              <div key={section.title} className="border-t border-white/15 pt-5">
                <h3 className="text-lg font-semibold text-stone-100">
                  {section.title}
                </h3>
                <p className="mt-2 leading-relaxed text-stone-400">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="disclaimer" className="mx-auto max-w-5xl px-6 pb-20">
          <div className="rounded-2xl border border-dawn/30 bg-dawn/5 p-6 sm:p-10">
            <h2 className="font-display text-2xl text-dawn">Disclaimer</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-stone-300">
              <strong className="text-stone-50">
                This is not the official site.
              </strong>{' '}
              It is an independent project created by fans. It is not affiliated
              with, endorsed by, or sponsored by the filmmakers, studios,
              distributors, or any other rights holders. All related titles,
              trademarks, and copyrights belong to their respective owners.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-stone-400">
        Resurrection of the Christ - Unofficial Fan Site. Not affiliated with
        the official production.
      </footer>
    </div>
  );
}
