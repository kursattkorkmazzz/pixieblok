"use client"

import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/ui/button-link"
import { NAV_ITEMS } from "@/config/navigation"

interface DesktopNavProps {
  activeItem: string | null
  onActiveChange: (item: string | null) => void
}

export function DesktopNav({ activeItem, onActiveChange }: DesktopNavProps) {
  return (
    <nav className="flex items-center">
      {NAV_ITEMS.map((item) => (
        <div
          key={item.label}
          onMouseEnter={() => onActiveChange(item.groups ? item.label : null)}
        >
          {item.groups ? (
            /* Mega menu trigger — button (link değil) */
            <button
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                activeItem === item.label ? "text-primary" : "text-foreground"
              )}
            >
              {item.label}
            </button>
          ) : (
            /* Direkt link — ButtonLink */
            <ButtonLink
              href={item.href!}
              variant="ghost"
              size="default"
              className="text-sm font-medium text-foreground"
              onMouseEnter={() => onActiveChange(null)}
            >
              {item.label}
            </ButtonLink>
          )}
        </div>
      ))}
    </nav>
  )
}
