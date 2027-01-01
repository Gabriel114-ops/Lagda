import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Clock,
  FileText,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

import { OFFICES } from "@/data/offices";
import { generateTimeSlotsForDay } from "@/lib/slots";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { Card } from "@/components/ui/card";

function getOfficeIcon(id: string) {
  switch (id) {
    case "clinic":
      return HeartPulse;
    case "registrar":
      return FileText;
    default:
      return ShieldCheck;
  }
}

export function HomePage() {
  const navigate = useNavigate();
  const { startOfficeFlow, tickets } = useQueueBooking();
  const now = new Date();

  const handleSelectOffice = (officeId: string) => {
    startOfficeFlow(officeId);
    navigate(`/office/${officeId}/course`);
  };

  return (
    <div className="space-y-6">
      {/* Minimal clean greeting */}
      <section className="pt-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-lagda-blue">
          Qpass
        </p>
        <h1 className="mt-1 text-[28px] font-extrabold leading-tight tracking-tight text-[#0f172a]">
          Welcome to Qpass!
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">
          An appointment and clearance system
        </p>
      </section>

      {/* Active ticket quick glance card if user has tickets */}
      {tickets.length > 0 && (
        <button
          type="button"
          onClick={() => navigate("/queue-status")}
          className="flex w-full items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#0b74e5] to-[#0058cc] px-4 py-3.5 text-left text-white shadow-[0_10px_24px_-10px_rgba(11,116,229,0.55)] transition-transform active:scale-[0.99] cursor-pointer"
        >
          <div>
            <p className="text-[11px] font-medium text-white/80">
              Active Queue Ticket
            </p>
            <p className="mt-0.5 text-sm font-bold tracking-wide">
              {tickets[0].code} · {tickets[0].officeName}
            </p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
            <ChevronRight className="h-4 w-4" />
          </span>
        </button>
      )}

      {/* Office selection list */}
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-bold tracking-tight text-[#0f172a]">
            Home Page
          </h2>
          <p className="mt-0.5 text-xs text-[#64748b]">
            What brings you here today?
          </p>
        </div>

        <div className="space-y-3">
          {OFFICES.map((office) => {
            const Icon = getOfficeIcon(office.id);
            const todayCount = generateTimeSlotsForDay(
              office.id,
              "today",
              now
            ).length;
            const tomorrowCount = generateTimeSlotsForDay(
              office.id,
              "tomorrow",
              now
            ).length;
            const availabilityText =
              todayCount > 0
                ? `${todayCount} times today`
                : `${tomorrowCount} times tomorrow`;

            return (
              <button
                key={office.id}
                type="button"
                onClick={() => handleSelectOffice(office.id)}
                className="group w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue focus-visible:ring-offset-2 cursor-pointer"
              >
                <Card className="flex items-center gap-4 p-4 transition-all duration-150 group-hover:border-lagda-blue/35 group-hover:shadow-[0_6px_20px_-10px_rgba(11,116,229,0.28)] group-active:scale-[0.99]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lagda-blue-soft text-lagda-blue transition-colors group-hover:bg-lagda-blue group-hover:text-white">
                    <Icon className="h-5 w-5 stroke-[2]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] font-bold tracking-tight text-[#0f172a]">
                      {office.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-medium text-[#64748b]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#94a3b8]" />
                        {office.unavailableLabel}
                      </span>
                      <span className="text-lagda-blue font-semibold">
                        {availabilityText}
                      </span>
                    </div>
                  </div>

                  <ChevronRight className="h-4 w-4 shrink-0 text-[#cbd5e1] transition-transform group-hover:translate-x-0.5 group-hover:text-lagda-blue" />
                </Card>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
