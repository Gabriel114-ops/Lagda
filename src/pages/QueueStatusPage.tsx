import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { CalendarClock } from "lucide-react";

import { useQueueBooking } from "@/context/QueueBookingContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function QueueStatusPage() {
  const navigate = useNavigate();
  const { tickets } = useQueueBooking();

  return (
    <div className="space-y-5">
      <section className="pt-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-lagda-blue">
          Tickets
        </p>
        <h1 className="mt-1 text-[26px] font-extrabold leading-tight tracking-tight text-[#0f172a]">
          Queue Status
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">
          Track your Queue Status anytime here at Qpass!
        </p>
      </section>

      {tickets.length === 0 ? (
        <Card className="px-6 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-lagda-blue-soft text-lagda-blue">
            <CalendarClock className="h-6 w-6" />
          </div>
          <p className="mt-4 text-base font-bold text-[#0f172a]">
            No active queue tickets
          </p>
          <p className="mx-auto mt-1 max-w-xs text-xs text-[#64748b]">
            Choose an office on the Home Page to reserve a time slot and get a
            QR code.
          </p>
          <Button
            variant="lagda"
            onClick={() => navigate("/home")}
            className="mt-5 h-10 px-6 text-sm"
          >
            Get a Slot
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.code} className="overflow-hidden p-5 sm:p-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#f1f5f9]">
                <div>
                  <p className="text-[11px] font-medium text-[#64748b]">
                    {ticket.officeName}
                  </p>
                  <p
                    aria-label={`Queue code ${ticket.code}`}
                    className="mt-0.5 text-2xl font-extrabold tracking-[0.06em] text-[#0f172a]"
                  >
                    {ticket.code}
                  </p>
                </div>
                <Badge variant="secondary">Active</Badge>
              </div>

              <div className="flex justify-center py-5">
                <div className="rounded-xl bg-[#f8fafc] p-3 ring-1 ring-[#eef2f6]">
                  <QRCodeSVG
                    value={ticket.qrPayload}
                    size={156}
                    level="M"
                    bgColor="#f8fafc"
                    fgColor="#0f172a"
                  />
                </div>
              </div>

              <dl className="divide-y divide-[#f1f5f9] border-t border-[#f1f5f9] text-[13px]">
                {[
                  ["Date", ticket.dateLabel],
                  ["Scheduled for", ticket.timeSlot],
                  ["Purpose", ticket.purpose],
                  ["Location", ticket.officeName],
                  ["Course", ticket.courseCode],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <dt className="text-xs font-medium text-[#64748b]">
                      {label}
                    </dt>
                    <dd className="text-right font-semibold text-[#0f172a]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    navigate(`/queue-status/${ticket.code}/cancel`)
                  }
                  className="h-11 flex-1 text-sm font-semibold text-[#475569]"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="lagda"
                  onClick={() =>
                    navigate(`/queue-status/${ticket.code}/reschedule`)
                  }
                  className="h-11 flex-[1.4] text-sm font-semibold"
                >
                  Reschedule
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
