import { Navigate, useNavigate, useParams } from "react-router-dom";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow, QpassHeader } from "@/components/QpassFlowParts";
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
    <div className="mx-auto max-w-md pb-10">
      <QpassHeader />

      <p className="mb-3 text-[13px] font-medium text-[#475569] sm:text-sm">
        Before you sign, here are the requirements:
      </p>

      <Card className="min-h-[210px] rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-base font-extrabold tracking-tight text-lagda-navy sm:text-lg">
          {office.name}
        </h2>

        <ul className="mt-4 space-y-3 text-[13px] font-medium text-[#334155] sm:text-sm">
          {office.requirements.map((req) => (
            <li key={req} className="leading-snug">
              *{req}
            </li>
          ))}
        </ul>
      </Card>

      <div className="mt-2">
        <QpassActionRow
          onBack={() => navigate(`/office/${office.id}/purpose`)}
          onConfirm={() => navigate(`/office/${office.id}/slots`)}
          helperText='Click "Confirm" to proceed'
        />
      </div>
    </div>
  );
}
