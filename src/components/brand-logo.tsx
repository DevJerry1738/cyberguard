import Link from "next/link";

export function BrandMark({ className = "h-9 w-9", inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M31.8 10.2A15.2 15.2 0 1 0 31.8 29.8"
        stroke={inverse ? "#DCE8E2" : "#285B63"}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M20 7.5C25.4 9.8 29.2 13.2 31.3 18.2V25C29.7 30.4 25.7 34.3 20 36.5C14.3 34.3 10.3 30.4 8.7 25V18.2C10.8 13.2 14.6 9.8 20 7.5Z"
        stroke={inverse ? "#91B3AB" : "#285B63"}
        strokeWidth="1.5"
        opacity=".95"
      />
    </svg>
  );
}

export function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="CyberGuard - Home">
      <BrandMark className="h-9 w-9" inverse={inverse} />
      <span className={`font-display text-lg font-bold tracking-tight ${inverse ? "text-white" : "text-ink"}`}>
        Cyber<span className={inverse ? "text-sage" : "text-teal"}>Guard</span>
      </span>
    </Link>
  );
}
