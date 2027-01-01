import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Check, Clock, Users } from "lucide-react";

import { OFFICES } from "@/data/offices";
import { useAuth } from "@/context/AuthContext";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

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

      <p className="text-xs font-medium text-[#64748b]">
        Choose your time slot for{" "}
        <strong className="font-bold text-[#0f172a]">{office.name}</strong> :
      </p>

      <div className="space-y-2.5" role="radiogroup" aria-label="Available time slots">
        {office.timeSlots.map((slot) => {
          const remaining = getRemainingSlots(office.id, slot);
          const selected = draft.selectedSlot?.id === slot.id;
          const full = remaining <= 0;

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
                    <p className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                      {slot.label}
                    </p>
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
        onBack={() => navigate(`/office/${office.id}/requirements`)}
        onConfirm={handleConfirm}
        helperText='Click "Confirm" to proceed'
        error={error}
      />
    </div>
  );
}
