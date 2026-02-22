import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Since I don't have radix-ui installed, I'll implement a simple version without Slot for now or install it.
// Actually, I'll just use a standard button implementation for speed without Radix dependency if possible, 
// but Radix is standard for shadcn-like components. 
// I'll stick to simple HTML elements with Tailwind for now to avoid dependency hell, 
// unless I really need accessibility features immediately.
// The prompt asked for "Button: magnetic hover effect, red glow on hover".

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent-red)] text-white hover:bg-[var(--accent-red)]/90 shadow-[var(--glow-subtle)] hover:shadow-[var(--glow-red)] transition-all duration-300",
        destructive:
          "bg-red-500 text-destructive-foreground hover:bg-red-500/90",
        outline:
          "border border-[var(--border)] bg-transparent hover:bg-[var(--bg-glass)] hover:text-[var(--text-primary)]",
        secondary:
          "bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]/80",
        ghost: "hover:bg-[var(--bg-glass)] hover:text-[var(--text-primary)]",
        link: "text-primary underline-offset-4 hover:underline",
        glass: "glass-card hover:bg-[var(--bg-glass)]/80 text-white",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
