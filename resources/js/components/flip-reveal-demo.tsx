"use client";

import { useState } from "react";

import { FlipReveal, FlipRevealItem } from "@/components/ui/flip-reveal";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogClose,
  MorphingDialogDescription,
  MorphingDialogContainer,
} from "@/components/ui/morphing-dialog";
import { PlusIcon } from "lucide-react";

type ProductItem = {
    id: string;
    flipKey: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    alt: string;
};

const productData: ProductItem[] = [
    {
        id: "shirt-1",
        flipKey: "shirt",
        title: "Premium Cotton Shirt",
        subtitle: "Classic Collection",
        description: "Crafted from premium cotton, this shirt offers exceptional comfort and style. Perfect for both casual and semi-formal occasions with its timeless design and superior quality construction.",
        image: "https://images.unsplash.com/photo-1696086152504-4843b2106ab4?q=80&w=600",
        alt: "Premium cotton shirt in classic style"
    },
    {
        id: "goggles-1",
        flipKey: "goggles",
        title: "Sport Goggles Pro",
        subtitle: "Athletic Gear",
        description: "Professional-grade sport goggles designed for maximum performance. Features anti-fog coating, UV protection, and ergonomic design for comfort during intense activities.",
        image: "https://images.unsplash.com/photo-1648688135643-2716ec8f4b24?q=80&w=600",
        alt: "Professional sport goggles with anti-fog coating"
    },
    {
        id: "shoes-1",
        flipKey: "shoes",
        title: "Running Shoes Elite",
        subtitle: "Performance Footwear",
        description: "High-performance running shoes engineered for speed and comfort. Advanced cushioning technology and breathable materials provide optimal support for long-distance running.",
        image: "https://images.unsplash.com/photo-1631984564919-1f6b2313a71c?q=80&w=600",
        alt: "High-performance running shoes with advanced cushioning"
    },
    {
        id: "goggles-2",
        flipKey: "goggles",
        title: "Racing Goggles X1",
        subtitle: "Speed Collection",
        description: "Ultra-lightweight racing goggles built for speed and precision. Streamlined design reduces wind resistance while providing crystal-clear vision at high speeds.",
        image: "https://images.unsplash.com/photo-1632168844625-b22d7b1053c0?q=80&w=600",
        alt: "Ultra-lightweight racing goggles for speed"
    },
    {
        id: "shirt-2",
        flipKey: "shirt",
        title: "Casual Denim Shirt",
        subtitle: "Weekend Wear",
        description: "Relaxed fit denim shirt perfect for weekend adventures. Made from soft, breathable denim with a comfortable cut that moves with you throughout the day.",
        image: "https://images.unsplash.com/photo-1583656346517-4716a62e27b7?q=80&w=600",
        alt: "Casual denim shirt for weekend wear"
    },
    {
        id: "shoes-2",
        flipKey: "shoes",
        title: "Basketball Sneakers",
        subtitle: "Court Performance",
        description: "Professional basketball sneakers with superior ankle support and court grip. Designed for quick movements and explosive jumps with responsive cushioning.",
        image: "https://images.unsplash.com/photo-1596480370804-cff0eed14888?q=80&w=600",
        alt: "Professional basketball sneakers with ankle support"
    },
    {
        id: "shirt-3",
        flipKey: "shirt",
        title: "Formal Dress Shirt",
        subtitle: "Business Collection",
        description: "Elegant formal shirt crafted for business and special occasions. Premium materials and meticulous tailoring ensure a professional appearance that commands respect.",
        image: "https://images.unsplash.com/photo-1740711152088-88a009e877bb?q=80&w=600",
        alt: "Elegant formal dress shirt for business"
    },
    {
        id: "shoes-3",
        flipKey: "shoes",
        title: "Trail Running Shoes",
        subtitle: "Outdoor Adventure",
        description: "Rugged trail running shoes built for off-road adventures. Aggressive tread pattern and durable construction provide stability and grip on challenging terrain.",
        image: "https://images.unsplash.com/photo-1696086152508-1711cc7bcc9d?q=80&w=600",
        alt: "Rugged trail running shoes for outdoor adventures"
    },
    {
        id: "goggles-3",
        flipKey: "goggles",
        title: "Swimming Goggles Pro",
        subtitle: "Aquatic Sports",
        description: "Competition-grade swimming goggles with anti-fog technology and hydrodynamic design. Perfect for competitive swimming and training sessions.",
        image: "https://images.unsplash.com/photo-1684790369514-f292d2dffc11?q=80&w=600",
        alt: "Competition-grade swimming goggles"
    }
];

export const FlipRevealDemo = () => {
    const [key, setKey] = useState("all");

    return (
        <div className="flex min-h-120 flex-col items-center gap-8">
            <ToggleGroup
                type="single"
                className="bg-background rounded-md border p-1"
                value={key}
                onValueChange={(e) => setKey(e)}>
                <ToggleGroupItem value="all" className="sm:px-4">
                    All
                </ToggleGroupItem>
                <ToggleGroupItem value="shirt" className="sm:px-4">
                    Shirt
                </ToggleGroupItem>
                <ToggleGroupItem value="goggles" className="sm:px-4">
                    Goggles
                </ToggleGroupItem>
                <ToggleGroupItem value="shoes" className="sm:px-4">
                    Shoes
                </ToggleGroupItem>
            </ToggleGroup>
            <FlipReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8" keys={[key]} showClass="flex" hideClass="hidden">
                {productData.map((product) => (
                    <FlipRevealItem key={product.id} flipKey={product.flipKey}>
                        <MorphingDialog
                            transition={{
                                type: "spring",
                                bounce: 0.05,
                                duration: 0.25,
                            }}
                        >
                            <MorphingDialogTrigger
                                style={{
                                    borderRadius: "16px",
                                }}
                                className="flex w-full flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900"
                            >
                                <MorphingDialogImage
                                    src={product.image}
                                    alt={product.alt}
                                    className="h-80 w-full object-cover"
                                />
                                <div className="flex flex-grow flex-row items-end justify-between p-6">
                                    <div className="flex-1 min-w-0">
                                        <MorphingDialogTitle className="text-zinc-950 dark:text-zinc-50 text-base font-semibold truncate">
                                            {product.title}
                                        </MorphingDialogTitle>
                                        <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400 text-sm truncate">
                                            {product.subtitle}
                                        </MorphingDialogSubtitle>
                                    </div>
                                    <button
                                        type="button"
                                        className="relative ml-3 flex h-10 w-10 shrink-0 scale-100 select-none appearance-none items-center justify-center rounded-lg border border-zinc-950/10 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] dark:border-zinc-50/10 dark:bg-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-500"
                                        aria-label="Open dialog"
                                    >
                                        <PlusIcon size={16} />
                                    </button>
                                </div>
                            </MorphingDialogTrigger>
                            <MorphingDialogContainer>
                                <MorphingDialogContent
                                    style={{
                                        borderRadius: "24px",
                                    }}
                                    className="pointer-events-auto relative flex h-auto w-full flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 sm:w-[500px]"
                                >
                                    <MorphingDialogImage
                                        src={product.image}
                                        alt={product.alt}
                                        className="h-full w-full"
                                    />
                                    <div className="p-6">
                                        <MorphingDialogTitle className="text-2xl text-zinc-950 dark:text-zinc-50">
                                            {product.title}
                                        </MorphingDialogTitle>
                                        <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400">
                                            {product.subtitle}
                                        </MorphingDialogSubtitle>
                                        <MorphingDialogDescription
                                            disableLayoutAnimation
                                            variants={{
                                                initial: { opacity: 0, scale: 0.8, y: 100 },
                                                animate: { opacity: 1, scale: 1, y: 0 },
                                                exit: { opacity: 0, scale: 0.8, y: 100 },
                                            }}
                                        >
                                            <p className="mt-2 text-zinc-500 dark:text-zinc-500">
                                                {product.description}
                                            </p>
                                            <a
                                                className="mt-2 inline-flex text-zinc-500 underline"
                                                href="#"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Learn more
                                            </a>
                                        </MorphingDialogDescription>
                                    </div>
                                    <MorphingDialogClose className="text-zinc-50" />
                                </MorphingDialogContent>
                            </MorphingDialogContainer>
                        </MorphingDialog>
                    </FlipRevealItem>
                ))}
            </FlipReveal>
        </div>
    );
};

export default FlipRevealDemo;
