import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { WorkFigure } from "@/components/work-figure";
import { getWork, neighbors } from "@/data/works";

export const Route = createFileRoute("/works/$slug")({
  loader: ({ params }) => {
    const work = getWork(params.slug);
    if (!work) throw notFound();
    return work;
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [{ title: `${loaderData.title} — Ryan Taswim` }] : [],
  }),
  notFoundComponent: MissingWork,
  component: WorkPage,
});

function WorkPage() {
  const work = Route.useLoaderData();
  const { prev, next } = neighbors(work.slug);
  const [hero, ...rest] = work.images;

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <p>
        <Link
          to="/"
          className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink"
        >
          Past works
        </Link>
      </p>
      <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">{work.title}</h1>
      <p className="mt-4 text-sm text-muted">
        {work.year}
        <span className="px-2">·</span>
        {work.client}
        <span className="px-2">·</span>
        {work.role}
      </p>
      <p className="mt-8 max-w-2xl font-serif text-xl leading-snug">{work.summary}</p>

      <div className="mt-10">
        <WorkFigure image={hero} />
      </div>

      <div className="mt-12 max-w-2xl space-y-10">
        {work.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-2xl">{section.heading}</h2>
            <div className="mt-3 space-y-4 text-base leading-6">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {rest.length > 0 ? (
        <div className="mt-12 space-y-10">
          {rest.map((image) => (
            <WorkFigure key={image.src} image={image} />
          ))}
        </div>
      ) : null}

      <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-line pt-8 text-sm leading-6">
        <div>
          <dt className="text-muted">Client</dt>
          <dd>{work.client}</dd>
        </div>
        <div>
          <dt className="text-muted">Role</dt>
          <dd>{work.role}</dd>
        </div>
        <div>
          <dt className="text-muted">Year</dt>
          <dd>{work.year}</dd>
        </div>
        <div>
          <dt className="text-muted">Place</dt>
          <dd>{work.place}</dd>
        </div>
      </dl>

      <nav className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2" aria-label="More work">
        {prev ? (
          <Link to="/works/$slug" params={{ slug: prev.slug }} className="group">
            <span className="text-sm text-muted">Previous</span>
            <span className="mt-1 block font-serif text-xl group-hover:text-accent">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to="/works/$slug" params={{ slug: next.slug }} className="group sm:text-right">
            <span className="text-sm text-muted">Next</span>
            <span className="mt-1 block font-serif text-xl group-hover:text-accent">{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </main>
  );
}

function MissingWork() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <h1 className="font-serif text-4xl">This project is not on the site.</h1>
      <p className="mt-4">
        <Link to="/" className="underline decoration-accent underline-offset-4">
          Back to past works
        </Link>
      </p>
    </main>
  );
}
