import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Check, ChevronDown, ChevronUp } from "lucide-react";

import { COURSE_OPTIONS, OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function OfficeCoursePage() {
  const { officeId } = useParams<{ officeId: string }>();
  const navigate = useNavigate();
  const { draft, startOfficeFlow, setCourse } = useQueueBooking();

  const [isOpen, setIsOpen] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const office = OFFICES.find((item) => item.id === officeId);

  useEffect(() => {
    if (office) {
      startOfficeFlow(office.id);
    }
  }, [office, startOfficeFlow]);

  if (!office) {
    return <Navigate to="/home" replace />;
  }

  const handleConfirm = () => {
    if (!draft.course) {
      setError("Please select your course before confirming.");
      setIsOpen(true);
      return;
    }
    setError(null);
    navigate(`/office/${office.id}/purpose`);
  };

  return (
    <div className="space-y-4">
      <QpassHeader step={1} totalSteps={4} />

      <section>
        <h2 className="text-lg font-bold tracking-tight text-[#0f172a]">
          Course
        </h2>
        <p className="mt-0.5 text-xs text-[#64748b]">What course are you?</p>
      </section>

      <Card className="overflow-hidden border-[#e8eef5] bg-white">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[#0f172a] transition-colors hover:bg-[#f8fafc] cursor-pointer"
        >
          <span className={cn(!draft.course && "font-medium text-[#94a3b8]")}>
            {draft.course ? draft.course.name : "--Select Course--"}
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
            aria-label="Course options"
            className="divide-y divide-[#f1f5f9] border-t border-[#f1f5f9] p-1.5"
          >
            {COURSE_OPTIONS.map((course) => {
              const selected = draft.course?.code === course.code;
              return (
                <button
                  key={course.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setCourse(course);
                    setError(null);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors cursor-pointer",
                    selected
                      ? "bg-lagda-blue-soft text-lagda-blue"
                      : "text-[#334155] hover:bg-[#f8fafc]"
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        "text-sm leading-snug",
                        selected ? "font-semibold" : "font-medium"
                      )}
                    >
                      {course.name}
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 text-[11px]",
                        selected ? "text-lagda-blue/80" : "text-[#94a3b8]"
                      )}
                    >
                      {course.code}
                    </p>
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
                </button>
              );
            })}
          </div>
        )}
      </Card>

      <QpassActionRow
        onBack={() => navigate("/home")}
        onConfirm={handleConfirm}
        error={error}
      />
    </div>
  );
}
