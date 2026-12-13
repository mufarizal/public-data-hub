function App() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white flex items-center justify-center p-6">
      <div className="max-w-lg text-center">
        <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-violet-400">
          PUBLIC DATA HUB
        </div>

        <h1 className="text-4xl font-bold tracking-tight">
          Project Setup Complete
        </h1>

        <p className="mt-4 text-zinc-400">
          React, Vite, and Tailwind CSS are ready.
        </p>

        <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-zinc-400">System Status</p>
          <p className="mt-2 text-lg font-semibold text-emerald-400">
            All Systems Operational
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
