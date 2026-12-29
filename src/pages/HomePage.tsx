import { useNavigate } from "react-router-dom";

import { OFFICES } from "@/data/offices";
import { useQueueBooking } from "@/context/QueueBookingContext";
import { OfficeCardBanner } from "@/components/OfficeCardBanner";
import { Card } from "@/components/ui/card";

export function HomePage() {
  const navigate = useNavigate();
  const { startOfficeFlow } = useQueueBooking();

  const handleSelectOffice = (officeId: string) => {
    startOfficeFlow(officeId);
    navigate(`/office/${officeId}/course`);
  };

  return (
    <div className="pb-10">
      {/* Centered Welcome block matching the screenshot */}
      <section className="pb-6 pt-2 text-center sm:pb-8 sm:pt-3">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-[34px]">
          Welcome to Qpass!
        </h1>
        <p className="mt-1.5 text-[13px] font-medium text-[#6b7280] sm:text-sm">
          An appointment and clearance system
        </p>
      </section>

      {/* Left-aligned section prompt */}
      <section className="mb-5">
        <h2 className="text-xl font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-2xl">
          Home Page
        </h2>
        <p className="mt-0.5 text-[13px] font-medium text-[#475569] sm:text-sm">
          What brings you here today?
        </p>
      </section>

      {/* Three stacked office appointment cards */}
      <div className="flex flex-col gap-5 sm:gap-6">
        {OFFICES.map((office) => (
          <button
            key={office.id}
            type="button"
            onClick={() => handleSelectOffice(office.id)}
            className="group w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue focus-visible:ring-offset-2 cursor-pointer"
          >
            <Card className="relative flex h-[152px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#dce6f5] bg-white shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-lagda-blue/40 group-hover:shadow-md sm:h-[172px]">
              <OfficeCardBanner officeLabel={office.shortTag} />

              <div className="relative z-10 px-4 pb-3.5 sm:px-5 sm:pb-4">
                <h3 className="text-[17px] font-extrabold leading-snug tracking-tight text-lagda-navy sm:text-xl">
                  {office.name}
                </h3>
                <p className="mt-0.5 text-[12px] font-medium text-[#334155] sm:text-[13px]">
                  {office.unavailableLabel}
                </p>
              </div>
            </Card>
          </button>
        ))}
      </div>
    </div>
  );
}
