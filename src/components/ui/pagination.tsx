"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

const Pagination = ({
  className,
  ...props
}: React.ComponentProps<"nav">) => (
  <nav
    className={cn("flex items-center gap-1", className)}
    {...props}
    aria-label="Pagination"
  />
);
Pagination.displayName = "Pagination";

const PaginationContent = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn("flex items-center gap-1", className)}
    {...props}
  />
));
PaginationContent.displayName = "PaginationContent";

const PaginationItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("", className)} {...props} />
));
PaginationItem.displayName = "PaginationItem";

const PaginationLink = ({
  className,
  isActive,
  size = "sm",
  ...props
}: React.ComponentProps<"a"> & {
  isActive?: boolean;
  size?: "sm" | "md" | "lg";
}) => (
  <a
    className={cn(
      "flex h-9 w-9 items-center justify-center text-sm font-medium rounded-md",
      "bg-background text-foreground",
      isActive
        ? "bg-primary text-primary-foreground hover:bg-primary/90"
        : "hover:bg-accent hover:text-accent-foreground",
      className
    )}
    aria-current={isActive ? "page" : undefined}
    {...props}
  />
);
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({
  className,
  size = "sm",
  ...props
}: React.ComponentProps<typeof Button> & {
  size?: "sm" | "md" | "lg";
}) => (
  <Button
    variant="outline"
    size={size}
    className={cn("gap-1 pl-2.5", className)}
    {...props}
    aria-label="Go to previous page"
  >
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </Button>
);
PaginationPrevious.displayName = "PaginationPrevious";

const PaginationNext = ({
  className,
  size = "sm",
  ...props
}: React.ComponentProps<typeof Button> & {
  size?: "sm" | "md" | "lg";
}) => (
  <Button
    variant="outline"
    size={size}
    className={cn("gap-1 pr-2.5", className)}
    {...props}
    aria-label="Go to next page"
  >
    <ChevronRight className="h-4 w-4" />
    <span>Next</span>
  </Button>
);
PaginationNext.displayName = "PaginationNext";

const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<"span">) => (
  <span
    className={cn("flex h-9 w-9 items-center justify-center text-sm text-muted-foreground", className)}
    {...props}
    aria-hidden="true"
  />
);
PaginationEllipsis.displayName = "PaginationEllipsis";

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};