"use client"

import { Link } from "@inertiajs/react"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
  Github,
  ArrowUpRight,
  Sparkles,
  Zap,
  Palette,
  Code,
  LineChart,
  MessageSquare,
  Check,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import { useState, useRef } from "react"
// @ts-ignore
import confetti from "canvas-confetti"
import { smoothScrollToElement } from "@/lib/smooth-scroll"
import { CircularTestimonials } from "@/components/ui/circular-testimonials"
import { InfiniteSlider } from "@/components/ui/infinite-slider"
import FAQs from "@/components/ui/faqs-component"
import DisplayCards from "@/components/ui/display-cards"
import { ContainerScroll } from "@/components/ui/container-scroll-animation"

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

const demoPlans = [
  {
    name: "STARTER",
    price: "50",
    yearlyPrice: "40",
    period: "per month",
    features: [
      "Up to 10 projects",
      "Basic analytics",
      "48-hour support response time",
      "Limited API access",
      "Community support",
    ],
    description: "Perfect for individuals and small projects",
    buttonText: "Start Free Trial",
    href: "/sign-up",
    isPopular: false,
  },
  {
    name: "PROFESSIONAL",
    price: "99",
    yearlyPrice: "79",
    period: "per month",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "24-hour support response time",
      "Full API access",
      "Priority support",
      "Team collaboration",
      "Custom integrations",
    ],
    description: "Ideal for growing teams and businesses",
    buttonText: "Get Started",
    href: "/sign-up",
    isPopular: true,
  },
  {
    name: "ENTERPRISE",
    price: "299",
    yearlyPrice: "239",
    period: "per month",
    features: [
      "Everything in Professional",
      "Custom solutions",
      "Dedicated account manager",
      "1-hour support response time",
      "SSO Authentication",
      "Advanced security",
      "Custom contracts",
      "SLA agreement",
    ],
    description: "For large organizations with specific needs",
    buttonText: "Contact Sales",
    href: "/contact",
    isPopular: false,
  },
];

const testimonials = [
  {
    quote: "Working with this design studio was an absolute game-changer for our business. Their attention to detail and creative vision helped us stand out in a crowded market.",
    name: "Sarah Johnson",
    designation: "CEO, TechStart Inc.",
    src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face"
  },
  {
    quote: "The team's ability to translate our complex ideas into beautiful, user-friendly designs exceeded all our expectations. We couldn't be happier with the results.",
    name: "Michael Chen",
    designation: "Product Manager, InnovateCo",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
  },
  {
    quote: "From concept to launch, the entire process was seamless. Their expertise in both design and development made our project a huge success.",
    name: "Emily Rodriguez",
    designation: "Founder, Creative Solutions",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
  },
  {
    quote: "The level of professionalism and creativity this team brings to every project is unmatched. They truly understand how to create designs that convert.",
    name: "David Thompson",
    designation: "Marketing Director, GrowthCorp",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
  }
];

export function DesignAgency() {
  const [isMonthly, setIsMonthly] = useState(true);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const switchRef = useRef<HTMLButtonElement>(null);

  const handleToggle = (checked: boolean) => {
    setIsMonthly(!checked);
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      confetti({
        particleCount: 50,
        spread: 60,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight,
        },
        colors: [
          "hsl(var(--primary))",
          "hsl(var(--accent))",
          "hsl(var(--secondary))",
          "hsl(var(--muted))",
        ],
        ticks: 200,
        gravity: 1.2,
        decay: 0.94,
        startVelocity: 30,
        shapes: ["circle"],
      });
    }
  };

  const handleSmoothScroll = (elementId: string) => {
    smoothScrollToElement(elementId, { duration: 0 });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background w-full overflow-x-hidden">
      <main className="flex-1">
        {/* Hero Section with Container Scroll Animation */}
        <section className="w-full overflow-hidden -mt-36 pt-32">
          <ContainerScroll
            titleComponent={
              <>
                <h1 className="text-6xl font-semibold text-foreground dark:text-white">
                  Do it {" "}
                  <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                    like this, {""}
                  </span>
                  not that.
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto mt-6">
                  Our award-winning team crafts beautiful, functional designs that drive growth and engagement.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row justify-center mt-8">
                  <Button
                    size="lg"
                    className="rounded-3xl group mb-4"
                    onClick={() => handleSmoothScroll('contact')}
                  >
                    Get Started
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </motion.span>
                  </Button>
                </div>
              </>
            }
          >
            <img
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400&h=720&fit=crop&crop=center"
              alt="Hero Image"
              className="absolute inset-0 w-full h-full object-cover rounded-2xl"
              draggable={false}
            />
          </ContainerScroll>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container px-4 md:px-6 rounded-3xl mx-auto"
          >
            <div className="flex flex-col items-center justify-center space-y-4 text-center py-10">
              <div className="space-y-3">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                >
                  Meals made for you
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                >
                  We've got you covered.
                </motion.p>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center"
            >
              <CircularTestimonials
                testimonials={testimonials}
                autoplay={true}
                colors={{
                  name: "hsl(var(--foreground))",
                  designation: "hsl(var(--muted-foreground))",
                  testimony: "hsl(var(--foreground))",
                  arrowBackground: "hsl(var(--primary))",
                  arrowForeground: "hsl(var(--primary-foreground))",
                  arrowHoverBackground: "hsl(var(--primary) / 0.8)",
                }}
                fontSizes={{
                  name: "1.75rem",
                  designation: "1rem",
                  quote: "1.125rem",
                }}
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Infinite Slider Section */}
        <section id="partners" className="w-full py-12 md:py-16 lg:py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container px-4 md:px-6 rounded-3xl mx-auto"
          >
            <div className="flex flex-col items-center justify-center space-y-4 text-center py-10">
              <div className="space-y-3">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                >
                  Generate in minutes
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                >
                  Hundreds of meals to meet your personal needs.
                </motion.p>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="py-8"
            >
              {/* First Slider - Left to Right */}
              <InfiniteSlider duration={30} durationOnHover={60} gap={32}>
                {[
                  {
                    name: "TechCorp",
                    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "InnovateLab",
                    logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "DigitalFlow",
                    logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "CreativeStudio",
                    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "FutureTech",
                    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "DesignHub",
                    logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "WebCraft",
                    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "PixelPerfect",
                    logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=100&fit=crop&crop=center"
                  }
                ].map((partner, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center w-64 h-32 bg-background border border-muted rounded-2xl p-6 hover:shadow-md transition-shadow"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                ))}
              </InfiniteSlider>

              {/* Second Slider - Right to Left (Opposite Direction) */}
              <InfiniteSlider duration={35} durationOnHover={70} gap={32} reverse={true} className="mt-8">
                {[
                  {
                    name: "DataViz",
                    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "CloudTech",
                    logo: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "MobileFirst",
                    logo: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "AICorp",
                    logo: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "BlockChain",
                    logo: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "CyberSec",
                    logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "GreenTech",
                    logo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "FinTech",
                    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=100&fit=crop&crop=center"
                  }
                ].map((partner, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center w-64 h-32 bg-background border border-muted rounded-2xl p-6 hover:shadow-md transition-shadow"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                ))}
              </InfiniteSlider>

              {/* Third Slider - Left to Right */}
              <InfiniteSlider duration={40} durationOnHover={80} gap={32} className="mt-8">
                {[
                  {
                    name: "StartupHub",
                    logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "VentureLab",
                    logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "GrowthCo",
                    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "ScaleUp",
                    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "InnovateX",
                    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "NextGen",
                    logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "FutureLab",
                    logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=100&fit=crop&crop=center"
                  },
                  {
                    name: "TechVenture",
                    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=100&fit=crop&crop=center"
                  }
                ].map((partner, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center w-64 h-32 bg-background border border-muted rounded-2xl p-6 hover:shadow-md transition-shadow"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                ))}
              </InfiniteSlider>
            </motion.div>
          </motion.div>
        </section>

        {/* Work Section */}
        <section id="work" className="w-full py-12 md:py-24 lg:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container px-4 md:px-6 rounded-3xl mx-auto"
          >
            <div className="flex flex-col items-center justify-center space-y-4 text-center py-10">
              <div className="space-y-3">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                >
                  Food made simple
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                >
                  Only 3 steps to get ready-made, customized recipes sets.
                </motion.p>
              </div>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 py-12 max-w-7xl"
            >
              {[
                {
                  step: 1,
                  title: "Choose Your Preferences",
                  description: "Select your dietary preferences, allergies, and favorite cuisines to personalize your experience",
                  image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&crop=center",
                  category: "Step 1"
                },
                {
                  step: 2,
                  title: "Get Customized Recipes",
                  description: "Receive personalized recipe recommendations tailored to your taste and dietary needs",
                  image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&crop=center",
                  category: "Step 2"
                },
                {
                  step: 3,
                  title: "Cook & Enjoy",
                  description: "Follow our easy-to-follow instructions and create delicious meals in your own kitchen",
                  image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&crop=center",
                  category: "Step 3"
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                  className="group relative overflow-hidden rounded-3xl border bg-background/80 shadow-sm transition-all hover:shadow-md w-full"
                >
                  <div className="relative">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg shadow-lg">
                        {step.step}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="inline-block rounded-3xl bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
                        {step.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{step.description}</p>
                    <div className="flex items-center justify-between">
                      <Link href="#" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
                        Learn More
                      </Link>
                      <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                        <ArrowUpRight className="h-4 w-4 text-primary" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container px-4 md:px-6 rounded-3xl mx-auto"
          >
            <div className="text-center space-y-4 mb-12 py-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block rounded-3xl bg-muted px-3 py-1 text-sm"
              >
                Pricing
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
              >
                Simple, Transparent Pricing
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
              >
                Choose the plan that works for you. All plans include access to our platform, lead generation tools, and dedicated support.
              </motion.p>
            </div>

            <div className="flex justify-center mb-10">
              <label className="relative inline-flex items-center cursor-pointer">
                <Label>
                  <Switch
                    ref={switchRef as any}
                    checked={!isMonthly}
                    onCheckedChange={handleToggle}
                    className="relative"
                  />
                </Label>
              </label>
              <span className="ml-2 font-semibold">
                Annual billing <span className="text-primary">(Save 20%)</span>
              </span>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-12"
            >
              {demoPlans.map((plan, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  initial={{ y: 50, opacity: 1 }}
                  whileInView={
                    isDesktop
                      ? {
                          y: plan.isPopular ? -20 : 0,
                          opacity: 1,
                          x: index === 2 ? -30 : index === 0 ? 30 : 0,
                          scale: index === 0 || index === 2 ? 0.94 : 1.0,
                        }
                      : {}
                  }
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.6,
                    type: "spring",
                    stiffness: 100,
                    damping: 30,
                    delay: 0.4,
                    opacity: { duration: 0.5 },
                  }}
                  className={cn(
                    `rounded-2xl border-[1px] p-6 bg-background text-center lg:flex lg:flex-col lg:justify-center relative`,
                    plan.isPopular ? "border-primary border-2" : "border-border",
                    "flex flex-col",
                    !plan.isPopular && "mt-5",
                    index === 0 || index === 2
                      ? "z-0 transform translate-x-0 translate-y-0 -translate-z-[50px] rotate-y-[10deg]"
                      : "z-10",
                    index === 0 && "origin-right",
                    index === 2 && "origin-left"
                  )}
                >
                  {plan.isPopular && (
                    <div className="absolute top-0 right-0 bg-primary py-0.5 px-2 rounded-bl-xl rounded-tr-xl flex items-center">
                      <Star className="text-primary-foreground h-4 w-4 fill-current" />
                      <span className="text-primary-foreground ml-1 font-sans font-semibold">
                        Popular
                      </span>
                    </div>
                  )}
                  <div className="flex-1 flex flex-col">
                    <p className="text-base font-semibold text-muted-foreground">
                      {plan.name}
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-x-2">
                      <span className="text-5xl font-bold tracking-tight text-foreground">
                        ${isMonthly ? plan.price : plan.yearlyPrice}
                      </span>
                      {plan.period !== "Next 3 months" && (
                        <span className="text-sm font-semibold leading-6 tracking-wide text-muted-foreground">
                          / {plan.period}
                        </span>
                      )}
                    </div>

                    <p className="text-xs leading-5 text-muted-foreground">
                      {isMonthly ? "billed monthly" : "billed annually"}
                    </p>

                    <ul className="mt-5 gap-2 flex flex-col">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                          <span className="text-left">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <hr className="w-full my-4" />

                    <Link
                      href={plan.href}
                      className={cn(
                        "inline-flex items-center justify-center rounded-3xl border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                        "group relative w-full gap-2 overflow-hidden text-lg font-semibold tracking-tighter",
                        "transform-gpu ring-offset-current transition-all duration-300 ease-out hover:ring-2 hover:ring-primary hover:ring-offset-1 hover:bg-primary hover:text-primary-foreground",
                        plan.isPopular
                          ? "bg-primary text-primary-foreground"
                          : "bg-background text-foreground border-input"
                      )}
                    >
                      {plan.buttonText}
                    </Link>
                    <p className="mt-6 text-xs leading-5 text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* FAQs Section */}
        <FAQs />
      </main>

      {/* Footer */}
      <footer className="w-full border-t">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="container grid gap-3 px-4 py-10 md:px-6 lg:grid-cols-5 mx-auto"
        >
          <div className="space-y-3">
            <Link href="/" className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="h-10 w-10 rounded-3xl bg-primary flex items-center justify-center"
              >
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </motion.div>
              <span className="font-bold text-xl">Studio</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              We create beautiful, functional designs that help businesses grow and connect with their audience.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: <Instagram className="h-5 w-5" />, label: "Instagram" },
                { icon: <Twitter className="h-5 w-5" />, label: "Twitter" },
                { icon: <Linkedin className="h-5 w-5" />, label: "LinkedIn" },
                { icon: <Github className="h-5 w-5" />, label: "GitHub" },
              ].map((social, index) => (
                <motion.div key={index} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    {social.icon}
                    <span className="sr-only">{social.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-medium">Company</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <button
                onClick={() => handleSmoothScroll('about')}
                className="text-muted-foreground hover:text-foreground text-left"
              >
                About Us
              </button>
              <button
                onClick={() => handleSmoothScroll('services')}
                className="text-muted-foreground hover:text-foreground text-left"
              >
                Services
              </button>
              <button
                onClick={() => handleSmoothScroll('work')}
                className="text-muted-foreground hover:text-foreground text-left"
              >
                Portfolio
              </button>
              <button
                onClick={() => handleSmoothScroll('contact')}
                className="text-muted-foreground hover:text-foreground text-left"
              >
                Contact
              </button>
            </nav>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-medium">Legal</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Privacy Policy
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Terms of Service
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Cookie Policy
              </Link>
            </nav>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-medium">Other Sites</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Personal Blog
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Design Resources
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Open Source
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Photography
              </Link>
            </nav>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-medium">Subscribe to our newsletter</h3>
            <p className="text-sm text-muted-foreground">
              Stay updated with our latest projects, design tips, and company news.
            </p>
            <form className="flex space-x-3">
              <Input type="email" placeholder="Enter your email" className="max-w-lg flex-1 rounded-3xl" />
              <Button type="submit" className="rounded-3xl">
                Subscribe
              </Button>
            </form>
          </div>
        </motion.div>
        <div className="border-t">
          <div className="container flex flex-col items-center justify-between gap-3 py-6 md:h-16 md:flex-row md:py-0 mx-auto">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Design Studio. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">Crafted with passion in New York City</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
