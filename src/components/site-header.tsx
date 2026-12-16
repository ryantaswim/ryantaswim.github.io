import { Link, useRouterState } from "@tanstack/react-router";
import { nav, profile } from "@/data/profile";

function isActive(path: string, to: string) {
  if (to === "/") return path === "/" || path.startsWith("/works/");
  return path === to;
}

export function SiteHeader() {
  const path = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <Link to="/" className="font-serif text-2xl leading-none tracking-tight">
          {profile.name}
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2">
          {nav.map((item) => {
            const active = isActive(path, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "text-sm text-ink underline decoration-accent decoration-1 underline-offset-4"
                    : "text-sm text-muted hover:text-ink"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
