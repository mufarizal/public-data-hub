import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Database, X } from "lucide-react";
import { primaryNavigation } from "../../data/navigation";

function GlobalSidebar({ isOpen, onClose }) {
  // Tutup drawer (mobile/tablet) saat tombol Escape ditekan
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay gelap, hanya muncul di bawah breakpoint lg */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/*
        Saat tertutup di mobile/tablet, sidebar diberi `invisible` agar
        tidak bisa dijangkau keyboard maupun screen reader.
        Di layar lg ke atas sidebar selalu terlihat.
      */}
      <aside
        aria-label="Global sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-surface transition-[transform,visibility] duration-200 ease-out lg:visible lg:translate-x-0 ${
          isOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <NavLink
            to="/dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-accent to-indigo-500 text-white shadow-glow">
              <Database size={18} strokeWidth={2.25} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-white">
                Public Data Hub
              </span>
              <span className="block text-[11px] text-ink-faint">
                Open data, one place
              </span>
            </span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-ink-faint">
            Platform
          </p>

          <ul className="space-y-1">
            {primaryNavigation.map(({ label, to, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent-soft text-accent-text ring-1 ring-inset ring-accent/25"
                        : "text-ink-muted hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-line px-5 py-4">
          <p className="text-xs text-ink-faint">Public Data Hub · v0.1</p>
        </div>
      </aside>
    </>
  );
}

export default GlobalSidebar;
