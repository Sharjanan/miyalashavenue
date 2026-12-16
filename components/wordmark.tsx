import Image from "next/image";
import logo from "@/public/logo.png";

type WordmarkProps = {
  compact?: boolean;
  className?: string;
  priority?: boolean;
};

export function Wordmark({ compact = false, className = "", priority = false }: WordmarkProps) {
  return (
    <Image
      src={logo}
      alt="Miya Lash Avenue, Montreal lash artist"
      preload={priority}
      sizes={compact ? "240px" : "720px"}
      className={`inline-block h-auto ${compact ? "w-[170px] sm:w-[240px]" : "w-[320px] sm:w-[720px]"} ${className}`}
    />
  );
}
