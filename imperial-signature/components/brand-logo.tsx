import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  variant?: "header" | "hero";
};

export function BrandLogo({
  className,
  priority = false,
  variant = "header",
}: BrandLogoProps) {
  const imageClass = className ?? (variant === "hero" ? "" : "h-11 w-auto md:h-12");

  return (
    <span className={`logo-disc logo-${variant}`}>
      <Image
        src="/brand/logo.png"
        alt="Imperial Signature"
        width={626}
        height={498}
        sizes={variant === "hero" ? "320px" : "80px"}
        className={`logo-mark ${imageClass}`}
        priority={priority}
        unoptimized
      />
    </span>
  );
}
