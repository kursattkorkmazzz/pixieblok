"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { NAV_ITEMS } from "@/config/navigation";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { HeaderIcons } from "./header-icons";

export function Header() {
  const [isHovered, setIsHovered] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState<string | null>(null);

  const isOpen = activeNavItem !== null;
  const showWhiteBg = isHovered || isOpen;
  const megaItem = NAV_ITEMS.find((i) => i.label === activeNavItem);

  return (
    <header
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveNavItem(null);
      }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-200",
        showWhiteBg ? "bg-white shadow-sm" : "bg-transparent",
      )}
    >
      <div className="h-16 px-6 max-w-7xl mx-auto flex items-center">
        {/* ── Mobile layout (md altı) ── */}
        <div className="flex w-full items-center justify-between md:hidden">
          {/* Sol: Profile */}
          <ButtonLink href="/account" size="icon" aria-label="Hesabım">
            <User className="h-5 w-5" />
          </ButtonLink>

          {/* Orta: Logo */}
          <Link href="/" className="font-semibold text-lg tracking-tight">
            Pixieblok
          </Link>

          {/* Sağ: Sepet + Hamburger */}
          <div className="flex items-center gap-1">
            <ButtonLink href="/cart" size="icon" aria-label="Sepetim">
              <ShoppingCart className="h-5 w-5" />
            </ButtonLink>
            <MobileNav />
          </div>
        </div>

        {/* ── Desktop layout (md ve üzeri) ── */}
        <div className="hidden md:flex w-full items-center justify-between">
          {/* Sol: Logo */}
          <Link
            href="/"
            className="font-semibold text-lg tracking-tight shrink-0"
          >
            Pixieblok
          </Link>

          {/* Orta: Nav */}
          <DesktopNav
            activeItem={activeNavItem}
            onActiveChange={setActiveNavItem}
          />

          {/* Sağ: İkonlar */}
          <HeaderIcons />
        </div>
      </div>

      {/* ── Mega menu paneli (sadece desktop) ── */}
      {megaItem?.groups && (
        <div className="hidden md:block border-t border-border bg-white">
          <div className="max-w-screen-xl mx-auto px-6 py-6 flex gap-12">
            {megaItem.groups.map((group) => (
              <div key={group.label}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground select-none">
                  {group.label}
                </p>
                <ul className="space-y-2">
                  {group.items.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground transition-colors hover:text-primary"
                        onClick={() => setActiveNavItem(null)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
