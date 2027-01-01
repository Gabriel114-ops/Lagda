import { Navigate, useNavigate, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function OfficeRequirementsPage() {
  const { officeId } = useParams<{ officeId: string }>();
  const navigate = useNavigate();
  const { draft } = useQueueBooking();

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

  return (
    <div className="space-y-4">
      <QpassHeader step={3} totalSteps={4} />

      <p className="text-xs font-medium text-[#64748b]">
        Before you sign, here are the requirements:
      </p>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#f1f5f9]">
          <h2 className="text-base font-bold tracking-tight text-[#0f172a]">
            {office.name}
          </h2>
          <Badge variant="secondary">Checklist</Badge>
        </div>

        <ul className="mt-4 space-y-3.5 text-sm text-[#334155]">
          {office.requirements.map((req) => (
            <li key={req} className="flex items-start gap-3 leading-snug">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lagda-blue" />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </Card>

      <QpassActionRow
        onBack={() => navigate(`/office/${office.id}/purpose`)}
        onConfirm={() => navigate(`/office/${office.id}/slots`)}
        helperText='Click "Confirm" to proceed'
      />
    </div>
  );
}
