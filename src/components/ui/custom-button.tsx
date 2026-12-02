import type { ComponentPropsWithoutRef, ReactElement } from "react";
import type { VariantProps } from "class-variance-authority";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CustomButtonProps
  extends
    ComponentPropsWithoutRef<"button">,
    VariantProps<typeof buttonVariants> {
  render?: ReactElement;
}

const CustomButton = ({
  className,
  size,
  variant,
  children,
  render,
  ...props
}: CustomButtonProps) => {
  const isIcon = size?.toString().startsWith("icon");
  const isLink = variant === "link";

  return (
    <Button
      nativeButton={!render}
      render={render}
      size={size}
      variant={variant}
      className={cn(
        "cursor-target rounded-none text-xs font-medium tracking-wider no-underline hover:no-underline",
        !isIcon && !isLink && "w-full p-7 lg:p-6",
        className,
      )}
      {...props}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
