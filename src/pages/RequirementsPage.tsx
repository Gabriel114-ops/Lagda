import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassHeader } from "@/components/QpassFlowParts";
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
    <div className="mx-auto max-w-md space-y-5 pb-10">
      <QpassHeader />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-lagda-navy sm:text-2xl">
            Requirements
          </h2>
          <p className="mt-0.5 text-[13px] font-medium text-[#475569]">
            Checklist before signing at each office
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate("/home")}
          className="gap-1.5 border-[#e2e8f0] bg-white text-lagda-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Home
        </Button>
      </div>

      <div className="space-y-4">
        {OFFICES.map((office) => (
          <Card
            key={office.id}
            className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-lagda-navy">
                  {office.name}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-[#6b7280]">
                  {office.unavailableLabel}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleBookOffice(office.id)}
                className="h-8 gap-0.5 px-2 text-xs font-semibold text-lagda-blue hover:bg-[#eef6fc]"
              >
                Book
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <ul className="mt-3.5 space-y-2 text-[13px] font-medium text-[#334155]">
              {office.requirements.map((req) => (
                <li key={req} className="leading-snug">
                  *{req}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
