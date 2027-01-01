import { useNavigate } from "react-router-dom";
import { CheckCircle2, ChevronRight } from "lucide-react";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function RequirementsPage() {
  const navigate = useNavigate();
  const { startOfficeFlow } = useQueueBooking();

  const handleBookOffice = (officeId: string) => {
    startOfficeFlow(officeId);
    navigate(`/office/${officeId}/course`);
  };

  return (
    <div className="space-y-5">
      <section className="pt-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-lagda-blue">
          Checklist
        </p>
        <h1 className="mt-1 text-[26px] font-extrabold leading-tight tracking-tight text-[#0f172a]">
          Requirements
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">
          Checklist before signing at each office
        </p>
      </section>

      <div className="space-y-3.5">
        {OFFICES.map((office) => (
          <Card key={office.id} className="p-5">
            <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#f1f5f9]">
              <div>
                <h2 className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                  {office.name}
                </h2>
                <p className="mt-0.5 text-[11px] font-medium text-[#64748b]">
                  {office.unavailableLabel}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleBookOffice(office.id)}
                className="h-8 gap-0.5 rounded-lg px-3 text-xs font-semibold"
              >
                Book
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <ul className="mt-3.5 space-y-2.5 text-[13px] text-[#334155]">
              {office.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 leading-snug">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lagda-blue" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
