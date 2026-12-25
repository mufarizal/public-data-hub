const STATUS_STYLE = {
  available: {
    label: "Available",
    badge:
      "bg-status-available/10 text-status-available ring-status-available/25",
    dot: "bg-status-available",
  },
  planned: {
    label: "Planned",
    badge: "bg-status-planned/10 text-status-planned ring-status-planned/25",
    dot: "bg-status-planned",
  },
};

function StatusBadge({ status }) {
  const config = STATUS_STYLE[status] ?? STATUS_STYLE.planned;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${config.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}

export default StatusBadge;
