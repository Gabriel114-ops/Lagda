import { useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import { OFFICES } from "@/data/offices";
import {
  generateTimeSlotsForDay,
  getSlotDayFromDateKey,
  type DynamicTimeSlot,
} from "@/lib/slots";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { SlotPicker } from "@/components/SlotPicker";

export function QueueReschedulePage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { tickets, getRemainingSlots, rescheduleTicket } = useQueueBooking();

  const ticket = tickets.find((item) => item.code === code);
  const office = OFFICES.find((item) => item.id === ticket?.officeId);

  const initialDay = useMemo(() => {
    if (!ticket) return "today" as const;
    return getSlotDayFromDateKey(ticket.dateKey);
  }, [ticket]);

  const initialSlot = useMemo<DynamicTimeSlot | null>(() => {
    if (!ticket || !office) return null;
    const daySlots = generateTimeSlotsForDay(office.id, initialDay);
    return (
      daySlots.find(
        (slot) => slot.id === ticket.slotId || slot.label === ticket.timeSlot
      ) ?? null
    );
  }, [ticket, office, initialDay]);

  const [selectedSlot, setSelectedSlot] = useState<DynamicTimeSlot | null>(
    initialSlot
  );
  const [error, setError] = useState<string | null>(null);

  if (!ticket || !office) {
    return <Navigate to="/queue-status" replace />;
  }

  const handleConfirm = () => {
    if (!selectedSlot) {
      setError("Please select a time slot before confirming.");
      return;
    }

    const isCurrent = selectedSlot.id === ticket.slotId;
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

      <SlotPicker
        officeId={office.id}
        officeName={office.name}
        selectedSlot={selectedSlot}
        onSelectSlot={(slot) => {
          setSelectedSlot(slot);
          if (error) setError(null);
        }}
        getRemainingSlots={getRemainingSlots}
        initialDay={initialDay}
        currentSlotId={ticket.slotId}
      />

      <QpassActionRow
        onBack={() => navigate("/queue-status")}
        onConfirm={handleConfirm}
        helperText='Click "Confirm" to proceed'
        error={error}
      />
    </div>
  );
}
