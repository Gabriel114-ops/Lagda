import { HelpCircle, QrCode, ShieldCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STEPS = [
  "Select an office on the Home Page (Testing and Wellness Center, Clinic, or Registrar).",
  "Choose your Course and Purpose, then review the office requirements.",
  "Pick an available time slot and confirm your booking.",
  "Screenshot your generated QR code and unique 5-character code for scanning on-site.",
];

export function HelpPage() {
  return (
    <div className="space-y-5">
      <section className="pt-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-lagda-blue">
          Support
        </p>
        <h1 className="mt-1 text-[26px] font-extrabold leading-tight tracking-tight text-[#0f172a]">
          Help
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">
          How to use Lagda / Qpass
        </p>
      </section>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-bold text-[#0f172a]">
            <HelpCircle className="h-4 w-4 text-lagda-blue" />
            Booking Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3 text-sm leading-snug text-[#334155]">
            {STEPS.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-lagda-blue-soft text-xs font-bold text-lagda-blue">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-bold text-[#0f172a]">
            <QrCode className="h-4 w-4 text-lagda-blue" />
            QR Code & Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-[#334155]">
          <p>
            Present both your QR code screenshot and your school ID at the
            counter during your selected time slot.
          </p>
          <div className="flex items-start gap-2.5 rounded-xl bg-[#f8fafc] p-3 text-xs text-[#64748b] ring-1 ring-[#eef2f6]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lagda-blue" />
            <span>
              Every scan requires NFC verification against the information
              stored on your student school ID.
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
