import { Navigate, useNavigate, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { QpassActionRow } from "@/components/QpassFlowParts";
import { Card } from "@/components/ui/card";

export function OfficeTicketPage() {
  const { officeId } = useParams<{ officeId: string }>();
  const navigate = useNavigate();
  const { activeTicket, tickets, resetDraft } = useQueueBooking();

  const office = OFFICES.find((item) => item.id === officeId);

  if (!office) {
    return <Navigate to="/home" replace />;
  }

  // Fallback to the latest ticket for this office if page was revisited
  const ticket =
    activeTicket?.officeId === office.id
      ? activeTicket
      : tickets.find((item) => item.officeId === office.id) ?? null;

  if (!ticket) {
    return <Navigate to={`/office/${office.id}/course`} replace />;
  }

  const handleAddMore = () => {
    resetDraft();
    navigate("/home");
  };

  return (
    <div className="mx-auto max-w-md pb-10">
      <section className="pb-5 pt-2 text-center sm:pb-6 sm:pt-3">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-[34px]">
          You are All Set!
        </h1>
        <p className="mx-auto mt-1.5 max-w-xs text-[12px] font-medium leading-snug text-[#6b7280] sm:text-[13px]">
          Screenshot the following information for scanning at the actual site.
        </p>
      </section>

      <Card className="mx-auto rounded-2xl border border-[#e2e8f0] bg-white px-6 py-7 shadow-sm sm:px-8">
        {/* Real scannable QR code */}
        <div className="flex justify-center">
          <div className="rounded-lg bg-white p-2">
            <QRCodeSVG
              value={ticket.qrPayload}
              size={168}
              level="M"
              bgColor="#ffffff"
              fgColor="#000000"
            />
          </div>
        </div>

        {/* Unique 5-character alphanumeric code */}
        <p
          aria-label={`Queue code ${ticket.code}`}
          className="mt-3 text-center text-[32px] font-extrabold leading-none tracking-[0.06em] text-lagda-navy sm:text-[36px]"
        >
          {ticket.code}
        </p>

        {/* Booking summary details */}
        <dl className="mt-6 space-y-1.5 text-[12px] text-[#334155] sm:text-[13px]">
          <div className="flex flex-wrap gap-1.5">
            <dt className="font-bold text-lagda-navy">Date :</dt>
            <dd>{ticket.dateLabel}</dd>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <dt className="font-bold text-lagda-navy">Time Slot:</dt>
            <dd>{ticket.timeSlot}</dd>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <dt className="font-bold text-lagda-navy">Purpose:</dt>
            <dd>{ticket.purpose}</dd>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <dt className="font-bold text-lagda-navy">Location:</dt>
            <dd>{ticket.officeName}</dd>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <dt className="font-bold text-lagda-navy">Course:</dt>
            <dd>{ticket.courseCode}</dd>
          </div>
        </dl>
      </Card>

      <p className="mt-5 px-1 text-[11px] leading-relaxed text-[#475569] sm:text-xs">
        <strong className="font-bold text-lagda-navy">Note:</strong> Fake QR
        codes will not work, every scan requires NFC verification against the
        information stored on the student&apos;s school ID.
      </p>

      <div className="mt-2">
        <QpassActionRow
          onBack={() => navigate(`/office/${office.id}/slots`)}
          onConfirm={handleAddMore}
          backLabel="Back"
          confirmLabel="Add More"
          helperText='Click "Add More " to get more slots.'
        />
      </div>
    </div>
  );
}
