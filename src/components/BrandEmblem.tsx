import React from "react";

interface BrandEmblemProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: 48,
  md: 68,
  lg: 96,
} as const;

export function BrandEmblem({ size = "sm", className = "" }: BrandEmblemProps) {
  const px = SIZE_MAP[size];

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#14171A] select-none ${className}`}
      style={{ width: px, height: px }}
      aria-label="Khanana | خانانہ — The Essence of Original Wool"
    >
      <svg
        viewBox="0 0 120 120"
        width={px}
        height={px}
        role="img"
        aria-hidden="true"
        className="block"
      >
        <circle
          cx="60"
          cy="60"
          r="57"
          fill="#14171A"
          stroke="#E5B822"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="#E5B822"
          strokeWidth="0.6"
          strokeOpacity="0.3"
        />
        {/* Urdu / Pashto Calligraphy */}
        <text
          x="60"
          y="42"
          textAnchor="middle"
          fill="#E5B822"
          fontSize="19"
          fontWeight="600"
          fontFamily="Georgia, 'Times New Roman', serif"
          direction="rtl"
        >
          خانانہ
        </text>
        {/* English Script Wordmark */}
        <text
          x="60"
          y="69"
          textAnchor="middle"
          fill="#E5B822"
          fontSize="20"
          fontStyle="italic"
          fontWeight="600"
          letterSpacing="0.4"
          fontFamily="var(--font-playfair), Georgia, serif"
        >
          Khanana
        </text>
        {/* Heritage Subtitle */}
        <text
          x="60"
          y="87"
          textAnchor="middle"
          fill="#E5B822"
          fontSize="6.1"
          fontWeight="500"
          letterSpacing="0.7"
          fontFamily="var(--font-inter), sans-serif"
        >
          THE ESSENCE OF
        </text>
        <text
          x="60"
          y="96"
          textAnchor="middle"
          fill="#E5B822"
          fontSize="6.1"
          fontWeight="500"
          letterSpacing="0.8"
          fontFamily="var(--font-inter), sans-serif"
        >
          ORIGINAL WOOL
        </text>
      </svg>
    </span>
  );
}
