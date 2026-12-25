import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import StatusBadge from "../ui/StatusBadge";

const BASE_CLASS =
  "flex h-full flex-col rounded-2xl border border-line bg-surface p-5";

function ApplicationCard({ app }) {
  const Icon = app.icon;
  const isAvailable = app.status === "available" && Boolean(app.path);

  const content = (
    <>
      <div className="flex items-center justify-between gap-3 ">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ color: app.accent, backgroundColor: `${app.accent}1a` }}
        >
          <Icon size={22} />
        </span>
        <StatusBadge status={app.status} />
      </div>

      <h3 className="mt-5 flex items-center gap-1.5 text-base font-semibold tracking-tight text-white">
        {app.name}{" "}
        {isAvailable && (
          <ArrowUpRight
            size={16}
            className="text-ink-faint transition-colors group-hover:text-accent-text"
          />
        )}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
        {app.description}
      </p>

      <dl className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs">
        <div className="min-w-0">
          <dt className="text-ink-faint">Data Provider</dt>
          <dd className="mt-0.5 truncate font-medium text-ink">
            {app.provider}
          </dd>
        </div>
        <div className="min-w-0 text-right">
          <dt className="text-ink-faint">Category</dt>
          <dd className="mt-0.5 truncate font-medium text-ink">
            {app.category}
          </dd>
        </div>
      </dl>
    </>
  );

  if (!isAvailable) {
    return <article className={BASE_CLASS}>{content}</article>;
  }

  return (
    <Link
      to={app.path}
      className={`${BASE_CLASS} group transition-colors hover:border-accent/40 hover:bg-surface-raised`}
    >
      {content}
    </Link>
  );
}

export default ApplicationCard;
