"use client";

import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import { useState, useRef } from "react";

export default function Globe3D() {
  const [selectedCircle, setSelectedCircle] = useState<number | null>(null);
  const [selectedAllergy, setSelectedAllergy] = useState<number | null>(null);
  const [selectedCuisine, setSelectedCuisine] = useState<number | null>(null);
  const [selectedSpice, setSelectedSpice] = useState<number | null>(null);
  const [selectedCalorie, setSelectedCalorie] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const secondQuestionRef = useRef<HTMLDivElement>(null);
  const thirdQuestionRef = useRef<HTMLDivElement>(null);
  const fourthQuestionRef = useRef<HTMLDivElement>(null);
  const fifthQuestionRef = useRef<HTMLDivElement>(null);
  const sixthQuestionRef = useRef<HTMLDivElement>(null);

  const dietTypes = [
    { emoji: "🌱", name: "Vegetarian" },
    { emoji: "🌍", name: "Vegan" },
    { emoji: "🐟", name: "Pescatarian" },
    { emoji: "🥓", name: "Keto" },
    { emoji: "🌾", name: "Gluten-free" },
    { emoji: "🥛", name: "Dairy-free" },
    { emoji: "🍽️", name: "None" }
  ];

  const allergies = [
    { emoji: "🥜", name: "Peanuts & Tree nuts" },
    { emoji: "🥛", name: "Milk / Dairy" },
    { emoji: "🥚", name: "Eggs" },
    { emoji: "🐟", name: "Fish" },
    { emoji: "🍤", name: "Shellfish" },
    { emoji: "🌾", name: "Wheat" },
    { emoji: "🌱", name: "Soy" },
    { emoji: "🍽️", name: "None" }
  ];

  const cuisines = [
    { emoji: "🇮🇹", name: "Italian" },
    { emoji: "🇨🇳", name: "Chinese" },
    { emoji: "🇲🇽", name: "Mexican" },
    { emoji: "🇮🇳", name: "Indian" },
    { emoji: "🇯🇵", name: "Japanese" },
    { emoji: "🇫🇷", name: "French" },
    { emoji: "🇹🇭", name: "Thai" },
    { emoji: "🇬🇷", name: "Greek" },
    { emoji: "🇺🇸", name: "American" },
    { emoji: "🇪🇸", name: "Spanish" },
    { emoji: "🇰🇷", name: "Korean" },
    { emoji: "🍽️", name: "Any" }
  ];

  const spiceLevels = [
    { emoji: "😌", name: "None" },
    { emoji: "😊", name: "Mild" },
    { emoji: "🌶️", name: "Medium" },
    { emoji: "🥵", name: "Spicy" },
    { emoji: "🔥", name: "Hot" }
  ];

  const calorieGoals = [
    { emoji: "📉", name: "Lose Weight" },
    { emoji: "⚖️", name: "Maintain" },
    { emoji: "📈", name: "Gain Weight" }
  ];

  const cookingTimes = [
    { emoji: "⚡", name: "15 min" },
    { emoji: "⏳", name: "30 min" },
    { emoji: "⏰", name: "45 min" },
    { emoji: "🐌", name: "60 min" },
  ];

  const circleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    }),
    selected: {
      scale: 1.2,
      transition: {
        duration: 0.2
      }
    }
  };

  const scrollToSecondQuestion = () => {
    setTimeout(() => {
      secondQuestionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300); // Small delay to allow animation to start
  };

  const scrollToThirdQuestion = () => {
    setTimeout(() => {
      thirdQuestionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300); // Small delay to allow animation to start
  };

  const scrollToFourthQuestion = () => {
    setTimeout(() => {
      fourthQuestionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300); // Small delay to allow animation to start
  };

  const scrollToFifthQuestion = () => {
    setTimeout(() => {
      fifthQuestionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300); // Small delay to allow animation to start
  };

  const scrollToSixthQuestion = () => {
    setTimeout(() => {
      sixthQuestionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300); // Small delay to allow animation to start
  };

  const scrollToQuestion = (questionNumber: number) => {
    setTimeout(() => {
      if (questionNumber === 0) {
        // Scroll to top of page (first question)
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      } else if (questionNumber === 1) {
        if (secondQuestionRef.current) {
          secondQuestionRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      } else if (questionNumber === 2) {
        if (thirdQuestionRef.current) {
          thirdQuestionRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      } else if (questionNumber === 3) {
        if (fourthQuestionRef.current) {
          fourthQuestionRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      } else if (questionNumber === 4) {
        if (fifthQuestionRef.current) {
          fifthQuestionRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      } else if (questionNumber === 5) {
        if (sixthQuestionRef.current) {
          sixthQuestionRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    }, 200); // Increased delay to ensure DOM is ready
  };

  return (
    <div className="w-full">
      {/* First Question - Diet */}
      <section className="relative w-full overflow-hidden pb-10 pt-8 font-light text-foreground antialiased md:pb-16 md:pt-12 min-h-screen flex flex-col">

        <div className="container relative z-10 mx-auto max-w-2xl px-4 text-center md:max-w-4xl md:px-6 lg:max-w-7xl flex-1 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pt-16"
        >
          <h1 className="mx-auto mb-12 max-w-4xl text-4xl font-light md:text-5xl lg:text-7xl">
            Let's Get Cookin' 🍽️
          </h1>
          <h1 className="mx-auto mb-12 max-w-4xl text-4xl font-light md:text-5xl lg:text-7xl">
            👇
          </h1>
        </motion.div>

        <div className="flex-1 flex flex-col justify-start pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-light text-muted-foreground md:text-3xl">
            Choose your diet.
          </h2>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-12 mb-8"
          initial="hidden"
          animate="visible"
        >
          {dietTypes.map((diet, index) => (
            <motion.div
              key={index}
              className="relative group"
              variants={circleVariants}
              custom={index}
            >
              <motion.button
                className={`text-6xl transition-all duration-200 hover:scale-110 cursor-pointer relative ${
                  selectedCircle === index
                    ? 'scale-125'
                    : 'scale-100'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const newSelection = selectedCircle === index ? null : index;
                    setSelectedCircle(newSelection);
                    if (newSelection !== null) {
                      scrollToSecondQuestion();
                    }
                  }}
                animate={selectedCircle === index ? "selected" : "visible"}
              >
                {diet.emoji}

                {/* Selection indicator ring */}
                {selectedCircle === index && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-primary"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                )}
              </motion.button>

              {/* Hover tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                <div className="font-medium">{diet.name}</div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {selectedCircle !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-lg text-muted-foreground"
          >
            You selected: {dietTypes[selectedCircle].name} {dietTypes[selectedCircle].emoji}
          </motion.div>
        )}
        </div>
        </div>

        {/* Navigation Arrow - Down */}
        {selectedCircle !== null && (
          <motion.button
            onClick={scrollToSecondQuestion}
            className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            type="button"
          >
            ↓
          </motion.button>
        )}
      </section>

      {/* Second Question - Allergies */}
      {selectedCircle !== null && (
        <section
          ref={secondQuestionRef}
          className="relative w-full overflow-hidden pb-10 pt-8 font-light text-foreground antialiased md:pb-16 md:pt-12 min-h-screen flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="container relative z-10 mx-auto max-w-2xl px-4 text-center md:max-w-4xl md:px-6 lg:max-w-7xl"
          >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-light text-muted-foreground md:text-3xl">
              Any allergies?
            </h2>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-12 mb-8"
            initial="hidden"
            animate="visible"
          >
            {allergies.map((allergy, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={circleVariants}
                custom={index}
              >
                <motion.button
                  className={`text-6xl transition-all duration-200 hover:scale-110 cursor-pointer relative ${
                    selectedAllergy === index
                      ? 'scale-125'
                      : 'scale-100'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const newSelection = selectedAllergy === index ? null : index;
                    setSelectedAllergy(newSelection);
                    if (newSelection !== null) {
                      scrollToThirdQuestion();
                    }
                  }}
                  animate={selectedAllergy === index ? "selected" : "visible"}
                >
                  {allergy.emoji}

                  {/* Selection indicator ring */}
                  {selectedAllergy === index && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-primary"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  )}
                </motion.button>

                {/* Hover tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  <div className="font-medium">{allergy.name}</div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {selectedAllergy !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-lg text-muted-foreground"
            >
              You selected: {allergies[selectedAllergy].name} {allergies[selectedAllergy].emoji}
            </motion.div>
          )}
          </motion.div>

          {/* Navigation Arrows */}
          <motion.button
            onClick={() => scrollToQuestion(0)}
            className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            ↑
          </motion.button>

          {selectedAllergy !== null && (
            <motion.button
              onClick={() => scrollToQuestion(2)}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              ↓
            </motion.button>
          )}
        </section>
      )}

      {/* Third Question - Cuisine */}
      {selectedAllergy !== null && (
        <section
          ref={thirdQuestionRef}
          className="relative w-full overflow-hidden pb-10 pt-8 font-light text-foreground antialiased md:pb-16 md:pt-12 min-h-screen flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="container relative z-10 mx-auto max-w-2xl px-4 text-center md:max-w-4xl md:px-6 lg:max-w-7xl"
          >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-light text-muted-foreground md:text-3xl">
              Choose your cuisine.
            </h2>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-12 mb-8"
            initial="hidden"
            animate="visible"
          >
            {cuisines.map((cuisine, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={circleVariants}
                custom={index}
              >
                <motion.button
                  className={`text-6xl transition-all duration-200 hover:scale-110 cursor-pointer relative ${
                    selectedCuisine === index
                      ? 'scale-125'
                      : 'scale-100'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const newSelection = selectedCuisine === index ? null : index;
                    setSelectedCuisine(newSelection);
                    if (newSelection !== null) {
                      scrollToFourthQuestion();
                    }
                  }}
                  animate={selectedCuisine === index ? "selected" : "visible"}
                >
                  {cuisine.emoji}

                  {/* Selection indicator ring */}
                  {selectedCuisine === index && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-primary"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  )}
                </motion.button>

                {/* Hover tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  <div className="font-medium">{cuisine.name}</div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {selectedCuisine !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-lg text-muted-foreground"
            >
              You selected: {cuisines[selectedCuisine].name} {cuisines[selectedCuisine].emoji}
            </motion.div>
          )}
          </motion.div>

          {/* Navigation Arrows */}
          <motion.button
            onClick={() => scrollToQuestion(1)}
            className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            type="button"
          >
            ↑
          </motion.button>

          {selectedCuisine !== null && (
            <motion.button
              onClick={() => scrollToQuestion(3)}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
            >
              ↓
            </motion.button>
          )}
        </section>
      )}

      {/* Fourth Question - Spice Tolerance */}
      {selectedCuisine !== null && (
        <section
          ref={fourthQuestionRef}
          className="relative w-full overflow-hidden pb-10 pt-8 font-light text-foreground antialiased md:pb-16 md:pt-12 min-h-screen flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="container relative z-10 mx-auto max-w-2xl px-4 text-center md:max-w-4xl md:px-6 lg:max-w-7xl"
          >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-light text-muted-foreground md:text-3xl">
              How spicy do you like it?
            </h2>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-12 mb-8"
            initial="hidden"
            animate="visible"
          >
            {spiceLevels.map((spice, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={circleVariants}
                custom={index}
              >
                <motion.button
                  className={`text-6xl transition-all duration-200 hover:scale-110 cursor-pointer relative ${
                    selectedSpice === index
                      ? 'scale-125'
                      : 'scale-100'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const newSelection = selectedSpice === index ? null : index;
                    setSelectedSpice(newSelection);
                    if (newSelection !== null) {
                      scrollToFifthQuestion();
                    }
                  }}
                  animate={selectedSpice === index ? "selected" : "visible"}
                >
                  {spice.emoji}

                  {/* Selection indicator ring */}
                  {selectedSpice === index && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-primary"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  )}
                </motion.button>

                {/* Hover tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  <div className="font-medium">{spice.name}</div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {selectedSpice !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-lg text-muted-foreground"
            >
              You selected: {spiceLevels[selectedSpice].name} {spiceLevels[selectedSpice].emoji}
            </motion.div>
          )}
          </motion.div>

          {/* Navigation Arrows */}
          <motion.button
            onClick={() => scrollToQuestion(2)}
            className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            type="button"
          >
            ↑
          </motion.button>

          {selectedSpice !== null && (
            <motion.button
              onClick={() => scrollToQuestion(4)}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
            >
              ↓
            </motion.button>
          )}
        </section>
      )}

      {/* Fifth Question - Calorie Goal */}
      {selectedSpice !== null && (
        <section
          ref={fifthQuestionRef}
          className="relative w-full overflow-hidden pb-10 pt-8 font-light text-foreground antialiased md:pb-16 md:pt-12 min-h-screen flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="container relative z-10 mx-auto max-w-2xl px-4 text-center md:max-w-4xl md:px-6 lg:max-w-7xl"
          >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-light text-muted-foreground md:text-3xl">
              What's your calorie goal?
            </h2>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-12 mb-8"
            initial="hidden"
            animate="visible"
          >
            {calorieGoals.map((goal, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={circleVariants}
                custom={index}
              >
                <motion.button
                  className={`text-6xl transition-all duration-200 hover:scale-110 cursor-pointer relative ${
                    selectedCalorie === index
                      ? 'scale-125'
                      : 'scale-100'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const newSelection = selectedCalorie === index ? null : index;
                    setSelectedCalorie(newSelection);
                    if (newSelection !== null) {
                      scrollToSixthQuestion();
                    }
                  }}
                  animate={selectedCalorie === index ? "selected" : "visible"}
                >
                  {goal.emoji}

                  {/* Selection indicator ring */}
                  {selectedCalorie === index && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-primary"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  )}
                </motion.button>

                {/* Hover tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  <div className="font-medium">{goal.name}</div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {selectedCalorie !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-lg text-muted-foreground"
            >
              You selected: {calorieGoals[selectedCalorie].name} {calorieGoals[selectedCalorie].emoji}
            </motion.div>
          )}
          </motion.div>

          {/* Navigation Arrows */}
          <motion.button
            onClick={() => scrollToQuestion(3)}
            className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            type="button"
          >
            ↑
          </motion.button>

          {selectedCalorie !== null && (
            <motion.button
              onClick={() => scrollToQuestion(5)}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              type="button"
            >
              ↓
            </motion.button>
          )}
        </section>
      )}

      {/* Sixth Question - Cooking Time */}
      {selectedCalorie !== null && (
        <section
          ref={sixthQuestionRef}
          className="relative w-full overflow-hidden pb-10 pt-8 font-light text-foreground antialiased md:pb-16 md:pt-12 min-h-screen flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="container relative z-10 mx-auto max-w-2xl px-4 text-center md:max-w-4xl md:px-6 lg:max-w-7xl"
          >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-light text-muted-foreground md:text-3xl">
              How much time do you have?
            </h2>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-12 mb-8"
            initial="hidden"
            animate="visible"
          >
            {cookingTimes.map((time, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={circleVariants}
                custom={index}
              >
                <motion.button
                  className={`text-6xl transition-all duration-200 hover:scale-110 cursor-pointer relative ${
                    selectedTime === index
                      ? 'scale-125'
                      : 'scale-100'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTime(selectedTime === index ? null : index)}
                  animate={selectedTime === index ? "selected" : "visible"}
                >
                  {time.emoji}

                  {/* Selection indicator ring */}
                  {selectedTime === index && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-primary"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  )}
                </motion.button>

                {/* Hover tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                  <div className="font-medium">{time.name}</div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {selectedTime !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-lg text-muted-foreground"
            >
              You selected: {cookingTimes[selectedTime].name} {cookingTimes[selectedTime].emoji}
            </motion.div>
          )}
          </motion.div>

          {/* Navigation Arrow - Up */}
          <motion.button
            onClick={() => scrollToQuestion(4)}
            className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            type="button"
          >
            ↑
          </motion.button>
        </section>
      )}
    </div>
  );
}
