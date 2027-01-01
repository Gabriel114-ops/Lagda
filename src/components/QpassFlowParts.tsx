import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QpassHeaderProps {
  title?: string;
  subtitle?: string;
  step?: number;
  totalSteps?: number;
}

export function QpassHeader({
  title = "Welcome to Qpass!",
  subtitle = "An appointment and clearance system",
  step,
  totalSteps = 4,
}: QpassHeaderProps) {
  return (
    <section className="pb-5 pt-1">
      {step !== undefined && (
        <div className="mb-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748b]">
            <span>Step {step} of {totalSteps}</span>
            <span className="text-lagda-blue">
              {Math.round((step / totalSteps) * 100)}%
            </span>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <span
                key={idx}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  idx < step ? "bg-lagda-blue" : "bg-[#e2e8f0]"
                )}
              />
            ))}
          </div>
        </div>
      )}

      <div className="text-center">
        <h1 className="text-[24px] font-extrabold leading-tight tracking-tight text-[#0f172a] sm:text-[26px]">
          {title}
        </h1>
        <p className="mt-1 text-[13px] font-normal text-[#64748b]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

interface QpassActionRowProps {
  onBack: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
  backLabel?: string;
  helperText?: string;
  error?: string | null;
}

export function QpassActionRow({
  onBack,
  onConfirm,
  confirmLabel = "Confirm",
  backLabel = "Back",
  helperText,
  error,
}: QpassActionRowProps) {
  return (
    <div className="pt-5">
      {error && (
        <p
          role="alert"
          className="mb-3 rounded-xl bg-rose-50 px-3.5 py-2.5 text-center text-xs font-medium text-rose-600 ring-1 ring-rose-100"
        >
          {error}
        </p>
      )}

      {helperText && (
        <p className="mb-3 text-center text-xs font-medium text-[#94a3b8]">
          {helperText}
        </p>
      )}

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="h-12 flex-1 rounded-xl text-sm font-semibold text-[#475569]"
        >
          {backLabel}
        </Button>

        <Button
          type="button"
          variant="lagda"
          onClick={onConfirm}
          className="h-12 flex-[1.5] rounded-xl text-sm font-semibold"
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
}
