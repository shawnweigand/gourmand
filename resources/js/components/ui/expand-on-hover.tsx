import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import { cn } from "@/lib/utils";

const Skiper52 = () => {
  const images = [
    {
      src: "/images/landing-page/steps/chat.jpg",
      alt: "Choose Your Preferences",
      code: "Step 1",
      description: "Unique and delicious meals based on how you like to eat. Just write what you're craving or select from a curated list of preferences and Gourmand will take care of the rest.",
    },
    {
      src: "/images/landing-page/steps/instacart.png",
      alt: "Shop Your Ingredients",
      code: "Step 2",
      description: "Don't want to shop groceries? Add the ingredients you need directly to your cart and checkout with our Instacart integration.",
    },
    {
      src: "/images/landing-page/steps/instructions.png",
      alt: "Cook & Enjoy",
      code: "Step 3",
      description: "Easy-to-follow instructions to create delicious meals in your own kitchen, step by step.",
    }
  ];

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <HoverExpand_001 className="" images={images} />
    </div>
  );
};

export { Skiper52 };

const HoverExpand_001 = ({
  images,
  className,
}: {
  images: { src: string; alt: string; code: string; description: string }[];
  className?: string;
}) => {
  const [activeImage, setActiveImage] = useState<number | null>(0);

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        duration: 0.3,
        delay: 0.5,
      }}
      className={cn("relative w-full max-w-6xl px-5 flex flex-col items-center", className)}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full"
      >
        <div className="flex w-full items-center justify-center gap-1">
          {images.map((image, index) => (
            <motion.div
              key={index}
              className={cn(
                "relative cursor-pointer overflow-hidden rounded-3xl shadow-xl flex items-center justify-center",
                activeImage !== index && "bg-white"
              )}
              initial={{ width: "2.5rem", height: "20rem" }}
              animate={{
                width: activeImage === index ? "48rem" : "5rem",
                height: activeImage === index ? "24rem" : "24rem",
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onClick={() => setActiveImage(index)}
              onHoverStart={() => setActiveImage(index)}
            >
              {activeImage === index ? (
                <img
                  src={image.src}
                  className="size-full object-cover"
                  alt={image.alt}
                />
              ) : (
                <p className="text-lg font-semibold text-foreground whitespace-nowrap transform -rotate-90">
                  {image.code}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
      <AnimatePresence mode="wait">
        {activeImage !== null && (
          <motion.div
            key={activeImage}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-8 w-full max-w-2xl text-left px-4"
          >
            <p className="text-lg font-semibold text-foreground mb-3">
              {images[activeImage].code}
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              {images[activeImage].description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export { HoverExpand_001 };

