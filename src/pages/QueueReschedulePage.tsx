import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Check, Clock, Users } from "lucide-react";

import { OFFICES, type TimeSlot } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function QueueReschedulePage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { tickets, getRemainingSlots, rescheduleTicket } = useQueueBooking();

  const ticket = tickets.find((item) => item.code === code);
  const office = OFFICES.find((item) => item.id === ticket?.officeId);

  const initialSlot =
    office?.timeSlots.find(
      (slot) => slot.id === ticket?.slotId || slot.label === ticket?.timeSlot
    ) ?? null;

  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(initialSlot);
  const [error, setError] = useState<string | null>(null);

  if (!ticket || !office) {
    return <Navigate to="/queue-status" replace />;
  }

  const handleConfirm = () => {
    if (!selectedSlot) {
      setError("Please select a time slot before confirming.");
      return;
    }

    const isCurrent =
      selectedSlot.id === ticket.slotId ||
      selectedSlot.label === ticket.timeSlot;
    const remaining = getRemainingSlots(office.id, selectedSlot);

    if (!isCurrent && remaining <= 0) {
      setError("This time slot is full. Please choose another slot.");
      return;
    }

    rescheduleTicket(ticket.code, selectedSlot);
    navigate("/queue-status", { replace: true });
  };

  return (
    <div className="space-y-4">
      <QpassHeader />

      <p className="text-xs font-medium text-[#64748b]">
        Choose your time slot for{" "}
        <strong className="font-bold text-[#0f172a]">{office.name}</strong> :
      </p>

      <div className="space-y-2.5" role="radiogroup" aria-label="Available time slots">
        {office.timeSlots.map((slot) => {
          const remaining = getRemainingSlots(office.id, slot);
          const selected = selectedSlot?.id === slot.id;
          const isCurrent =
            slot.id === ticket.slotId || slot.label === ticket.timeSlot;
          const full = !isCurrent && remaining <= 0;

          return (
            <button
              key={slot.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={full}
              onClick={() => {
                setSelectedSlot(slot);
                setError(null);
              }}
              className="w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <Card
                className={cn(
                  "flex items-center justify-between gap-3 px-4 py-3.5 transition-all",
                  selected
                    ? "border-lagda-blue bg-lagda-blue-soft/60 ring-1 ring-lagda-blue"
                    : "hover:border-lagda-blue/35 hover:bg-[#fcfdff]"
                )}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                      selected
                        ? "bg-lagda-blue text-white"
                        : "bg-[#f1f5f9] text-[#475569]"
                    )}
                  >
                    <Clock className="h-4 w-4 stroke-[2.2]" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                        {slot.label}
                      </p>
                      {isCurrent && <Badge variant="secondary">Current</Badge>}
                    </div>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-lagda-blue">
                      <Users className="h-3 w-3" />
                      {full
                        ? "No slots left"
                        : `${remaining} available slots left`}
                    </p>
                  </div>
                </div>

                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                    selected
                      ? "border-lagda-blue bg-lagda-blue text-white"
                      : "border-[#cbd5e1] bg-white"
                  )}
                >
                  {selected && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
              </Card>
            </button>
          );
        })}
      </div>

      <QpassActionRow
        onBack={() => navigate("/queue-status")}
        onConfirm={handleConfirm}
        helperText='Click "Confirm" to proceed'
        error={error}
      />
    </div>
  );
}
