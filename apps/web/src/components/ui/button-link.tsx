import Link, { type LinkProps } from "next/link"
import { type ComponentProps } from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, keyof LinkProps> &
  LinkProps &
  VariantProps<typeof buttonVariants> & {
    className?: string
  }

/**
 * Next.js Link bileşenini button stiliyle render eder.
 * Icon butonlar için size="icon", nav linkleri için varsayılan size kullanılır.
 */
export function ButtonLink({
  className,
  variant = "ghost",
  size = "default",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
