"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, type DayPickerProps } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

function Calendar({ className, ...props }: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      className={cn(
        "p-3",
        className
      )}
      mode="single"
      modifiers={{
        selected: {
          style: "bg-primary-700 text-white rounded-md",
        },
        disabled: {
          style: "text-muted-foreground opacity-50",
        },
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

function CalendarHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-between", className)} {...props} />;
}
CalendarHeader.displayName = "CalendarHeader";

function CalendarTitle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("font-semibold", className)} {...props} />;
}
CalendarTitle.displayName = "CalendarTitle";

function CalendarPrev({ className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn("h-7 w-7", className)}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
      <span className="sr-only">Previous month</span>
    </Button>
  );
}
CalendarPrev.displayName = "CalendarPrev";

function CalendarNext({ className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn("h-7 w-7", className)}
      {...props}
    >
      <ChevronRight className="h-4 w-4" />
      <span className="sr-only">Next month</span>
    </Button>
  );
}
CalendarNext.displayName = "CalendarNext";

function CalendarDay({ className, ...props }: React.ComponentProps<typeof DayPicker.Day>) {
  return (
    <DayPicker.Day
      className={cn(
        "p-3 text-sm aria-selected:bg-primary-700 aria-selected:text-white rounded-md first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none",
        className
      )}
      {...props}
    />
  );
}
CalendarDay.displayName = "CalendarDay";

export {
  Calendar,
  CalendarHeader,
  CalendarTitle,
  CalendarPrev,
  CalendarNext,
  CalendarDay,
};