import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function Stars({ value, className }: { value: number; className?: string }) {
  const full = Math.round(value);
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`${value} out of 5`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={cn(
            "size-3.5",
            index < full ? "fill-lime text-lime" : "fill-transparent text-line",
          )}
          aria-hidden
        />
      ))}
    </span>
  );
}
