import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className = "h-11 w-auto", priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/brand/logo.png"
      alt="Imperial Signature"
      width={1020}
      height={445}
      className={className}
      priority={priority}
    />
  );
}
