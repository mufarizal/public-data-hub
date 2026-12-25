import { useState } from "react";
import { Outlet } from "react-router-dom";
import GlobalHeader from "../components/global/GlobalHeader";
import GlobalSidebar from "../components/global/GlobalSidebar";

function GlobalLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <GlobalSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="lg:pl-64">
        <GlobalHeader onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default GlobalLayout;
