import type { Metadata } from "next";

const categories = [
  { number: "01", title: "History", description: "Timelines, events, and the forces that shape a setting." },
  { number: "02", title: "Civilisations", description: "Cultures, languages, social structures, and everyday life." },
  { number: "03", title: "Factions", description: "Groups, institutions, politics, and competing perspectives." },
  { number: "04", title: "Characters", description: "People whose choices reveal a world from within." },
  { number: "05", title: "Locations", description: "Places, landscapes, and the stories attached to them." },
  { number: "06", title: "Lore archive", description: "Connected reference material for worlds and related games." },
];

const practices = [
  "Constructed languages informed by Irish, Welsh, and Old English",
  "Phonology, grammar, etymologies, and language history",
  "The Rilbe alphabetic writing system, inspired by Tengwar, Devanagari, Hangeul, and Ogham",
  "Lore across history, politics, demographics, geography, and cultures",
];

export const metadata: Metadata = {
  title: "Worldbuilding | Abia Herlianto",
  description: "Worldbuilding, fictional languages, lore, and narrative design by Abia Herlianto.",
};

export default function WorldsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:pb-28 lg:pt-36">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">03 / Worldbuilding</p>
        <h1 className="mt-7 max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl">Building worlds with history, language, and purpose.</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">Worldbuilding is a creative practice in its own right: shaping cultures, histories, languages, and places that can support stories and interactive experiences.</p>
        <a className="mt-10 inline-block rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas" href="#featured-world">View documented work</a>
      </section>

      <section aria-labelledby="featured-heading" className="border-y border-rule bg-surface" id="featured-world">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_2fr] lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Featured work</p>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.04em]" id="featured-heading">A fictional fantasy world</h2>
          </div>
          <article className="border-l border-rule pl-6 sm:pl-8">
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
              <span>Artbook</span>
              <span>Fictional game setting</span>
            </div>
            <h3 className="mt-8 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em]">Trilliantieon: Artbook for a Fictional Fantasy Game</h3>
            <p className="mt-3 text-sm font-medium leading-6 text-ink">Team Leader, Lore and Story Writer, Artist</p>
            <p className="mt-5 max-w-2xl leading-7 text-muted">For Trilliantieon, Abia created several languages for the game world and developed its lore and worldbuilding across history, politics, demographics, geography, and cultures. The project also includes Rilbe, an original alphabetic writing system.</p>
            <a className="mt-7 inline-block border-b border-accent pb-1 text-sm font-medium text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" href="https://tinyurl.com/um49u4r" rel="noreferrer" target="_blank">View the artbook <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section aria-labelledby="practice-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Creative practice</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.045em] sm:text-4xl" id="practice-heading">Details that make a world feel lived in.</h2>
          </div>
          <ul className="border-t border-rule">
            {practices.map((practice, index) => (
              <li className="grid grid-cols-[2rem_1fr] gap-4 border-b border-rule py-5 text-sm leading-6 sm:grid-cols-[3rem_1fr] sm:text-base" key={practice}>
                <span className="font-mono text-xs tracking-[0.12em] text-accent">0{index + 1}</span>
                <span className="text-muted">{practice}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="archive-heading" className="border-y border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">World collection</p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.045em] sm:text-4xl" id="archive-heading">An archive in progress.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">Individual worlds and lore entries will appear here once their content is ready to share.</p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <article className="bg-surface p-6 sm:p-7" key={category.title}>
                <p className="font-mono text-xs tracking-[0.14em] text-accent">{category.number}</p>
                <h3 className="mt-12 text-xl font-medium tracking-[-0.035em]">{category.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{category.description}</p>
                <p className="mt-7 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted">Coming soon</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="border border-rule p-7 sm:flex sm:items-end sm:justify-between sm:gap-8 sm:p-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Conversation</p>
            <h2 className="mt-3 max-w-xl text-2xl font-medium tracking-[-0.04em] sm:text-3xl">Interested in worlds, language, or narrative design?</h2>
          </div>
          <a className="mt-6 inline-block rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:mt-0" href="mailto:abiaherlianto+1@gmail.com">Get in touch</a>
        </div>
      </section>
    </>
  );
}
