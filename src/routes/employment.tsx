import { createFileRoute, Link } from "@tanstack/react-router";
import { jobs } from "@/data/profile";

export const Route = createFileRoute("/employment")({
  head: () => ({
    meta: [{ title: "Employment history — Ryan Taswim" }],
  }),
  component: Employment,
});

function Employment() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <h1 className="font-serif text-4xl leading-tight md:text-5xl">Employment history</h1>
      <p className="mt-3 max-w-lg text-base leading-6 text-muted">
        From a publishing desk in Kuala Lumpur to a university, with clinics, a charity, and a
        workshop in between.
      </p>
      <ol className="mt-10 border-t border-line">
        {jobs.map((job) => (
          <li key={job.org} className="grid gap-4 border-b border-line py-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-sm leading-6 text-muted">{job.dates}</p>
              <p className="text-sm leading-6">{job.place}</p>
            </div>
            <div className="md:col-span-8">
              <h2 className="font-serif text-2xl leading-tight">{job.org}</h2>
              <p className="mt-1 text-sm text-accent">{job.title}</p>
              <p className="mt-4 max-w-xl text-base leading-6">{job.summary}</p>
              {job.points.length > 0 ? (
                <ul className="mt-4 max-w-xl list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
              {job.work ? (
                <p className="mt-4">
                  <Link
                    to="/works/$slug"
                    params={{ slug: job.work }}
                    className="text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                  >
                    See related work
                  </Link>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
