"use client";

import { ImageStreamHero } from "@/components/ui/image-stream-hero";

/**
 * Etimaad-specific image stream hero component
 * Displays a corridor of images representing the compliance and security
 * standards the platform is built around, for the homepage's proof section
 *
 * Usage:
 * <EtimaadImageStream />
 */

// Images for the streaming corridor
// Replace these URLs with your actual compliance/standard imagery or icon set
const ETIMAAD_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=400&h=300&fit=crop",
    alt: "FAPI-conformant OAuth2/OIDC security",
  },
  {
    src: "https://images.unsplash.com/photo-1611590437281-460bfbe1220a?w=400&h=300&fit=crop",
    alt: "SBP Open Banking Framework alignment",
  },
  {
    src: "https://images.unsplash.com/photo-1633356470529-e0ed59f68a2e?w=400&h=300&fit=crop",
    alt: "PSD2 and GDPR-aligned consent management",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    alt: "ISO 20022 structured payment messaging",
  },
  {
    src: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=400&h=300&fit=crop",
    alt: "SHAP-explainable AI risk scoring",
  },
  {
    src: "https://images.unsplash.com/photo-1520336353167-6a02c3a384ed?w=400&h=300&fit=crop",
    alt: "FATF AML/CFT pattern detection",
  },
  {
    src: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400&h=300&fit=crop",
    alt: "Basel III model-risk governance",
  },
  {
    src: "https://images.unsplash.com/photo-1563986768060-7cf3ee3582de?w=400&h=300&fit=crop",
    alt: "Real-time cross-account payment tracking",
  },
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop",
    alt: "mTLS and hash-chained audit security",
  },
];

interface EtimaadImageStreamProps {
  /**
   * Optional custom title for the section
   * @default "Standards Etimaad is built on"
   */
  title?: string;
  /**
   * Optional custom description text
   * @default "Etimaad is architected around the compliance and security frameworks..."
   */
  description?: string;
  /**
   * Number of cards on each rail
   * @default 9
   */
  cards?: number;
  /**
   * Animation speed in seconds
   * @default 18
   */
  speed?: number;
  /**
   * Custom height class
   * @default "h-[500px]"
   */
  heightClass?: string;
}

export function EtimaadImageStream({
  title = "Standards Etimaad is built on",
  description = "Etimaad is architected around the compliance and security frameworks banks and regulators already trust.",
  cards = 9,
  speed = 18,
  heightClass = "h-[500px]",
}: EtimaadImageStreamProps) {
  return (
    <ImageStreamHero
      images={ETIMAAD_IMAGES}
      cards={cards}
      speed={speed}
      axis={55}
      className={`w-full ${heightClass} bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950`}
    >
      {/* Content overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 text-center">
        {/* Top section - Title */}
        <div className="px-6">
          <h2 className="text-balance text-3xl font-light tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
        </div>

        {/* Bottom section - Description */}
        <p className="max-w-md text-balance px-6 text-sm text-slate-300">
          {description}
        </p>
      </div>
    </ImageStreamHero>
  );
}

export default EtimaadImageStream;
