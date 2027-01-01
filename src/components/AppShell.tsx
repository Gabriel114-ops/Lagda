import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Bell,
  Box,
  ClipboardList,
  HelpCircle,
  Home,
  LogOut,
  Menu,
  Ticket,
  X,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { useQueueBooking } from "@/context/QueueBookingContext";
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

const BOTTOM_TABS = [
  { label: "Home", to: "/home", icon: Home },
  { label: "Queue", to: "/queue-status", icon: Ticket },
  { label: "Reqs", to: "/requirements", icon: ClipboardList },
  { label: "Help", to: "/help", icon: HelpCircle },
];

export function AppShell() {
  const { user, logout } = useAuth();
  const { tickets } = useQueueBooking();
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
    <div className="flex min-h-dvh flex-col bg-[#f8fafc]">
      {/* Minimal sticky top bar */}
      <header className="sticky top-0 z-30 border-b border-[#eef2f6] bg-white/95 backdrop-blur-md">
        <div className="relative mx-auto flex h-16 max-w-lg items-center justify-between gap-3 px-4">
          {/* Left: Three-line menu button + minimal Lagda logo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setNotifOpen(false);
                setProfileOpen(false);
                setMenuOpen((prev) => !prev);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#0f172a] transition-colors hover:bg-[#f1f5f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue cursor-pointer"
            >
              <Menu className="h-5 w-5 stroke-[2]" />
            </button>

            <NavLink
              to="/home"
              onClick={closeAllPopovers}
              className="flex items-center gap-2 rounded-xl px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lagda-blue text-white shadow-xs">
                <Box className="h-4 w-4 stroke-[2.2]" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-[17px] font-extrabold tracking-tight text-[#0f172a]">
                  Lagda
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-[#64748b]">
                  Queue Smart, Save Time
                </span>
              </div>
            </NavLink>
          </div>

          {/* Right: Student pill + Notification bell */}
          <div className="relative flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setNotifOpen(false);
                setProfileOpen((prev) => !prev);
              }}
              aria-expanded={profileOpen}
              aria-label="Student account menu"
              className="inline-flex h-8 items-center rounded-full bg-lagda-blue-soft px-3 text-[11px] font-semibold text-lagda-blue transition-colors hover:bg-[#dcebff] cursor-pointer"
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
              className="relative flex h-9 w-9 items-center justify-center rounded-xl text-[#0f172a] transition-colors hover:bg-[#f1f5f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue cursor-pointer"
            >
              <Bell className="h-[18px] w-[18px] stroke-[2]" />
              <span
                aria-hidden="true"
                className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-lagda-blue ring-2 ring-white"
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
                <div className="absolute right-0 top-12 z-30 w-56 rounded-2xl border border-[#e8eef5] bg-white p-3 shadow-lg shadow-slate-900/8">
                  <div className="mb-2.5 rounded-xl bg-[#f8fafc] px-3 py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8]">
                      Signed in as
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#0f172a]">
                      ID: {user?.idNumber ?? "Student"}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="h-9 w-full justify-center gap-2 text-xs font-semibold text-[#0f172a]"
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
                <div className="absolute right-0 top-12 z-30 w-72 rounded-2xl border border-[#e8eef5] bg-white p-3 shadow-lg shadow-slate-900/8">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-xs font-bold text-[#0f172a]">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      aria-label="Close notifications"
                      className="rounded-lg p-1 text-[#94a3b8] hover:bg-[#f1f5f9] hover:text-[#0f172a] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {NOTIFICATIONS.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-[#f8fafc] p-3 text-left"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#0f172a]">
                            {item.title}
                          </span>
                          <span className="text-[10px] text-[#94a3b8]">
                            {item.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#64748b]">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Minimal compact dropdown under the three-line button */}
          {menuOpen && (
            <>
              <div
                className="fixed inset-0 top-16 z-20 bg-slate-900/10 backdrop-blur-[1px]"
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
              />
              <nav
                aria-label="Quick menu"
                className="absolute left-3 top-[calc(100%+6px)] z-40 w-52 overflow-hidden rounded-2xl border border-[#e8eef5] bg-white p-1.5 shadow-xl shadow-slate-900/10"
              >
                {MENU_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-lagda-blue-soft font-semibold text-lagda-blue"
                          : "text-[#334155] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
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

      {/* Main page content with bottom space for tab bar */}
      <main className="mx-auto w-full max-w-lg flex-1 px-4 pb-24 pt-5 sm:px-5 sm:pt-6">
        <Outlet />
      </main>

      {/* Minimalist fixed bottom navigation bar inspired by reference */}
      <nav
        aria-label="Bottom navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#eef2f6] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-4 items-center px-2">
          {BOTTOM_TABS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "relative flex h-full flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium transition-colors",
                  isActive
                    ? "text-lagda-blue font-semibold"
                    : "text-[#94a3b8] hover:text-[#475569]"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      "absolute top-0 h-[2.5px] w-8 rounded-full transition-opacity",
                      isActive ? "bg-lagda-blue opacity-100" : "opacity-0"
                    )}
                  />
                  <span className="relative">
                    <Icon className="h-[19px] w-[19px] stroke-[2]" />
                    {to === "/queue-status" && tickets.length > 0 && (
                      <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-lagda-blue px-1 text-[9px] font-bold text-white ring-2 ring-white">
                        {tickets.length}
                      </span>
                    )}
                  </span>
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
