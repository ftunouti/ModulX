"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { Input } from "@/components/ui";
import { Separator } from "@/components/ui/separator";

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex h-screen w-64 flex-col border-r bg-sidebar",
      className
    )}
    {...props}
  />
));
Sidebar.displayName = "Sidebar";

const SidebarHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex h-16 shrink-0 items-center border-b", className)} {...props} />
);
SidebarHeader.displayName = "SidebarHeader";

const SidebarFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex shrink-0 items-center border-t p-2",
      className
    )}
    {...props}
  />
);
SidebarFooter.displayName = "SidebarFooter";

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-1 overflow-y-auto px-3 py-4", className)}
    {...props}
  />
));
SidebarContent.displayName = "SidebarContent";

const SidebarGroup = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("relative space-y-2", className)} {...props} />
);
SidebarGroup.displayName = "SidebarGroup";

const SidebarGroupLabel = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-ring/70",
      className
    )}
    {...props}
  />
);
SidebarGroupLabel.displayName = "SidebarGroupLabel";

const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("space-y-1", className)} {...props} />
));
SidebarGroupContent.displayName = "SidebarGroupContent";

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn("flex w-full flex-col gap-1", className)}
    {...props}
  />
));
SidebarMenu.displayName = "SidebarMenu";

const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("group/menu-item relative", className)} {...props} />
));
SidebarMenuItem.displayName = "SidebarMenuItem";

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    isActive?: boolean;
    variant?: "default" | "outline";
    size?: "sm" | "md" | "lg";
  }
>(({ className, asChild = false, isActive = false, variant = "default", size = "sm", ...props }, ref) => {
  const Comp = asChild ? "button" : "button";

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-button"
      data-active={isActive}
      className={cn(
        "flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-sm outline-none ring-sidebar-ring",
        "data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        "focus-visible:ring-2",
        "data-[state=active]:bg-sidebar-accent data-[state=active]:text-sidebar-accent-foreground",
        "data-[variant=default]:bg-transparent",
        "data-[variant=outline]:bg-transparent",
        "group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:p-2",
        className
      )}
      {...props}
    />
  );
});
SidebarMenuButton.displayName = "SidebarMenuButton";

const SidebarMenuSub = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn("mx-2 flex w-full flex-col space-y-1 p-2", className)}
    {...props}
  />
));
SidebarMenuSub.displayName = "SidebarMenuSub";

const SidebarMenuSubItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("", className)} {...props} />
));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";

const SidebarMenuSubButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    isActive?: boolean;
  }
>(({ className, asChild = false, isActive = false, ...props }, ref) => {
  const Comp = asChild ? "button" : "button";

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-sub-button"
      data-active={isActive}
      className={cn(
        "flex w-full items-center gap-2 overflow-hidden rounded-md px-2 py-1.5 text-sm outline-none ring-sidebar-ring",
        "data-[state=active]:bg-sidebar-accent data-[state=active]:text-sidebar-accent-foreground",
        "focus-visible:ring-2",
        "group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:p-2",
        className
      )}
      {...props}
    />
  );
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";

const SidebarMenuSkeleton = ({
  className,
  showIcon = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  showIcon?: boolean;
}) => (
  <div
    className={cn(
      "rounded-md h-8 flex items-center gap-2 overflow-hidden bg-muted px-3",
      className
    )}
    {...props}
  >
    {showIcon && (
      <div className="size-4 rounded bg-muted-foreground/20 animate-pulse" />
    )}
    <div className="h-4 w-[--skeleton-width] flex-1 bg-muted-foreground/20 animate-pulse" />
  </div>
);
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";

const SidebarMenuButtonIcon = ({
  className,
  ...props
}: React.ComponentProps<"span"> & {
  size?: number;
}) => (
  <span
    className={cn("flex size-5 shrink-0 items-center justify-center", className)}
    {...props}
  />
);
SidebarMenuButtonIcon.displayName = "SidebarMenuButtonIcon";

const SidebarToggle = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, onClick, ...props }, ref) => (
  <Button
    ref={ref}
    variant="ghost"
    size="sm"
    className={cn("h-7 w-7", className)}
    onClick={onClick}
    {...props}
  >
    <span className="sr-only">Toggle sidebar</span>
  </Button>
));
SidebarToggle.displayName = "SidebarToggle";

export {
  Sidebar,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarMenuSkeleton,
  SidebarMenuButtonIcon,
  SidebarToggle,
};