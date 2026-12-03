import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">

      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
}
