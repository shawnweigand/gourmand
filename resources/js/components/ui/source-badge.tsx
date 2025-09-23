"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface SourceBadgeProps {
  displayText: string;
  url: string;
  className?: string;
}

export function SourceBadge({ displayText, url, className }: SourceBadgeProps) {
  return (
    <Badge
      asChild
      className={cn(
        "bg-green-100 text-green-700 border-green-200",
        "font-semibold text-xs px-3 py-1 rounded-full cursor-pointer",
        "transition-colors duration-200",
        className
      )}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1"
      >
        {displayText}
        <ExternalLink size={12} className="opacity-70" />
      </a>
    </Badge>
  );
}

export default SourceBadge;
