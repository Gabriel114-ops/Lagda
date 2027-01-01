import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Bell, Box, LogOut, Menu, X } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NOTIFICATIONS = [
  {
    id: "n1",
    title: "Lunch Break Notice",
    body: "Offices are unavailable from 1:00 - 2:00PM.",
    time: "Today",
  },
  {
    id: "n2",
    title: "Welcome to Qpass!",
    body: "Select an office on the Home Page to get your queue ticket.",
    time: "Just now",
  },
];

const MENU_ITEMS = [
  { label: "Home", to: "/home" },
  { label: "Help", to: "/help" },
  { label: "Requirements", to: "/requirements" },
  { label: "Queue Status", to: "/queue-status" },
];

export function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const closeAllPopovers = () => {
    setMenuOpen(false);
    setNotifOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    closeAllPopovers();
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f9fc]">
      {/* Top sticky header bar matching the Lagda mobile mockup */}
      <header className="sticky top-0 z-30 border-b border-dashed border-[#c5d4ea] bg-white">
        <div className="relative mx-auto flex h-[68px] max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Hamburger + Cube Logo + Lagda / Queue Smart, Save Time */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setNotifOpen(false);
                setProfileOpen(false);
                setMenuOpen((prev) => !prev);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-lagda-navy transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue cursor-pointer"
            >
              <Menu className="h-6 w-6 stroke-[2]" />
            </button>

            <NavLink
              to="/home"
              onClick={closeAllPopovers}
              className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue"
            >
              <Box className="h-8 w-8 shrink-0 text-[#0d80b8] stroke-[1.75]" />
              <div className="flex flex-col leading-none">
                <span className="text-[22px] font-extrabold tracking-tight text-lagda-navy">
                  Lagda
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-[#6b7280]">
                  Queue Smart, Save Time
                </span>
              </div>
            </NavLink>
          </div>

          {/* Right: Student pill badge + Notification bell */}
          <div className="relative flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setNotifOpen(false);
                setProfileOpen((prev) => !prev);
              }}
              aria-expanded={profileOpen}
              aria-label="Student account menu"
              className="inline-flex items-center rounded-full bg-[#dff3fb] px-3.5 py-1 text-xs font-semibold text-[#007bb5] transition-colors hover:bg-[#cdebf8] cursor-pointer"
            >
              Student
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setProfileOpen(false);
                setNotifOpen((prev) => !prev);
              }}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-lagda-navy transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue cursor-pointer"
            >
              <Bell className="h-5 w-5 stroke-[2]" />
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-lagda-blue"
              />
            </button>

            {/* Student account popover */}
            {profileOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setProfileOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 top-12 z-30 w-56 rounded-2xl border border-border bg-white p-3 shadow-xl shadow-lagda-navy/10">
                  <div className="mb-2.5 rounded-xl bg-[#f4f7fc] px-3 py-2">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      Signed in as
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-lagda-navy">
                      ID: {user?.idNumber ?? "Student"}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full justify-center gap-2 border-border text-lagda-navy hover:bg-lagda-navy hover:text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Log Out
                  </Button>
                </div>
              </>
            )}

            {/* Notifications popover */}
            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setNotifOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 top-12 z-30 w-72 rounded-2xl border border-border bg-white p-3 shadow-xl shadow-lagda-navy/10">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-xs font-bold text-lagda-navy">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      aria-label="Close notifications"
                      className="rounded p-0.5 text-muted-foreground hover:text-lagda-navy cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {NOTIFICATIONS.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-[#f4f7fc] p-2.5 text-left"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-lagda-navy">
                            {item.title}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {item.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Compact dropdown menu under the 3-line button matching screenshot */}
          {menuOpen && (
            <>
              <div
                className="fixed inset-0 top-[68px] z-20"
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
              />
              <nav
                aria-label="Quick menu"
                className="absolute left-0 top-full z-40 w-[210px] rounded-br-2xl border-b border-r border-[#e5edf7] bg-white py-3 shadow-lg shadow-lagda-navy/10"
              >
                {MENU_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "block px-6 py-3 text-[15px] font-medium transition-colors",
                        isActive
                          ? "bg-[#eef6fc] font-semibold text-lagda-blue"
                          : "text-[#2d3a68] hover:bg-[#f4f8fc] hover:text-lagda-navy"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </>
          )}
        </div>
      </header>

      {/* Main page content */}
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
}
