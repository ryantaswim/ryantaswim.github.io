import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-3 px-5 py-6 text-sm text-muted md:px-8">
        <p>
          {profile.name}
          <span className="px-2 text-line">/</span>
          {profile.place}
        </p>
        <a className="hover:text-ink" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
    </footer>
  );
}
