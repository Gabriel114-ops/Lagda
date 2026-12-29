import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronDown, ChevronUp, Check } from "lucide-react";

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
    <div className="mx-auto max-w-md pb-10">
      <QpassHeader />

      <section className="mb-4">
        <h2 className="text-xl font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-2xl">
          Course
        </h2>
        <p className="mt-0.5 text-[13px] font-medium text-[#475569] sm:text-sm">
          What course are you?
        </p>
      </section>

      {/* Dropdown card matching the mockup */}
      <Card className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-lagda-navy transition-colors hover:bg-[#f8fafc] cursor-pointer"
        >
          <span className={cn(!draft.course && "text-[#475569]")}>
            {draft.course ? draft.course.name : "--Select Course--"}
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
            aria-label="Course options"
            className="border-t border-[#eef2f6] py-1"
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
                    "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-[13px] transition-colors cursor-pointer sm:text-sm",
                    selected
                      ? "bg-[#eaf6fc] font-semibold text-lagda-navy"
                      : "text-[#334155] hover:bg-[#f8fafc]"
                  )}
                >
                  <span>{course.name}</span>
                  {selected && (
                    <Check className="h-4 w-4 shrink-0 text-lagda-blue" />
                  )}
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
