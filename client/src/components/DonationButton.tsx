import * as React from "react";
import { Heart } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const donationButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold text-white bg-gradient-to-r from-primary to-secondary shadow-lg hover:shadow-xl hover:scale-105 hover:from-primary/95 hover:to-secondary/95 transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg",
  {
    variants: {
      variant: {
        header: "text-base py-3 px-6",
        hero: "text-lg sm:text-xl py-3 px-6 tracking-wider w-full sm:w-auto",
      },
    },
    defaultVariants: {
      variant: "header",
    },
  }
);

function DonationButton({
  className,
  variant,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof donationButtonVariants>) {
  return (
    <button
      className={cn(donationButtonVariants({ variant, className }))}
      aria-label="Donate Now"
      {...props}
    >
      <Heart className="w-5 h-5 ml-4" />
      Donate Now
    </button>
  );
}

export default DonationButton;
