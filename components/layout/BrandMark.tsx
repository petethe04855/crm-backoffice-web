import { cn } from "@/lib/utils";
import mark from "./chawy-mark.png";

/** Chawy logo on a white tile. Decorative: always shown next to the brand name. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("block shrink-0 bg-white", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static asset, no optimisation needed */}
      <img src={mark.src} alt="" className="h-full w-full object-contain" />
    </span>
  );
}
