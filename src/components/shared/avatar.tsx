import { cn } from "@/lib/utils";

export function Avatar({
  name,
  color,
  size = "sm",
}: {
  name: string;
  color?: string | null;
  size?: "sm" | "md";
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center text-white font-medium shrink-0",
        size === "sm" ? "h-6 w-6 text-[10px]" : "h-8 w-8 text-xs"
      )}
      style={{ backgroundColor: color || "#6b7280" }}
      title={name}
    >
      {initials}
    </div>
  );
}
