import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SearchX } from "lucide-react";
import ApplicationCard from "../components/global/ApplicationCard";
import {
  ALL_CATEGORIES,
  applicationCategories,
  applications,
} from "../data/applications";

function ApplicationsPage() {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [query, setQuery] = useState("");
  // Kategori awal dibaca dari URL (?category=...), dengan validasi
  const [category, setCategory] = useState(
    applicationCategories.includes(categoryFromUrl)
      ? categoryFromUrl
      : ALL_CATEGORIES,
  );

  const keyword = query.trim().toLowerCase();

  const filteredApplications = applications.filter((app) => {
    const matchesCategory =
      category === ALL_CATEGORIES || app.category === category;

    const matchesQuery =
      keyword === "" ||
      [app.name, app.description, app.provider, app.category].some((field) =>
        field.toLowerCase().includes(keyword),
      );

    return matchesCategory && matchesQuery;
  });

  const resetFilters = () => {
    setQuery("");
    setCategory(ALL_CATEGORIES);
  };

  return (
    <div>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Applications
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Browse every mini-application in the Public Data Hub ecosystem. Each
          one explores a different public API.
        </p>
      </header>

      {/* Search + filter */}
      <div className="mt-8 space-y-4">
        <div className="relative max-w-md">
          <label htmlFor="application-search" className="sr-only">
            Search applications
          </label>
          <Search
            size={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-faint"
          />
          <input
            id="application-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, provider, or category"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-ink-faint transition-colors focus:border-accent/60 focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {applicationCategories.map((name) => {
            const isActive = name === category;

            return (
              <button
                key={name}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategory(name)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-accent-soft text-accent-text ring-1 ring-inset ring-accent/30"
                    : "border border-line text-ink-muted hover:border-line-strong hover:text-white"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-xs text-ink-faint" aria-live="polite">
        Showing {filteredApplications.length} of {applications.length}{" "}
        applications
      </p>

      {/* Results */}
      {filteredApplications.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredApplications.map((app) => (
            <li key={app.id}>
              <ApplicationCard app={app} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-ink-muted">
            <SearchX size={22} />
          </span>
          <h2 className="mt-4 text-base font-semibold text-white">
            No applications found
          </h2>
          <p className="mt-1 max-w-sm text-sm text-ink-muted">
            Try a different keyword or choose another category.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-white/5"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

export default ApplicationsPage;
