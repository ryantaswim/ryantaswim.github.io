import { createFileRoute, Link } from "@tanstack/react-router";
import { works } from "@/data/works";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Past works — Ryan Taswim" }],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <h1 className="font-serif text-4xl leading-tight md:text-5xl">Past works</h1>
      <p className="mt-3 max-w-md text-base leading-6 text-muted">
        Publishing, universities, health, and brand. Open a thumbnail.
      </p>
      <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
        {works.map((work, index) => (
          <li key={work.slug}>
            <Link
              to="/works/$slug"
              params={{ slug: work.slug }}
              className="group block"
            >
              <img
                src={work.images[0].src}
                alt=""
                width={1400}
                height={788}
                className="aspect-video w-full border border-line object-cover object-top transition-opacity duration-200 group-hover:opacity-80"
              />
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-2xl leading-tight group-hover:text-accent">
                  {work.title}
                </h2>
                <span className="shrink-0 text-sm text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-1 text-sm leading-6 text-muted">
                {work.client}
                <span className="px-2">·</span>
                {work.year}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
