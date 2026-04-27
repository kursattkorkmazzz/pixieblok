"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NAV_ITEMS } from "@/config/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={(isOpen) => setOpen(isOpen)}>
      <SheetTrigger
        aria-label="Menüyü aç"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
      >
        <Menu className="h-5 w-5" />
      </SheetTrigger>

      <SheetContent side="right" className="w-72 p-0">
        <SheetHeader className="border-b border-border px-4 py-4">
          <SheetTitle className="text-base font-semibold">Pixieblok</SheetTitle>
        </SheetHeader>

        <nav className="overflow-y-auto h-full pb-16">
          <Accordion>
            {NAV_ITEMS.map((item) =>
              item.groups ? (
                /* Alt kategorili menü — Accordion */
                <AccordionItem key={item.label} value={item.label}>
                  <AccordionTrigger className="px-4 text-sm font-medium hover:no-underline">
                    {item.label}
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4 [&_a]:no-underline">
                    <div className="flex flex-col gap-4">
                      {item.groups.map((group) => (
                        <div key={group.label}>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            {group.label}
                          </p>
                          <ul className="space-y-2">
                            {group.items.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="text-sm text-foreground transition-colors hover:text-primary"
                                  onClick={() => setOpen(false)}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                /* Direkt link */
                <div
                  key={item.label}
                  className="border-b border-border px-2 py-1 last:border-0"
                >
                  <Link
                    href={item.href!}
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "w-full justify-start text-sm font-medium",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </div>
              ),
            )}
          </Accordion>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
