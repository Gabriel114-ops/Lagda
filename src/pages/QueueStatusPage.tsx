import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { CalendarClock } from "lucide-react";

import { useQueueBooking } from "@/context/QueueBookingContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function QueueStatusPage() {
  const navigate = useNavigate();
  const { tickets } = useQueueBooking();

  return (
    <div className="mx-auto max-w-md space-y-5 pb-12">
      {/* Centered heading matching the mockup */}
      <section className="pb-1 pt-2 text-center sm:pt-3">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-[34px]">
          Queue Status
        </h1>
        <p className="mt-1.5 text-[12px] font-medium text-[#475569] sm:text-[13px]">
          Track your Queue Status anytime here at Qpass!
        </p>
      </section>

      {tickets.length === 0 ? (
        <Card className="rounded-2xl border border-[#e2e8f0] bg-white px-6 py-10 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf6fc] text-lagda-blue">
            <CalendarClock className="h-6 w-6" />
          </div>
          <p className="mt-3 text-base font-bold text-lagda-navy">
            No active queue tickets
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Choose an office on the Home Page to reserve a time slot and get a
            QR code.
          </p>
          <Button
            variant="lagda"
            onClick={() => navigate("/home")}
            className="mt-5 h-10 rounded-xl px-6 text-sm font-semibold"
          >
            Get a Slot
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          {tickets.map((ticket) => (
            <Card
              key={ticket.code}
              className="rounded-2xl border border-[#e2e8f0] bg-white px-6 py-7 shadow-sm sm:px-8"
            >
              {/* Scannable QR code */}
              <div className="flex justify-center">
                <div className="rounded-lg bg-white p-1.5">
                  <QRCodeSVG
                    value={ticket.qrPayload}
                    size={168}
                    level="M"
                    bgColor="#ffffff"
                    fgColor="#000000"
                  />
                </div>
              </div>

              {/* Unique 5-character code */}
              <p
                aria-label={`Queue code ${ticket.code}`}
                className="mt-3 text-center text-[30px] font-extrabold leading-none tracking-[0.06em] text-lagda-navy sm:text-[34px]"
              >
                {ticket.code}
              </p>

              {/* Ticket details */}
              <dl className="mt-5 space-y-1.5 text-[12px] text-[#334155] sm:text-[13px]">
                <div className="flex flex-wrap gap-1.5">
                  <dt className="font-bold text-lagda-navy">Date :</dt>
                  <dd>{ticket.dateLabel}</dd>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <dt className="font-bold text-lagda-navy">Scheduled for :</dt>
                  <dd>{ticket.timeSlot}</dd>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <dt className="font-bold text-lagda-navy">Purpose:</dt>
                  <dd>{ticket.purpose}</dd>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <dt className="font-bold text-lagda-navy">Location:</dt>
                  <dd>{ticket.officeName}</dd>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <dt className="font-bold text-lagda-navy">Course:</dt>
                  <dd>{ticket.courseCode}</dd>
                </div>
              </dl>

              {/* Stacked Reschedule & Cancel buttons */}
              <div className="mt-6 flex flex-col items-center gap-2.5">
                <Button
                  type="button"
                  variant="lagda"
                  onClick={() =>
                    navigate(`/queue-status/${ticket.code}/reschedule`)
                  }
                  className="h-10 w-full max-w-[180px] rounded-xl text-xs font-semibold shadow-sm sm:text-sm"
                >
                  Reschedule
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    navigate(`/queue-status/${ticket.code}/cancel`)
                  }
                  className="h-10 w-full max-w-[180px] rounded-xl border-[#e2e8f0] bg-white text-xs font-semibold text-lagda-blue shadow-xs hover:bg-[#f1f6fc] hover:text-lagda-blue sm:text-sm"
                >
                  Cancel
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
