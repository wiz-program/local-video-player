import { Link, Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-red-500 selection:text-white">
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-black tracking-wider bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent flex items-center gap-2"
          >
            LOCAL CINEMA 📽️
          </Link>
          <span className="text-xs text-zinc-500 font-mono px-2 py-1 bg-zinc-900 rounded border border-zinc-800">
            LOCAL SERVER ACTIVE
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
