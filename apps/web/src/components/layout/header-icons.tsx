"use client"

import { ShoppingCart, User } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"

interface HeaderIconsProps {
  cartCount?: number
}

export function HeaderIcons({ cartCount = 0 }: HeaderIconsProps) {
  return (
    <div className="flex items-center gap-1">
      <ButtonLink href="/account" size="icon" aria-label="Hesabım">
        <User className="h-5 w-5" />
      </ButtonLink>

      <ButtonLink href="/cart" size="icon" aria-label="Sepetim" className="relative">
        <ShoppingCart className="h-5 w-5" />
        {cartCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
            {cartCount}
          </span>
        )}
      </ButtonLink>
    </div>
  )
}
