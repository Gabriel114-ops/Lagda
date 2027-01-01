import { Navigate, useNavigate, useParams } from "react-router-dom";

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
    <div className="mx-auto max-w-md pt-4 pb-10">
      <Card className="rounded-2xl border border-[#e2e8f0] bg-white px-6 py-12 text-center shadow-sm sm:px-8">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-[32px]">
          Cancel Queue
        </h1>
        <p className="mx-auto mt-2.5 max-w-[260px] text-[13px] leading-snug text-[#475569]">
          Do you wish to cancel and remove your queue from the list?
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button
            type="button"
            variant="lagda"
            onClick={handleConfirmCancel}
            className="h-11 min-w-[120px] flex-1 max-w-[152px] rounded-xl text-sm font-semibold shadow-sm"
          >
            Confirm
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/queue-status")}
            className="h-11 min-w-[120px] flex-1 max-w-[152px] rounded-xl border-[#e2e8f0] bg-white text-sm font-semibold text-lagda-blue shadow-xs hover:bg-[#f1f6fc] hover:text-lagda-blue"
          >
            Back
          </Button>
        </div>
      </Card>
    </div>
  );
}
