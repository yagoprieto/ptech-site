import Image from "next/image"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function Logo({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "h-6",
    md: "h-8",
    lg: "h-10",
  }

  return (
    <Image
      src="/images/ptech-preta.png"
      alt="P-TECH"
      width={120}
      height={40}
      className={`${sizes[size]} w-auto ${className}`}
    />
  )
}
