"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Check, ChefHat, Sparkles, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { router } from "@inertiajs/react"

// Icon mapping for backend-provided icon names
const iconMap: Record<string, LucideIcon> = {
  'chef-hat': ChefHat,
  'sparkles': Sparkles,
}

function getIcon(iconName: string | React.ReactNode): React.ReactNode {
  // If already a React node, return as is
  if (typeof iconName !== 'string') {
    return iconName
  }

  // Map string to Lucide icon component
  const Icon = iconMap[iconName]
  return Icon ? (
    <Icon className="w-7 h-7 relative z-10 text-zinc-600 dark:text-zinc-400" />
  ) : null
}

interface Feature {
  name: string
  description: string
  included: boolean
}

interface Price {
    price: number;
    stripe_price_id: string;
}
interface PricingTier {
    name: string;
    stripe_product_id: string;
    icon: string;
    price: {
        monthly: Price;
        yearly: Price;
    };
    description: string;
    features: Feature[];
    highlight?: boolean;
    badge?: string;
}

interface PricingSectionProps {
  tiers: PricingTier[]
  currentPrice: string
  cancelAtPeriodEnd: boolean
  className?: string
}

function PricingSection({ tiers, currentPrice, cancelAtPeriodEnd, className }: PricingSectionProps) {
  const hasYearlyPlans = tiers.some(tier => tier.price.yearly?.stripe_price_id)
  const [isYearly, setIsYearly] = useState(false)

  const buttonStyles = {
    default: cn(
      "h-12 bg-white dark:bg-zinc-900",
      "hover:bg-zinc-50 dark:hover:bg-zinc-800",
      "text-zinc-900 dark:text-zinc-100",
      "border border-zinc-200 dark:border-zinc-800",
      "hover:border-zinc-300 dark:hover:border-zinc-700",
      "shadow-sm hover:shadow-md",
      "text-sm font-medium",
    ),
    highlight: cn(
      "h-12 bg-zinc-900 dark:bg-zinc-100",
      "hover:bg-zinc-800 dark:hover:bg-zinc-300",
      "text-white dark:text-zinc-900",
      "shadow-[0_1px_15px_rgba(0,0,0,0.1)]",
      "hover:shadow-[0_1px_20px_rgba(0,0,0,0.15)]",
      "font-semibold text-base",
    ),
  }

  const badgeStyles = cn(
    "px-4 py-1.5 text-sm font-medium",
    "bg-zinc-900 dark:bg-zinc-100",
    "text-white dark:text-zinc-900",
    "border-none shadow-lg",
  )

  return (
    <section
      className={cn(
        "relative bg-background text-foreground",
        "px-4",
        "overflow-hidden",
        className,
      )}
    >
      <div className="w-full max-w-5xl mx-auto">
        {hasYearlyPlans && (
          <div className="flex flex-col items-center gap-4 mb-12">
            <div className="inline-flex items-center p-1.5 bg-white dark:bg-zinc-800/50 rounded-full border border-zinc-200 dark:border-zinc-700 shadow-sm">
              {["Monthly", "Yearly"].map((period) => (
                <button
                  key={period}
                  onClick={() => setIsYearly(period === "Yearly")}
                  className={cn(
                    "px-8 py-2.5 text-sm font-medium rounded-full transition-all duration-300",
                    (period === "Yearly") === isYearly
                      ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-lg"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100",
                  )}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={cn(
          "grid gap-8",
          tiers.length === 1
            ? "grid-cols-1 max-w-md mx-auto"
            : "grid-cols-1 md:grid-cols-2"
        )}>
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative group backdrop-blur-sm",
                "rounded-3xl transition-all duration-300",
                "flex flex-col",
                tier.highlight
                  ? "bg-gradient-to-b from-zinc-100/80 to-transparent dark:from-zinc-400/[0.15]"
                  : "bg-white dark:bg-zinc-800/50",
                "border",
                tier.highlight
                  ? "border-zinc-400/50 dark:border-zinc-400/20 shadow-xl"
                  : "border-zinc-200 dark:border-zinc-700 shadow-md",
                "hover:translate-y-0 hover:shadow-lg",
              )}
            >
              {tier.badge && tier.highlight && (
                <div className="absolute -top-4 left-6">
                  <Badge className={badgeStyles}>{tier.badge}</Badge>
                </div>
              )}

              <div className="p-8 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={cn(
                      "p-3 rounded-xl",
                      tier.highlight
                        ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400",
                    )}
                  >
                    {getIcon(tier.icon)}
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    {tier.name}
                  </h3>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
                      ${isYearly ? tier.price.yearly.price : tier.price.monthly.price}
                    </span>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400">
                      /{isYearly ? "year" : "month"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {tier.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {tier.features.map((feature) => (
                    <div key={feature.name} className="flex gap-4">
                      <div
                        className={cn(
                          "mt-1 p-0.5 rounded-full transition-colors duration-200",
                          feature.included
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-zinc-400 dark:text-zinc-600",
                        )}
                      >
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {feature.name}
                        </div>
                        <div className="text-sm text-zinc-500 dark:text-zinc-400">
                          {feature.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 pt-0 mt-auto">
                {((isYearly && currentPrice === tier.price.yearly.stripe_price_id) || (!isYearly && currentPrice === tier.price.monthly.stripe_price_id)) && !cancelAtPeriodEnd ? (
                  <Button
                    onClick={() => {
                      router.post(route('checkout.cancel-subscription'), {
                        stripeProductId: tier.stripe_product_id,
                        stripePriceId: isYearly
                          ? tier.price.yearly.stripe_price_id
                          : tier.price.monthly.stripe_price_id,
                      })
                    }}
                    className={cn(
                      "w-full relative transition-all duration-300",
                      "h-12 bg-red-600 hover:bg-red-700",
                      "text-white",
                      "border border-red-600 hover:border-red-700",
                      "shadow-sm hover:shadow-md",
                      "text-sm font-medium",
                    )}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Cancel Subscription
                    </span>
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      router.get(route(currentPrice && !cancelAtPeriodEnd ? 'checkout.swap' : 'checkout'), {
                        stripeProductId: tier.stripe_product_id,
                        stripePriceId: isYearly
                          ? tier.price.yearly.stripe_price_id
                          : tier.price.monthly.stripe_price_id
                      })
                    }}
                    className={cn(
                      "w-full relative transition-all duration-300",
                      tier.highlight
                        ? buttonStyles.highlight
                        : buttonStyles.default,
                    )}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {tier.highlight ? (
                        <>
                          Get started
                          <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Buy now
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </span>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { PricingSection }

