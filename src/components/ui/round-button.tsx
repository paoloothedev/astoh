import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export function RoundButton({
  direction,
  onClick,
  className,
  label,
  disabled,
}: {
  direction: "prev" | "next";
  onClick?: () => void;
  className?: string;
  label?: string;
  disabled?: boolean;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label ?? (direction === "prev" ? "Previous" : "Next")}
      className={cn(
        "group inline-flex size-12 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-background disabled:cursor-not-allowed disabled:opacity-30",
        className,
      )}
    >
      <Icon
        className="size-5 rtl:-scale-x-100 transition-transform duration-300 group-hover:scale-110"
        aria-hidden
      />
    </button>
  );
}
