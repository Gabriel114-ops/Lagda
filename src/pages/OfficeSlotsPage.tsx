import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import { OFFICES } from "@/data/offices";
import { useAuth } from "@/context/AuthContext";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { SlotPicker } from "@/components/SlotPicker";

export function OfficeSlotsPage() {
  const { officeId } = useParams<{ officeId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { draft, setSelectedSlot, getRemainingSlots, confirmTicket } =
    useQueueBooking();

  const [error, setError] = useState<string | null>(null);

  const office = OFFICES.find((item) => item.id === officeId);

  if (!office) {
    return <Navigate to="/home" replace />;
  }

  if (!draft.course) {
    return <Navigate to={`/office/${office.id}/course`} replace />;
  }

  if (!draft.purpose) {
    return <Navigate to={`/office/${office.id}/purpose`} replace />;
  }

  const handleConfirm = () => {
    if (!draft.selectedSlot) {
      setError("Please select a time slot before confirming.");
      return;
    }

    const remaining = getRemainingSlots(office.id, draft.selectedSlot);
    if (remaining <= 0) {
      setError("This time slot is full. Please choose another slot.");
      return;
    }

    const ticket = confirmTicket({
      officeId: office.id,
      officeName: office.name,
      studentId: user?.idNumber ?? "Student",
    });

    if (!ticket) {
      setError("Unable to generate ticket. Please try again.");
      return;
    }

    setError(null);
    navigate(`/office/${office.id}/ticket`);
  };

  return (
    <div className="space-y-4">
      <QpassHeader step={4} totalSteps={4} />

      <SlotPicker
        officeId={office.id}
        officeName={office.name}
        selectedSlot={draft.selectedSlot}
        onSelectSlot={(slot) => {
          setSelectedSlot(slot);
          if (error) setError(null);
        }}
        getRemainingSlots={getRemainingSlots}
      />

      <QpassActionRow
        onBack={() => navigate(`/office/${office.id}/requirements`)}
        onConfirm={handleConfirm}
        helperText='Click "Confirm" to proceed'
        error={error}
      />
    </div>
  );
}
