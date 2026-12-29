import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import { OFFICES } from "@/data/offices";
import { useAuth } from "@/context/AuthContext";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function ClockFilledIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm.75 5.25a.75.75 0 0 0-1.5 0v4.8c0 .2.08.39.22.53l3.1 3.1a.75.75 0 1 0 1.06-1.06l-2.88-2.88V7.5Z" />
    </svg>
  );
}

function SlotUserIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="8" r="3.75" />
      <path d="M5.5 19.25c0-3.2 2.91-5.25 6.5-5.25s6.5 2.05 6.5 5.25a.75.75 0 0 1-.75.75H6.25a.75.75 0 0 1-.75-.75Z" />
    </svg>
  );
}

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
    <div className="mx-auto max-w-md pb-10">
      <QpassHeader />

      <p className="mb-4 text-[13px] font-medium text-[#475569] sm:text-sm">
        Choose your time slot for{" "}
        <strong className="font-bold text-lagda-navy">{office.name}</strong> :
      </p>

      <div className="space-y-3" role="radiogroup" aria-label="Available time slots">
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
              className="w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer"
            >
              <Card
                className={cn(
                  "flex flex-col gap-1 rounded-xl border px-4 py-3.5 transition-all",
                  selected
                    ? "border-lagda-blue bg-[#eef8fd] shadow-sm ring-1 ring-lagda-blue"
                    : "border-[#e2e8f0] bg-white shadow-xs hover:border-lagda-blue/45 hover:bg-[#f9fcff]"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <ClockFilledIcon className="h-5 w-5 shrink-0 text-lagda-navy" />
                  <span className="text-[15px] font-extrabold tracking-tight text-lagda-navy sm:text-base">
                    {slot.label}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 pl-7 text-[11px] font-medium text-lagda-blue">
                  <SlotUserIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {full ? "No slots left" : `${remaining} available slots left`}
                  </span>
                </div>
              </Card>
            </button>
          );
        })}
      </div>

      <div className="mt-2">
        <QpassActionRow
          onBack={() => navigate(`/office/${office.id}/requirements`)}
          onConfirm={handleConfirm}
          helperText='Click "Confirm" to proceed'
          error={error}
        />
      </div>
    </div>
  );
}
