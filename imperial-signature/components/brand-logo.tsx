import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className = "h-12 w-auto", priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/brand/logo.png"
      alt="Imperial Signature"
      width={626}
      height={498}
      className={className}
      priority={priority}
    />
  );
}
