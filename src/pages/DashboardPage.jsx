import { Link } from "react-router-dom";
import { ArrowRight, Boxes, CircleCheck, Clock, Database } from "lucide-react";
import ApplicationCard from "../components/global/ApplicationCard";
import StatCard from "../components/ui/StatCard";
import {
  ALL_CATEGORIES,
  applicationCategories,
  applications,
} from "../data/applications";

/* ---------- Data turunan (dihitung dari metadata aplikasi) ---------- */

const FEATURED_IDS = ["weather", "indonesia-earthquake", "developer"];

const featuredApplications = FEATURED_IDS.map((id) =>
  applications.find((app) => app.id === id),
).filter(Boolean);

const totalCount = applications.length;
const availableCount = applications.filter(
  (app) => app.status === "available",
).length;
const plannedCount = applications.filter(
  (app) => app.status === "planned",
).length;
const providerCount = new Set(applications.map((app) => app.provider)).size;

const categorySummaries = applicationCategories
  .filter((name) => name !== ALL_CATEGORIES)
  .map((name) => {
    const items = applications.filter((app) => app.category === name);

    return {
      name,
      count: items.length,
      // Ikon dan warna kategori diambil dari aplikasi pertama di kategori tsb
      icon: items[0].icon,
      accent: items[0].accent,
      providers: items.map((app) => app.provider),
    };
  });

const categoryCount = categorySummaries.length;

const stats = [
  {
    label: "Applications",
    value: totalCount,
    hint: `Across ${categoryCount} categories`,
    icon: Boxes,
  },
  {
    label: "Available now",
    value: availableCount,
    hint:
      availableCount === 0
        ? "No application released yet"
        : `${Math.round((availableCount / totalCount) * 100)}% of the catalog`,
    icon: CircleCheck,
  },
  {
    label: "Planned",
    value: plannedCount,
    hint: "On the development roadmap",
    icon: Clock,
  },
  {
    label: "Data providers",
    value: providerCount,
    hint: "Public APIs in the catalog",
    icon: Database,
  },
];

/* ---------- Komponen lokal ---------- */

function SectionHeader({ title, description, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-white">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-ink-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

/* ---------- Halaman ---------- */

function DashboardPage() {
  return (
    <div className="space-y-12">
      {/* Welcome */}
      <section
        aria-labelledby="welcome-title"
        className="relative overflow-hidden rounded-2xl border border-line bg-linear-to-br from-accent/15 via-surface to-surface p-6 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
        />

        <div className="relative max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-accent-text uppercase">
            Welcome
          </p>
          <h1
            id="welcome-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Explore the world through public data.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Public Data Hub brings multiple public APIs into one ecosystem of
            mini-applications. Each application has its own interface and
            experience, built around a different kind of data.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              to="/applications"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
            >
              Browse applications
              <ArrowRight size={16} />
            </Link>
            <p className="text-sm text-ink-faint">
              {availableCount} of {totalCount} applications available
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section aria-labelledby="overview-title" className="space-y-4">
        <h2 id="overview-title" className="sr-only">
          Platform overview
        </h2>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <li key={stat.label}>
              <StatCard {...stat} />
            </li>
          ))}
        </ul>
      </section>

      {/* Featured applications */}
      <section aria-labelledby="featured-title" className="space-y-4">
        <SectionHeader
          title={<span id="featured-title">Featured applications</span>}
          description="A first look at what is coming to the platform."
          action={
            <Link
              to="/applications"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text transition-colors hover:text-white"
            >
              View all
              <ArrowRight size={14} />
            </Link>
          }
        />

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredApplications.map((app) => (
            <li key={app.id}>
              <ApplicationCard app={app} />
            </li>
          ))}
        </ul>
      </section>

      {/* Discovery */}
      <section aria-labelledby="discovery-title" className="space-y-4">
        <SectionHeader
          title={<span id="discovery-title">Discover by category</span>}
          description="Jump straight to the kind of data you want to explore."
        />

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categorySummaries.map((category) => {
            const Icon = category.icon;

            return (
              <li key={category.name}>
                <Link
                  to={`/applications?category=${encodeURIComponent(category.name)}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40 hover:bg-surface-raised"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        color: category.accent,
                        backgroundColor: `${category.accent}1a`,
                      }}
                    >
                      <Icon size={22} />
                    </span>
                    <ArrowRight
                      size={16}
                      className="mt-1 text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:text-accent-text"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {category.count}{" "}
                    {category.count === 1 ? "application" : "applications"}
                  </p>
                  <p className="mt-4 border-t border-line pt-3 text-xs text-ink-faint">
                    {category.providers.join(" · ")}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

export default DashboardPage;
