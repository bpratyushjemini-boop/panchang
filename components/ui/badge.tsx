import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-xl border border-transparent px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-2xs",
        secondary:
          "bg-secondary text-secondary-foreground border border-border/60",
        destructive:
          "bg-destructive/15 text-destructive border border-destructive/25",
        outline:
          "border-border/90 bg-card text-foreground shadow-2xs",
        ghost:
          "hover:bg-muted text-muted-foreground",
        link: "text-primary underline-offset-4 hover:underline font-bold",
        gold: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30",
        terracotta: "bg-amber-700/15 text-amber-800 dark:text-amber-200 border border-amber-700/30",
        success: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
