export const actionBase =
  "inline-flex max-w-full min-w-0 items-center justify-center rounded-4xl text-start text-sm font-medium [overflow-wrap:anywhere] whitespace-normal"

export const defaultActionSize = "min-h-9 gap-1.5"

export const actionVariants = {
  default: "adaptive-button-default",
  outline: "adaptive-button-outline",
  secondary: "adaptive-button-secondary",
  ghost: "adaptive-button-ghost",
  destructive: "adaptive-button-destructive",
  link: "adaptive-button-link",
} as const
