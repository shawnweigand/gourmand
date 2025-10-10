import { Progress } from "./progress";
import { cn } from "@/lib/utils";

interface CreditProgressProps {
  currentCredits: number;
  maxCredits?: number;
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function CreditProgress({
  currentCredits,
  maxCredits = 100,
  className,
  showText = true,
  size = "md"
}: CreditProgressProps) {
  const percentage = Math.min((currentCredits / maxCredits) * 100, 100);

  // Determine color based on percentage
  const getProgressColor = (percentage: number) => {
    if (percentage >= 70) return "bg-green-500";
    if (percentage >= 40) return "bg-yellow-500";
    if (percentage >= 20) return "bg-orange-500";
    return "bg-blue-500";
  };

  const getBackgroundColor = (percentage: number) => {
    if (percentage >= 70) return "bg-green-500/20";
    if (percentage >= 40) return "bg-yellow-500/20";
    if (percentage >= 20) return "bg-orange-500/20";
    return "bg-blue-500/20";
  };

  const progressColor = getProgressColor(percentage);
  const backgroundColor = getBackgroundColor(percentage);

  const sizeClasses = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3"
  };

  return (
    <div className={cn("w-full", className)}>
      {showText && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium text-muted-foreground">
            Generations
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            {currentCredits}/{maxCredits}
          </span>
        </div>
      )}
      <div className={cn(
        "relative w-full overflow-hidden rounded-full",
        backgroundColor,
        sizeClasses[size]
      )}>
        <div
          className={cn(
            "h-full transition-all duration-300 ease-in-out rounded-full",
            progressColor
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
