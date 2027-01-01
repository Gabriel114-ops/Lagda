import { Navigate, useNavigate, useParams } from "react-router-dom";
import { AlertCircle } from "lucide-react";

import { useQueueBooking } from "@/context/QueueBookingContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function QueueCancelPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { tickets, cancelTicket } = useQueueBooking();

  const ticket = tickets.find((item) => item.code === code);

  if (!ticket) {
    return <Navigate to="/queue-status" replace />;
  }

  const handleConfirmCancel = () => {
    cancelTicket(ticket.code);
    navigate("/queue-status", { replace: true });
  };

  return (
    <div className="flex min-h-[60dvh] items-center justify-center">
      <Card className="w-full px-6 py-10 text-center sm:px-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
          <AlertCircle className="h-6 w-6" />
        </div>

        <h1 className="mt-4 text-[26px] font-extrabold leading-tight tracking-tight text-[#0f172a]">
          Cancel Queue
        </h1>
        <p className="mx-auto mt-2 max-w-[260px] text-sm leading-relaxed text-[#64748b]">
          Do you wish to cancel and remove your queue from the list?
        </p>

        <p className="mt-4 inline-flex items-center rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-semibold text-[#475569]">
          {ticket.code} · {ticket.timeSlot}
        </p>

        <div className="mt-7 flex items-center gap-3">
          <Button
            type="button"
            variant="lagda"
            onClick={handleConfirmCancel}
            className="h-12 flex-1"
          >
            Confirm
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/queue-status")}
            className="h-12 flex-1 text-[#475569]"
          >
            Back
          </Button>
        </div>
      </Card>
    </div>
  );
}
