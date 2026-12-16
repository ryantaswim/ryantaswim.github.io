import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{ title: "Contact me — Ryan Taswim" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio note from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    setSent(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <h1 className="font-serif text-4xl leading-tight md:text-5xl">Contact me</h1>
      <p className="mt-4 max-w-xl text-base leading-6">
        If a full-time seat is not open, I am glad to talk about contract, part-time, or remote
        work.
      </p>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <dl className="space-y-6">
          <div>
            <dt className="text-sm text-muted">Email</dt>
            <dd className="mt-1">
              <a className="text-lg hover:text-accent" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Phone</dt>
            <dd className="mt-1">
              <a className="text-lg hover:text-accent" href={profile.phoneHref}>
                {profile.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">LinkedIn</dt>
            <dd className="mt-1">
              <a
                className="text-lg hover:text-accent"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                {profile.linkedinLabel}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Based in</dt>
            <dd className="mt-1 text-lg">{profile.place}</dd>
          </div>
        </dl>

        <form onSubmit={onSubmit} className="space-y-6">
          <label className="block">
            <span className="text-sm text-muted">Name</span>
            <input
              name="name"
              required
              autoComplete="name"
              className="mt-2 w-full border-b border-line bg-transparent py-3 text-ink outline-none"
            />
          </label>
          <label className="block">
            <span className="text-sm text-muted">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-2 w-full border-b border-line bg-transparent py-3 text-ink outline-none"
            />
          </label>
          <label className="block">
            <span className="text-sm text-muted">Message</span>
            <textarea
              name="message"
              required
              rows={5}
              className="mt-2 w-full resize-y border-b border-line bg-transparent py-3 text-ink outline-none"
            />
          </label>
          <button
            type="submit"
            className="bg-ink px-6 py-3 text-sm text-paper hover:bg-accent"
          >
            Write to me
          </button>
          {sent ? (
            <p className="text-sm leading-6 text-muted">
              Your email app should open with the note ready to send. If it does not, write
              directly to {profile.email}.
            </p>
          ) : null}
        </form>
      </div>
    </main>
  );
}
