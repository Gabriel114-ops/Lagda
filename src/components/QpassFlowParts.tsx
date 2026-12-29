import { Button } from "@/components/ui/button";

interface QpassHeaderProps {
  title?: string;
  subtitle?: string;
}

export function QpassHeader({
  title = "Welcome to Qpass!",
  subtitle = "An appointment and clearance system",
}: QpassHeaderProps) {
  return (
    <section className="pb-6 pt-2 text-center sm:pb-8 sm:pt-3">
      <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-[34px]">
        {title}
      </h1>
      <p className="mt-1.5 text-[13px] font-medium text-[#6b7280] sm:text-sm">
        {subtitle}
      </p>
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
    <div className="pt-4">
      {error && (
        <p
          role="alert"
          className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-center text-xs font-medium text-red-700"
        >
          {error}
        </p>
      )}

      {helperText && (
        <p className="mb-3 text-center text-xs font-medium text-[#6b7280]">
          {helperText}
        </p>
      )}

      <div className="flex items-center justify-center gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="h-11 min-w-[116px] flex-1 max-w-[148px] rounded-xl border-[#e2e8f0] bg-white text-sm font-semibold text-lagda-blue shadow-xs hover:bg-[#f1f6fc] hover:text-lagda-blue"
        >
          {backLabel}
        </Button>

        <Button
          type="button"
          variant="lagda"
          onClick={onConfirm}
          className="h-11 min-w-[132px] flex-1 max-w-[172px] rounded-xl text-sm font-semibold shadow-sm"
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
}
