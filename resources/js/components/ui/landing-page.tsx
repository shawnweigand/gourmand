"use client"

import { Link, useForm, usePage } from "@inertiajs/react"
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
  Zap,
  Palette,
  Code,
  LineChart,
  MessageSquare,
  Check,
  Star,
  Music2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import { useState, useRef, useEffect } from "react"
// @ts-ignore
import confetti from "canvas-confetti"
import { smoothScrollToElement } from "@/lib/smooth-scroll"
import { CircularTestimonials } from "@/components/ui/circular-testimonials"
import { InfiniteSlider } from "@/components/ui/infinite-slider"
import FAQs from "@/components/ui/faqs-component"
import DisplayCards from "@/components/ui/display-cards"
import { ContainerScroll } from "@/components/ui/container-scroll-animation"
import { Skiper52 } from "@/components/ui/expand-on-hover"
import { SharedData } from "@/types"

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
    name: "Smoky Roasted Veggie Tacos",
    designation: "with Zesty Lime Crema",
    src: "/images/landing-page/cards/veggie-tacos.jpg",
    diet: "Vegan",
    allergy: "Gluten-free",
    cuisine: "Mexican",
    spice: 2,
    time: 20,
    calories: 300,
  },
  {
    name: "Sesame-Ginger Salmon Rice Bowl",
    designation: "with Pickled Cucumbers and Scallions",
    src: "/images/landing-page/cards/salmon-bowl.jpg",
    diet: "Pescetarian",
    allergy: "Dairy-free",
    cuisine: "Japanese",
    spice: 3,
    time: 45,
    calories: 520,
  },
  {
    name: "Spicy Zucchini Noodles",
    designation: "with Garlic-Parmesan Cream Sauce",
    src: "/images/landing-page/cards/zucchini-noodles.jpg",
    diet: "Keto",
    allergy: "Nut-free",
    cuisine: "Italian",
    spice: 4,
    time: 15,
    calories: 380,
  },
  {
    name: "Creamy Lentil & Spinach Curry",
    designation: "with Fragrant Basmati Rice",
    src: "/images/landing-page/cards/lentil-curry.jpg",
    diet: "Vegetarian",
    allergy: "Soy-free",
    cuisine: "Indian",
    spice: 1,
    time: 30,
    calories: 600,
  }
];

export function DesignAgency() {
  const [isMonthly, setIsMonthly] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const switchRef = useRef<HTMLButtonElement>(null);

  const { auth } = usePage<SharedData>().props

  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    mail_group: 'waitlist',
    redirect_url: window.location.href,
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('email.submit'), {
      onSuccess: () => {
        reset();
        setShowSuccess(true);

        // Trigger confetti animation
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: [
            "hsl(var(--primary))",
            "hsl(var(--accent))",
            "hsl(var(--secondary))",
            "hsl(var(--muted))",
            "#8B5CF6", // purple
            "#EC4899", // pink
          ],
          ticks: 300,
          gravity: 0.8,
          decay: 0.94,
          startVelocity: 30,
          shapes: ["circle", "square"],
        });

        // Hide success message after 5 seconds
        setTimeout(() => {
          setShowSuccess(false);
        }, 5000);
      },
      onError: (errors) => {
        console.error('Form submission errors:', errors);
      }
    });
  };

  useEffect(() => {
    // Load TikTok embed script if it doesn't already exist
    if (!document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.tiktok.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

//   useEffect(() => {
//     const handleMessage = function(event: MessageEvent) {
//       if (event.origin !== "https://platform.twitter.com") {
//         return;
//       }

//       if (!event.data || !event.data["twttr.embed"] || !event.data["twttr.embed"].params) {
//         return;
//       }

//       let params = event.data["twttr.embed"].params;

//       let i = parseInt(params[0].height);

//       if (i > 0) {
//         const element = document.getElementById("tweet_" + params[0].data.tweet_id) as HTMLIFrameElement | null;
//         if (element) {
//           element.height = i.toString();
//         }
//       }
//     };

//     window.addEventListener("message", handleMessage);

//     return () => {
//       window.removeEventListener("message", handleMessage);
//     };
//   }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background w-full overflow-x-hidden">
      <main className="flex-1">
        {/* Hero Section with Container Scroll Animation */}
        <section className="w-full overflow-hidden -mt-36 pt-32">
          <ContainerScroll
            titleComponent={
              <div className="mb-12">
                <h1 className="text-6xl font-semibold text-foreground dark:text-white">
                  No more {" "}
                  <i className="text-primary">
                    what should I make? {""}
                  </i>
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto mt-6">
                  Recieve personalized recipes, easy-to-folow instructions, and fresh ingredients in <i><u>minutes</u></i>.
                </p>
                <div className="flex justify-center mt-8">
                  <Link href={auth.user ? route('kitchen') : route('login')}>
                    <Button size="lg" className="rounded-3xl px-8 py-6 text-lg">
                      Try for Free
                      <ArrowRight className="ml-2 h-6 w-6" />
                    </Button>
                  </Link>
                </div>
              </div>
            }
          >
            <img
              src="/images/landing-page/recipe.png"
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
                  Only have 15 min? Dietary restrictions? Spice lover? We've got you covered with recipes that are tailored to your taste.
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

        {/* Expand on Hover Section */}
        <section className="w-full pt-6 pb-12 md:pt-12 md:pb-24 lg:pt-16 lg:pb-32 bg-muted/30">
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
                  Only 3 steps to get ready-made, customized recipe sets.
                </motion.p>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="py-8"
            >
              <Skiper52 />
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
                  Whatever you're craving
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                >
                  Limitless meals curated for you in <i><u>minutes</u></i>.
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
                    logo: "/images/landing-page/scroll/buddha-bowl.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/chickpea-salad.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/lamb-tagine.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/lemon-chicken.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/lentil-dahl.jpg"
                  }
                ].map((partner, index) => (
                  <img
                    key={index}
                    src={partner.logo}
                    alt="Partner logo"
                    className="w-64 h-48 object-cover rounded-2xl transition-all duration-300 hover:shadow-md"
                  />
                ))}
              </InfiniteSlider>

              {/* Second Slider - Right to Left (Opposite Direction) */}
              <InfiniteSlider duration={35} durationOnHover={70} gap={32} reverse={true} className="mt-8">
                {[
                  {
                    logo: "/images/landing-page/scroll/mushroom-stew.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/poke-bowl.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/shrimp-tostadas.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/thai-noodles.jpg"
                  },
                  {
                    logo: "/images/landing-page/scroll/vegan-tacos.jpg"
                  }
                ].map((partner, index) => (
                  <img
                    key={index}
                    src={partner.logo}
                    alt="Partner logo"
                    className="w-64 h-48 object-cover rounded-2xl transition-all duration-300 hover:shadow-md"
                  />
                ))}
              </InfiniteSlider>
            </motion.div>
          </motion.div>
        </section>

        {/* Work Section */}
        {/* <section id="work" className="w-full py-12 md:py-24 lg:py-32">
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
                  Only 3 steps to get ready-made, customized recipe sets.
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
                  description: "Unique and delicious meals based on how you like to eat. Just fill in your preferences and we'll take care of the rest.",
                  image: "/images/landing-page/steps/allergies.png",
                  category: "Step 1"
                },
                {
                  step: 2,
                  title: "Shop Your Ingredients",
                  description: "Recipe portion too small? Don't want to shop groceries? Add additional ingredients to your cart and checkout the exact ingredients you need with our Instacart integration, all in one place.",
                  image: "/images/landing-page/steps/ingredients.png",
                  category: "Step 2"
                },
                {
                  step: 3,
                  title: "Cook & Enjoy",
                  description: "Easy-to-follow instructions to create delicious meals in your own kitchen, step by step.",
                  image: "/images/landing-page/steps/instructions.png",
                  category: "Step 3"
                }
              ].map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <motion.div
                    variants={itemFadeIn}
                    className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-xl mb-6"
                  >
                    {step.step}
                  </motion.div>
                  <motion.div
                    variants={itemFadeIn}
                    whileHover={{ y: -10, transition: { duration: 0.3 } }}
                    className="group relative overflow-hidden rounded-3xl border border-black/5 transition-all w-full"
                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
                  >
                    <div className="relative">
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          style={{
                            objectPosition: step.image.includes('allergies.png') ? 'center 60% ' : 'center'
                          }}
                        />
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
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section> */}

        {/* Pricing Section */}
        {/* <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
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
        </section> */}

        {/* FAQs Section */}
        {/* <FAQs /> */}

        {/* About Section */}
        {/* <section id="final-cta" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 rounded-3xl mx-auto">
            <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 py-12 max-w-7xl">
              <div className="group relative overflow-hidden rounded-3xl border border-black/5 md:col-span-2"
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
              >
                <div className="relative">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&h=720&fit=crop&crop=center"
                      alt="Join Gourmand Community"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-2">
                    <span className="inline-block rounded-3xl bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
                      Join the Community
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Start Your Culinary Journey Today</h3>
                  <p className="text-muted-foreground text-base mb-4">
                    Get personalized recipes, cooking tips, and join a community of passionate home cooks. No more wondering what to make for dinner.
                  </p>
                  <Button size="lg" className="bg-purple-500 hover:bg-black rounded-xl">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div className="group relative overflow-hidden rounded-3xl border border-black/5"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
                >
                  <div className="relative">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&crop=center"
                        alt="Download App"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="inline-block rounded-3xl bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
                        Mobile App
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Download Our App</h3>
                    <p className="text-muted-foreground text-sm mb-4">Get recipes on the go with our mobile app.</p>
                    <Button variant="outline" size="sm" className="rounded-xl">
                      Coming Soon
                    </Button>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-3xl border border-black/5"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
                >
                  <div className="relative">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop&crop=center"
                        alt="Follow Social Media"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="inline-block rounded-3xl bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
                        Social Media
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Follow Our Journey</h3>
                    <p className="text-muted-foreground text-sm mb-4">See behind-the-scenes content and cooking tips.</p>
                    <Button variant="outline" size="sm" className="rounded-xl">
                      Follow Us
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* About Creator Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container px-4 md:px-6 rounded-3xl mx-auto"
          >
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center text-center space-y-6"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="relative w-40 h-40 rounded-full border-4 border-primary/20 overflow-hidden"
                >
                  <img
                    src="/images/landing-page/shawn.png"
                    alt="Creator"
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: 'center 70%',
                      transform: 'scale(2.5) translateX(-5%)'
                    }}
                  />
                </motion.div>

                <div className="space-y-4 text-left">
                  <p className="text-lg md:text-xl text-foreground leading-relaxed">
                    Hey 👋 I'm <span className="font-semibold">Shawn</span> and I built Gourmand because I needed a simple system to organize my meals.
                  </p>

                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    I'm not a natural cook- just a busy developer who loves to eat good, whole food meals. Gourmand solved this for me by creating recipes for exactly what I was craving that are simple enough for even a beginner to make. It's literally like having a personal 👨‍🍳 in my kitchen.
                  </p>

                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    My hope is that this app improves your life as much as it has improved mine.
                  </p>

                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    (PS check out my other projects if you're interested 😉)
                  </p>

                  <p className="text-lg md:text-xl text-foreground font-semibold mt-6">
                    - Shawn Weigand
                  </p>
                </div>

                <div className="pt-4">
                  <p className="text-base text-muted-foreground mb-4">
                    👀 btw, I'm documenting my journey building Gourmand if you're interested 👇
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 mb-6">
                  </div>
                  <div className="flex flex-wrap justify-center gap-6">
                    <blockquote
                      className="tiktok-embed"
                      cite="https://www.tiktok.com/@theshawnshop"
                      data-unique-id="theshawnshop"
                      data-embed-type="creator"
                      style={{ maxWidth: '780px', minWidth: '288px' }}
                    >
                      <section>
                        <a
                          target="_blank"
                          href="https://www.tiktok.com/@theshawnshop?refer=creator_embed"
                          rel="noopener noreferrer"
                        >
                          @theshawnshop
                        </a>
                      </section>
                    </blockquote>
                    {/* <iframe
                      loading="lazy"
                      width="550"
                      height="400"
                      src={`https://syndication.twitter.com/srv/timeline-profile/screen-name/theshawnshop?frame=false&hideBorder=false&hideFooter=false&hideHeader=false&hideScrollBar=false&origin=https://gourmand.food&maxHeight=400px&showHeader=true&showReplies=false&transparent=false&theme=light&width=550px`}
                      style={{ height: '400px', border: 'none' }}
                      frameBorder="0"
                      scrolling="no"
                    /> */}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full">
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
                className="flex items-center justify-center"
              >
                <img
                  src="/gourmand.png"
                  alt="Gourmand Logo"
                  className="h-12 w-12 object-contain"
                />
              </motion.div>
              <span className="font-bold text-xl">Gourmand</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              We create beautiful, functional designs that help businesses grow and connect with their audience.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: <Music2 className="h-5 w-5" />, label: "TikTok", href: "https://www.tiktok.com/@gourmand.foods" },
                { icon: <Instagram className="h-5 w-5" />, label: "Instagram", href: "https://www.instagram.com/gourmand.foods_/" },
                // { icon: <Twitter className="h-5 w-5" />, label: "Twitter" },
                // { icon: <Linkedin className="h-5 w-5" />, label: "LinkedIn" },
                // { icon: <Github className="h-5 w-5" />, label: "GitHub" },
              ].map((social, index) => (
                <motion.div key={index} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    {social.icon}
                    <span className="sr-only">{social.label}</span>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {/* <h3 className="text-lg font-medium">Primary</h3> */}
            {/* <nav className="flex flex-col space-y-2 text-sm">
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
            </nav> */}
          </div>
          <div className="space-y-3">
            {/* <h3 className="text-lg font-medium">Legal</h3> */}
            {/* <nav className="flex flex-col space-y-2 text-sm">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Privacy Policy
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Terms of Service
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Cookie Policy
              </Link>
            </nav> */}
          </div>
          <div className="space-y-3">
            {/* <h3 className="text-lg font-medium">Other Sites</h3> */}
            {/* <nav className="flex flex-col space-y-2 text-sm">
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
            </nav> */}
          </div>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Want to follow along as I build Gourmand? I share my progress publicly 👇
            </p>
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="https://www.tiktok.com/@theshawnshop" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                <span className="flex items-center gap-2"><Music2 className="h-5 w-5" /> @theshawnshop</span>
              </a>
              <a href="https://www.instagram.com/attheshawnshop/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                <span className="flex items-center gap-2"><Instagram className="h-5 w-5" /> @attheshawnshop</span>
              </a>
            </nav>
          </div>
        </motion.div>
        <div>
          <div className="container flex flex-col items-center justify-between gap-3 py-6 md:h-16 md:flex-row md:py-0 mx-auto">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Gourmand. All rights reserved.
            </p>
            {/* <p className="text-xs text-muted-foreground">Crafted with passion in New York City</p> */}
          </div>
        </div>
      </footer>
    </div>
  )
}
