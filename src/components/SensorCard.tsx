import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  isAlert?: boolean;
  isSuccess?: boolean;
  lastUpdated: string;
}

export const SensorCard = ({
  title,
  value,
  unit,
  icon: Icon,
  isAlert = false,
  isSuccess = false,
  lastUpdated,
}: SensorCardProps) => {
  return (
    <Card
      className={cn(
        "relative overflow-hidden backdrop-blur-md border-2 transition-all duration-300 hover:scale-105",
        "bg-gradient-card shadow-card hover:shadow-card-hover",
        isAlert && "bg-gradient-alert border-destructive shadow-alert animate-pulse-alert",
        isSuccess && "bg-gradient-success border-success"
      )}
    >
      <div className="p-6">
        {/* Icon */}
        <div
          className={cn(
            "inline-flex p-3 rounded-2xl mb-4 transition-transform duration-300",
            isAlert && "bg-destructive/20 animate-float",
            isSuccess && "bg-success/20",
            !isAlert && !isSuccess && "bg-primary/10"
          )}
        >
          <Icon
            className={cn(
              "h-8 w-8",
              isAlert && "text-destructive-foreground",
              isSuccess && "text-success-foreground",
              !isAlert && !isSuccess && "text-primary"
            )}
          />
        </div>

        {/* Title */}
        <h3
          className={cn(
            "text-lg font-semibold mb-2",
            isAlert && "text-destructive-foreground",
            isSuccess && "text-success-foreground",
            !isAlert && !isSuccess && "text-foreground"
          )}
        >
          {title}
        </h3>

        {/* Value */}
        <div className="flex items-baseline gap-2 mb-3">
          <span
            className={cn(
              "text-4xl font-bold",
              isAlert && "text-destructive-foreground",
              isSuccess && "text-success-foreground",
              !isAlert && !isSuccess && "text-foreground"
            )}
          >
            {value}
          </span>
          <span
            className={cn(
              "text-xl font-medium",
              isAlert && "text-destructive-foreground/80",
              isSuccess && "text-success-foreground/80",
              !isAlert && !isSuccess && "text-muted-foreground"
            )}
          >
            {unit}
          </span>
        </div>

        {/* Last Updated */}
        <p
          className={cn(
            "text-sm",
            isAlert && "text-destructive-foreground/70",
            isSuccess && "text-success-foreground/70",
            !isAlert && !isSuccess && "text-muted-foreground"
          )}
        >
          Last updated: {lastUpdated}
        </p>

        {/* Alert Badge */}
        {isAlert && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-destructive-foreground/20 text-destructive-foreground animate-pulse">
              ⚠️ ALERT
            </span>
          </div>
        )}

        {/* Success Badge */}
        {isSuccess && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-success-foreground/20 text-success-foreground">
              ✓ SAFE
            </span>
          </div>
        )}
      </div>
    </Card>
  );
};
