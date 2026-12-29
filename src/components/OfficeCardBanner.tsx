import { useId } from "react";
import { ShieldCheck } from "lucide-react";

interface OfficeCardBannerProps {
  officeLabel: string;
}

/**
 * Light architectural campus banner evoking the airy blue-and-white archway
 * card artwork in the Lagda / Qpass Home Page mockup.
 */
export function OfficeCardBanner({ officeLabel }: OfficeCardBannerProps) {
  const uid = useId();
  const skyId = `${uid}-sky`;
  const archId = `${uid}-arch`;
  const washId = `${uid}-wash`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-r from-[#eef3fb] via-[#f7faff] to-[#eef5fc]"
    >
      {/* Subtle tilted campus archway silhouette on the left side */}
      <svg
        viewBox="0 0 420 180"
        preserveAspectRatio="xMinYMid slice"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id={skyId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d8e7fb" />
            <stop offset="100%" stopColor="#f3f7fd" />
          </linearGradient>
          <linearGradient id={archId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9ab0dc" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#b8cae8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f7faff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={washId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#f4f9ff" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Left-side sky opening through archway */}
        <polygon points="88,48 188,68 188,180 88,180" fill={`url(#${skyId})`} />

        {/* Left building wing */}
        <polygon points="0,35 76,55 76,180 0,180" fill="#e6e2da" opacity="0.55" />
        <line x1="12" y1="68" x2="64" y2="80" stroke="#cbc5ba" strokeWidth="4" />
        <line x1="12" y1="88" x2="64" y2="100" stroke="#cbc5ba" strokeWidth="4" />
        <line x1="12" y1="108" x2="64" y2="120" stroke="#cbc5ba" strokeWidth="4" />

        {/* Stylized campus gate/arch frame */}
        <path
          d="M36 180 L94 22 L212 58 L226 180 L190 180 L180 76 L112 54 L76 180 Z"
          fill={`url(#${archId})`}
        />
        <polygon
          points="94,22 212,58 180,76 112,54"
          fill="#d2dff5"
          opacity="0.7"
        />

        {/* Soft fade into the bright right info panel */}
        <rect x="0" y="0" width="420" height="180" fill={`url(#${washId})`} />
      </svg>

      {/* Right-side subtle institutional seal & office caption */}
      <div className="absolute inset-y-0 right-4 flex w-[46%] flex-col items-center justify-center text-center sm:right-6">
        <div className="text-[7px] font-bold uppercase tracking-[0.12em] text-[#2b4278]/55 sm:text-[8px]">
          Qpass Campus Portal
        </div>
        <div className="my-1.5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#233b7a]/25 bg-[#1e3a8a]/8 text-[#1e3a8a]/45 shadow-inner sm:h-12 sm:w-12">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div className="line-clamp-1 text-[8px] font-bold uppercase tracking-wider text-[#1e2f63]/50 sm:text-[9px]">
          {officeLabel}
        </div>
        <div className="mt-1 hidden h-[2px] w-20 rounded-full bg-[#1e3a8a]/12 sm:block" />
        <div className="mt-1 hidden h-[2px] w-14 rounded-full bg-[#1e3a8a]/10 sm:block" />
      </div>

      {/* Bottom-left soft light scrim so card titles stay crisp and readable */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#e8f0fa]/95 via-[#eff4fb]/65 to-transparent" />
    </div>
  );
}
