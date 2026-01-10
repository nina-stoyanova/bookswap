import { Link, Outlet, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

function NavButton({ to, label }: { to: string; label: string }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Button asChild variant={isActive ? "default" : "ghost"}>
      <Link to={to}>{label}</Link>
    </Button>
  );
}

export default function AppLayout() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
          <Link to="/" className="text-lg font-bold">
            BookSwap
          </Link>

          <nav className="flex items-center gap-2">
            <NavButton to="/" label="Feed" />
            <NavButton to="/profile" label="Profile" />
            <NavButton to="/demo" label="Demo" />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
