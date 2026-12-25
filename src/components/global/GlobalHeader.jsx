import { Link, useLocation } from "react-router-dom";
import { ChevronRight, ExternalLink, Menu } from "lucide-react";
import { primaryNavigation } from "../../data/navigation";

const REPOSITORY_URL = "https://github.com/mufarizal/public-data-hub";

function GlobalHeader({ onMenuClick }) {
  const { pathname } = useLocation();

  const currentPage = primaryNavigation.find((item) => item.to === pathname);
  const pageTitle = currentPage ? currentPage.label : "Dashboard";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-line bg-canvas/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="
        -ml-1 rounded-md p-2 text-ink-muted transition-colors hover:bg-white/5 hover:text-white lg:hidden"
        >
          <Menu size={20} />
        </button>

        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-2 text-sm">
            <li className="hidden sm:block">
              <Link
                to="/dashboard"
                className="text-ink-faint transition-colors  hover:text-ink-muted"
              >
                Public Data Hub
              </Link>
            </li>
            <li aria-hidden="true" className="hidden text-ink-faint sm:block">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="truncate font-medium text-white">
              {pageTitle}
            </li>
          </ol>
        </nav>
      </div>

      <a
        href={REPOSITORY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-line-strong hover:bg-white/15 hover:text-white"
      >
        <ExternalLink size={14} />
        <span className="hidden sm:inline">Source code</span>
        <span className="sr-only sm:hidden">Source code</span>
      </a>
    </header>
  );
}

export default GlobalHeader;
