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
    <div className="space-y-4">
      <QpassHeader step={2} totalSteps={4} />

      <section>
        <h2 className="text-lg font-bold tracking-tight text-[#0f172a]">
          Purpose
        </h2>
        <p className="mt-0.5 text-xs text-[#64748b]">
          What brings you here today?
        </p>
      </section>

      <Card className="overflow-hidden border-[#e8eef5] bg-white">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[#0f172a] transition-colors hover:bg-[#f8fafc] cursor-pointer"
        >
          <span className={cn(!draft.purpose && "font-medium text-[#94a3b8]")}>
            {draft.purpose || "--Select Purposes--"}
          </span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[#94a3b8]" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[#94a3b8]" />
          )}
        </button>

        {isOpen && (
          <div
            role="listbox"
            aria-label="Purpose options"
            className="divide-y divide-[#f1f5f9] border-t border-[#f1f5f9] p-1.5"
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
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left text-sm transition-colors cursor-pointer",
                    selected
                      ? "bg-lagda-blue-soft font-semibold text-lagda-blue"
                      : "font-medium text-[#334155] hover:bg-[#f8fafc]"
                  )}
                >
                  <span>{option}</span>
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
                </button>
              );
            })}
          </div>
        )}
      </Card>

      {draft.purpose === "Others, please specify" && (
        <Input
          type="text"
          placeholder="Type your purpose here..."
          value={draft.customPurpose}
          onChange={(e) => {
            setCustomPurpose(e.target.value);
            if (error) setError(null);
          }}
        />
      )}

      <QpassActionRow
        onBack={() => navigate(`/office/${office.id}/course`)}
        onConfirm={handleConfirm}
        error={error}
      />
    </div>
  );
}
