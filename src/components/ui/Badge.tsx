import { cn, statusTone, titleCase } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const tone = statusTone(status);
  const styles: Record<string, string> = {
    success: "bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20",
    warning: "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
    danger: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20",
    info: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20",
    neutral: "bg-gray-100 text-gray-700 ring-1 ring-inset ring-gray-500/20",
  };
  return <span className={cn("badge", styles[tone], className)}>{titleCase(status)}</span>;
}
