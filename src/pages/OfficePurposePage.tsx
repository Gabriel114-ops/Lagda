import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Check, ChevronDown, ChevronUp } from "lucide-react";

import { OFFICES, PURPOSE_OPTIONS } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function OfficePurposePage() {
  const { officeId } = useParams<{ officeId: string }>();
  const navigate = useNavigate();
  const { draft, setPurpose, setCustomPurpose } = useQueueBooking();

  const [isOpen, setIsOpen] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const office = OFFICES.find((item) => item.id === officeId);

  if (!office) {
    return <Navigate to="/home" replace />;
  }

  if (!draft.course) {
    return <Navigate to={`/office/${office.id}/course`} replace />;
  }

  const handleConfirm = () => {
    if (!draft.purpose) {
      setError("Please select your purpose before confirming.");
      setIsOpen(true);
      return;
    }
    if (
      draft.purpose === "Others, please specify" &&
      !draft.customPurpose.trim()
    ) {
      setError("Please specify your purpose.");
      return;
    }
    setError(null);
    navigate(`/office/${office.id}/requirements`);
  };

  return (
    <div className="mx-auto max-w-md pb-10">
      <QpassHeader />

      <section className="mb-4">
        <h2 className="text-xl font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-2xl">
          Purpose
        </h2>
        <p className="mt-0.5 text-[13px] font-medium text-[#475569] sm:text-sm">
          What brings you here today?
        </p>
      </section>

      <Card className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-lagda-navy transition-colors hover:bg-[#f8fafc] cursor-pointer"
        >
          <span className={cn(!draft.purpose && "text-[#475569]")}>
            {draft.purpose || "--Select Purposes--"}
          </span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[#64748b]" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[#64748b]" />
          )}
        </button>

        {isOpen && (
          <div
            role="listbox"
            aria-label="Purpose options"
            className="border-t border-[#eef2f6] py-1"
          >
            {PURPOSE_OPTIONS.map((option) => {
              const selected = draft.purpose === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setPurpose(option);
                    setError(null);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-[13px] transition-colors cursor-pointer sm:text-sm",
                    selected
                      ? "bg-[#eaf6fc] font-semibold text-lagda-navy"
                      : "text-[#334155] hover:bg-[#f8fafc]"
                  )}
                >
                  <span>{option}</span>
                  {selected && (
                    <Check className="h-4 w-4 shrink-0 text-lagda-blue" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </Card>

      {draft.purpose === "Others, please specify" && (
        <div className="mt-3">
          <Input
            type="text"
            placeholder="Type your purpose here..."
            value={draft.customPurpose}
            onChange={(e) => {
              setCustomPurpose(e.target.value);
              if (error) setError(null);
            }}
            className="h-11 rounded-xl border-[#dce6f5] bg-white"
          />
        </div>
      )}

      <QpassActionRow
        onBack={() => navigate(`/office/${office.id}/course`)}
        onConfirm={handleConfirm}
        error={error}
      />
    </div>
  );
}
