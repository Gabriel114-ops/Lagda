import { Navigate, useNavigate, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { ShieldCheck } from "lucide-react";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function OfficeTicketPage() {
  const { officeId } = useParams<{ officeId: string }>();
  const navigate = useNavigate();
  const { activeTicket, tickets, resetDraft } = useQueueBooking();

  const office = OFFICES.find((item) => item.id === officeId);

  if (!office) {
    return <Navigate to="/home" replace />;
  }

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
    <div className="space-y-4">
      {/* Vibrant electric-blue confirmation block inspired by reference Thanks! screen */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b74e5] to-[#0055cc] p-5 text-white shadow-[0_14px_30px_-14px_rgba(11,116,229,0.55)]">
        <div className="pb-5 pt-1 text-center">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">
            You are All Set!
          </h1>
          <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-white/85">
            Screenshot the following information for scanning at the actual
            site.
          </p>
        </div>

        {/* Crisp white QR code ticket card */}
        <Card className="border-0 bg-white p-5 text-[#0f172a] shadow-md sm:p-6">
          <div className="flex justify-center">
            <div className="rounded-xl bg-[#f8fafc] p-3 ring-1 ring-[#eef2f6]">
              <QRCodeSVG
                value={ticket.qrPayload}
                size={164}
                level="M"
                bgColor="#f8fafc"
                fgColor="#0f172a"
              />
            </div>
          </div>

          <p
            aria-label={`Queue code ${ticket.code}`}
            className="mt-4 text-center text-[32px] font-extrabold leading-none tracking-[0.08em] text-[#0f172a]"
          >
            {ticket.code}
          </p>

          <dl className="mt-5 divide-y divide-[#f1f5f9] border-t border-[#f1f5f9] text-[13px]">
            {[
              ["Date", ticket.dateLabel],
              ["Time Slot", ticket.timeSlot],
              ["Purpose", ticket.purpose],
              ["Location", ticket.officeName],
              ["Course", ticket.courseCode],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 py-2.5"
              >
                <dt className="text-xs font-medium text-[#64748b]">{label}</dt>
                <dd className="text-right font-semibold text-[#0f172a]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Card>

        <div className="mt-4 flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate(`/office/${office.id}/slots`)}
            className="h-11 flex-1 rounded-xl border border-white/25 bg-white/10 text-sm font-semibold text-white hover:bg-white/20 hover:text-white"
          >
            Back
          </Button>
          <Button
            type="button"
            onClick={handleAddMore}
            className="h-11 flex-[1.5] rounded-xl bg-white text-sm font-bold text-lagda-blue shadow-xs hover:bg-white/95"
          >
            Add More
          </Button>
        </div>
      </div>

      <p className="flex items-start gap-2 rounded-2xl border border-[#eef2f6] bg-white px-4 py-3 text-[11px] leading-relaxed text-[#64748b]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lagda-blue" />
        <span>
          <strong className="font-semibold text-[#0f172a]">Note:</strong> Fake
          QR codes will not work, every scan requires NFC verification against
          the information stored on the student&apos;s school ID.
        </span>
      </p>

      <p className="text-center text-xs text-[#94a3b8]">
        Click &ldquo;Add More &rdquo; to get more slots.
      </p>
    </div>
  );
}
