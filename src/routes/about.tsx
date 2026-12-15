import { createFileRoute } from "@tanstack/react-router";
import { certificates, education, profile, skillGroups } from "@/data/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About me — Ryan Taswim" }],
  }),
  component: About,
});

function About() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <p className="text-sm text-muted">{profile.place}</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{profile.name}</h1>
      <p className="mt-4 font-serif text-xl italic text-ink">{profile.motto}</p>
      <div className="mt-8 max-w-2xl space-y-4 text-base leading-6">
        <p>
          I am a graphic designer and digital marketer. The work sits in three places I keep
          returning to: book publishing, healthcare, and education. I design for a person who is
          trying to decide something — which book, which clinic, which course — and I would rather
          the page be clear than clever.
        </p>
        <p>
          At Patriots Publishing I led book design, including a National Book Award jacket. At
          Perdana University I redesigned the website, the brand system, and the campaigns that
          fill a classroom. Between those, I have been the only designer for a group of clinics, a
          volunteer for an animal food bank in England, and the person explaining air-conditioner
          repair in a Facebook post.
        </p>
        <p className="text-muted">
          English, C1. Malay, native. I am also on the APEL.A pathway toward an MBA at Perdana
          University.
        </p>
      </div>

      <section className="mt-14 border-t border-line pt-8">
        <h2 className="font-serif text-3xl">What I use</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <dt className="text-sm text-accent">{group.label}</dt>
              <dd className="mt-2 max-w-md text-base leading-6">{group.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14 border-t border-line pt-8">
        <h2 className="font-serif text-3xl">Education</h2>
        <ul className="mt-6 max-w-2xl space-y-4">
          {education.map((item) => (
            <li key={item.title}>
              <p className="font-serif text-xl">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-8 max-w-2xl space-y-2 text-sm leading-6 text-muted">
          {certificates.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
