import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, CalendarClock } from "lucide-react";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassHeader } from "@/components/QpassFlowParts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function QueueStatusPage() {
  const navigate = useNavigate();
  const { tickets, getRemainingSlots } = useQueueBooking();

  return (
    <div className="mx-auto max-w-md space-y-5 pb-10">
      <QpassHeader />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-lagda-navy sm:text-2xl">
            Queue Status
          </h2>
          <p className="mt-0.5 text-[13px] font-medium text-[#475569]">
            Your booked tickets & slot availability
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate("/home")}
          className="gap-1.5 border-[#e2e8f0] bg-white text-lagda-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Home
        </Button>
      </div>

      {/* Saved QR tickets */}
      {tickets.length === 0 ? (
        <Card className="rounded-xl border border-[#e2e8f0] bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf6fc] text-lagda-blue">
            <CalendarClock className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-bold text-lagda-navy">
            No active queue tickets
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Choose an office on the Home Page to reserve a time slot and get a
            QR code.
          </p>
          <Button
            variant="lagda"
            size="sm"
            onClick={() => navigate("/home")}
            className="mt-4 rounded-xl"
          >
            Get a Slot
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <Card
              key={ticket.code}
              className="flex items-center gap-4 rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-sm"
            >
              <div className="shrink-0 rounded-lg border border-[#eef2f6] bg-white p-1.5">
                <QRCodeSVG
                  value={ticket.qrPayload}
                  size={68}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#000000"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-extrabold tracking-wider text-lagda-navy">
                    {ticket.code}
                  </span>
                  <Badge variant="secondary" className="text-[10px]">
                    Active
                  </Badge>
                </div>
                <p className="truncate text-xs font-semibold text-[#334155]">
                  {ticket.officeName}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {ticket.timeSlot} · {ticket.courseCode}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {ticket.purpose}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Office slot overview */}
      <section className="space-y-2.5 pt-2">
        <h3 className="text-sm font-extrabold text-lagda-navy">
          Available Slots Today
        </h3>
        {OFFICES.map((office) => {
          const totalLeft = office.timeSlots.reduce(
            (sum, slot) => sum + getRemainingSlots(office.id, slot),
            0
          );
          return (
            <Card
              key={office.id}
              className="flex items-center justify-between rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 shadow-xs"
            >
              <div>
                <p className="text-sm font-bold text-lagda-navy">
                  {office.name}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {office.unavailableLabel}
                </p>
              </div>
              <span className="rounded-full bg-[#dff3fb] px-2.5 py-1 text-[11px] font-semibold text-lagda-blue">
                {totalLeft} left
              </span>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
