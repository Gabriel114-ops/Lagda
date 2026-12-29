import { useNavigate } from "react-router-dom";
import { ArrowLeft, HelpCircle, QrCode, ShieldCheck } from "lucide-react";

import { QpassHeader } from "@/components/QpassFlowParts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STEPS = [
  "Select an office on the Home Page (Testing and Wellness Center, Clinic, or Registrar).",
  "Choose your Course and Purpose, then review the office requirements.",
  "Pick an available time slot and confirm your booking.",
  "Screenshot your generated QR code and unique 5-character code for scanning on-site.",
];

export function HelpPage() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-md space-y-5 pb-10">
      <QpassHeader />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-lagda-navy sm:text-2xl">
            Help
          </h2>
          <p className="mt-0.5 text-[13px] font-medium text-[#475569]">
            How to use Lagda / Qpass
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

      <Card className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-bold text-lagda-navy">
            <HelpCircle className="h-4 w-4 text-lagda-blue" />
            Booking Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2.5 text-[13px] leading-snug text-[#334155]">
            {STEPS.map((step, index) => (
              <li key={step} className="flex gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#dff3fb] text-[11px] font-bold text-lagda-blue">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-bold text-lagda-navy">
            <QrCode className="h-4 w-4 text-lagda-blue" />
            QR Code & Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-[13px] leading-relaxed text-[#334155]">
          <p>
            Present both your QR code screenshot and your school ID at the
            counter during your selected time slot.
          </p>
          <p className="flex items-start gap-2 rounded-lg bg-[#f4f7fc] p-2.5 text-xs text-[#475569]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lagda-blue" />
            <span>
              Every scan requires NFC verification against the information
              stored on your student school ID.
            </span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
