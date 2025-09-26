"use client";
import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  name: string;
  designation: string;
  src: string;
  diet?: string;
  allergy?: string;
  cuisine?: string;
  spice?: number;
  time?: number;
  calories?: number;
}
interface Colors {
  name?: string;
  designation?: string;
  testimony?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
}
interface FontSizes {
  name?: string;
  designation?: string;
  quote?: string;
}
interface CircularTestimonialsProps {
  testimonials: Testimonial[];
  autoplay?: boolean;
  colors?: Colors;
  fontSizes?: FontSizes;
}

function calculateGap(width: number) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

// Helper functions to get emojis based on values
const getDietEmoji = (diet: string) => {
  const dietMap: { [key: string]: string } = {
    'Vegetarian': '🌱',
    'Vegan': '🌍',
    'Pescatarian': '🐟',
    'Pescetarian': '🐟',
    'Keto': '🥓',
    'Gluten-free': '🌾',
    'Dairy-free': '🥛',
    'None': '🍽️'
  };
  return dietMap[diet] || '🥗';
};

const getAllergyEmoji = (allergy: string) => {
  const allergyMap: { [key: string]: string } = {
    'Peanuts & Tree nuts': '🥜',
    'Nut-free': '🥜',
    'Milk / Dairy': '🥛',
    'Dairy-free': '🥛',
    'Eggs': '🥚',
    'Fish': '🐟',
    'Shellfish': '🍤',
    'Wheat': '🌾',
    'Gluten-free': '🌾',
    'Soy': '🌱',
    'Soy-free': '🌱',
    'None': '🍽️'
  };
  return allergyMap[allergy] || '⚠️';
};

const getCuisineEmoji = (cuisine: string) => {
  const cuisineMap: { [key: string]: string } = {
    'Italian': '🇮🇹',
    'Chinese': '🇨🇳',
    'Mexican': '🇲🇽',
    'Indian': '🇮🇳',
    'Japanese': '🇯🇵',
    'French': '🇫🇷',
    'Thai': '🇹🇭',
    'Greek': '🇬🇷',
    'American': '🇺🇸',
    'Spanish': '🇪🇸',
    'Korean': '🇰🇷',
    'Any': '🍽️'
  };
  return cuisineMap[cuisine] || '🌍';
};

const getSpiceEmoji = (spice: number) => {
  const spiceMap: { [key: number]: string } = {
    0: '😌',
    1: '😊',
    2: '🌶️',
    3: '🥵',
    4: '🔥',
    5: '🔥'
  };
  return spiceMap[spice] || '🌶️';
};

const getTimeEmoji = (time: number) => {
  if (time <= 15) return '⚡';
  if (time <= 30) return '⏳';
  if (time <= 45) return '⏰';
  return '🐌';
};

const getCalorieEmoji = (calories: number) => {
  if (calories <= 300) return '📉';
  if (calories <= 500) return '⚖️';
  return '📈';
};

export const CircularTestimonials = ({
  testimonials,
  autoplay = true,
  colors = {},
  fontSizes = {},
}: CircularTestimonialsProps) => {
  // Color & font config
  const colorName = colors.name ?? "#000";
  const colorDesignation = colors.designation ?? "#6b7280";
  const colorTestimony = colors.testimony ?? "#4b5563";
  const colorArrowBg = colors.arrowBackground ?? "#141414";
  const colorArrowFg = colors.arrowForeground ?? "#f1f1f7";
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "#00a6fb";
  const fontSizeName = fontSizes.name ?? "1.5rem";
  const fontSizeDesignation = fontSizes.designation ?? "0.925rem";
  const fontSizeQuote = fontSizes.quote ?? "1.125rem";

  // State
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const testimonialsLength = useMemo(() => testimonials.length, [testimonials]);
  const activeTestimonial = useMemo(
    () => testimonials[activeIndex],
    [activeIndex, testimonials]
  );

  // Responsive gap calculation
  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonialsLength);
      }, 5000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, testimonialsLength]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line
  }, [activeIndex, testimonialsLength]);

  // Navigation handlers
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  // Compute transforms for each image (always show 3: left, center, right)
  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const offset = (index - activeIndex + testimonialsLength) % testimonialsLength;
    // const zIndex = testimonialsLength - Math.abs(offset);
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight = (activeIndex + 1) % testimonialsLength === index;
    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    // Hide all other images
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
  }

  // Framer Motion variants for quote
  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="testimonial-container">
      <div className="testimonial-grid">
        {/* Images */}
        <div className="image-container" ref={imageContainerRef}>
          {testimonials.map((testimonial, index) => (
            <img
              key={testimonial.src}
              src={testimonial.src}
              alt={testimonial.name}
              className="testimonial-image"
              data-index={index}
              style={getImageStyle(index)}
            />
          ))}
        </div>
        {/* Content */}
        <div className="testimonial-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={quoteVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <h3
                className="name"
                style={{ color: colorName, fontSize: fontSizeName }}
              >
                {activeTestimonial.name}
              </h3>
              <p
                className="designation"
                style={{ color: colorDesignation, fontSize: fontSizeDesignation }}
              >
                {activeTestimonial.designation}
              </p>
              {/* Additional Info Grid */}
              <div className="info-grid">
                {activeTestimonial.diet && (
                  <div className="info-item">
                    <div className="info-emoji">{getDietEmoji(activeTestimonial.diet)}</div>
                    <div className="info-label">Diet</div>
                    <div className="info-value">{activeTestimonial.diet}</div>
                  </div>
                )}
                {activeTestimonial.allergy && (
                  <div className="info-item">
                    <div className="info-emoji">{getAllergyEmoji(activeTestimonial.allergy)}</div>
                    <div className="info-label">Allergy</div>
                    <div className="info-value">{activeTestimonial.allergy}</div>
                  </div>
                )}
                {activeTestimonial.cuisine && (
                  <div className="info-item">
                    <div className="info-emoji">{getCuisineEmoji(activeTestimonial.cuisine)}</div>
                    <div className="info-label">Cuisine</div>
                    <div className="info-value">{activeTestimonial.cuisine}</div>
                  </div>
                )}
                {activeTestimonial.spice !== undefined && (
                  <div className="info-item">
                    <div className="info-emoji">{getSpiceEmoji(activeTestimonial.spice)}</div>
                    <div className="info-label">Spice</div>
                    <div className="info-value">{activeTestimonial.spice}/5</div>
                  </div>
                )}
                {activeTestimonial.time && (
                  <div className="info-item">
                    <div className="info-emoji">{getTimeEmoji(activeTestimonial.time)}</div>
                    <div className="info-label">Time</div>
                    <div className="info-value">{activeTestimonial.time} min</div>
                  </div>
                )}
                {activeTestimonial.calories && (
                  <div className="info-item">
                    <div className="info-emoji">{getCalorieEmoji(activeTestimonial.calories)}</div>
                    <div className="info-label">Calories</div>
                    <div className="info-value">{activeTestimonial.calories}</div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="arrow-buttons">
            <button
              className="arrow-button prev-button"
              onClick={handlePrev}
              style={{
                backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
              }}
              onMouseEnter={() => setHoverPrev(true)}
              onMouseLeave={() => setHoverPrev(false)}
              aria-label="Previous testimonial"
            >
              <FaArrowLeft size={28} color={colorArrowFg} />
            </button>
            <button
              className="arrow-button next-button"
              onClick={handleNext}
              style={{
                backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
              }}
              onMouseEnter={() => setHoverNext(true)}
              onMouseLeave={() => setHoverNext(false)}
              aria-label="Next testimonial"
            >
              <FaArrowRight size={28} color={colorArrowFg} />
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .testimonial-container {
          width: 100%;
          max-width: 56rem;
          padding: 2rem;
        }
        .testimonial-grid {
          display: grid;
          gap: 5rem;
        }
        .image-container {
          position: relative;
          width: 100%;
          height: 24rem;
          perspective: 1000px;
        }
        .testimonial-image {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 1.5rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        .testimonial-content {
          display: flex;
          flex-direction: column;
          position: relative;
          min-height: 400px;
          margin-bottom: 4rem;
        }
        .name {
          font-weight: bold;
          margin-bottom: 0.25rem;
        }
        .designation {
          margin-bottom: 2rem;
        }
        .quote {
          line-height: 1.75;
        }
        .arrow-buttons {
          display: flex;
          gap: 1.5rem;
          position: absolute;
          bottom: -3rem;
          left: 0;
          padding-top: 0;
        }
        .arrow-button {
          width: 2.7rem;
          height: 2.7rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.3s;
          border: none;
        }
        .word {
          display: inline-block;
        }
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
          padding: 1.5rem;
          background: rgba(0, 0, 0, 0.02);
          border-radius: 1rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        .info-item {
          text-align: center;
          padding: 0.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }
        .info-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .info-emoji {
          font-size: 2rem;
          line-height: 1;
        }
        .info-value {
          font-size: 0.875rem;
          font-weight: 600;
          color: #1f2937;
        }
        @media (min-width: 768px) {
          .testimonial-grid {
            grid-template-columns: 1fr 1fr;
          }
          .testimonial-content {
            min-height: 500px;
            margin-bottom: 0;
          }
          .arrow-buttons {
            position: absolute;
            bottom: 0;
            left: 0;
            padding-top: 0;
          }
          .info-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default CircularTestimonials;
