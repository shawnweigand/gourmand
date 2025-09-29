"use client";

import { Link, useForm, router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface PreferencesData {
  diet?: string[];
  allergies?: string[];
  cuisine?: string;
  spice?: string;
  calorie?: string;
  time?: string;
  serving?: string;
  mealType?: string;
}

interface HeroProps {
  preferences?: PreferencesData;
}

export default function Globe3D({ preferences }: HeroProps) {
  const [selectedDiet, setSelectedDiet] = useState<number[]>([]);
  const [selectedAllergy, setSelectedAllergy] = useState<number[]>([]);
  const [selectedCuisine, setSelectedCuisine] = useState<number | null>(null);
  const [selectedSpice, setSelectedSpice] = useState<number | null>(null);
  const [selectedCalorie, setSelectedCalorie] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [selectedServing, setSelectedServing] = useState<number | null>(null);
  const [selectedMealType, setSelectedMealType] = useState<number | null>(null);

  const { data, setData, post, processing, errors } = useForm({
    diet: [] as string[],
    allergies: [] as string[],
    cuisine: '',
    spice: '',
    calorie: '',
    time: '',
    serving: '',
    mealType: '',
  });

  // Helper function to check if preferences are empty
  const isPreferencesEmpty = (prefs: PreferencesData | undefined): boolean => {
    if (!prefs) return true;
    return !prefs.diet?.length &&
           !prefs.allergies?.length &&
           !prefs.cuisine &&
           !prefs.spice &&
           !prefs.calorie &&
           !prefs.time &&
           !prefs.serving &&
           !prefs.mealType;
  };

  // Initialize form with existing preferences
  useEffect(() => {
    if (preferences && !isPreferencesEmpty(preferences)) {
      // Filter out "None" values when setting form data
      const dietValues = preferences.diet?.filter(diet => diet !== 'None') || [];
      const allergyValues = preferences.allergies?.filter(allergy => allergy !== 'None') || [];

      setData({
        diet: dietValues,
        allergies: allergyValues,
        cuisine: preferences.cuisine || '',
        spice: preferences.spice || '',
        calorie: preferences.calorie || '',
        time: preferences.time || '',
        serving: preferences.serving || '',
        mealType: preferences.mealType || '',
      });

      // Set selected states based on preferences (excluding "None" values)
      if (preferences.diet) {
        const dietIndices = preferences.diet
          .filter(diet => diet !== 'None')
          .map((dietName: string) =>
            dietTypes.findIndex(diet => diet.name === dietName)
          ).filter((index: number) => index !== -1);
        setSelectedDiet(dietIndices);
      }

      if (preferences.allergies) {
        const allergyIndices = preferences.allergies
          .filter(allergy => allergy !== 'None')
          .map((allergyName: string) =>
            allergies.findIndex(allergy => allergy.name === allergyName)
          ).filter((index: number) => index !== -1);
        setSelectedAllergy(allergyIndices);
      }

      if (preferences.cuisine) {
        const cuisineIndex = cuisines.findIndex(cuisine => cuisine.name === preferences.cuisine);
        if (cuisineIndex !== -1) setSelectedCuisine(cuisineIndex);
      }

      if (preferences.spice) {
        const spiceIndex = spiceLevels.findIndex(spice => spice.name === preferences.spice);
        if (spiceIndex !== -1) setSelectedSpice(spiceIndex);
      }

      if (preferences.calorie) {
        const calorieIndex = calorieGoals.findIndex(calorie => calorie.name === preferences.calorie);
        if (calorieIndex !== -1) setSelectedCalorie(calorieIndex);
      }

      if (preferences.time) {
        const timeIndex = cookingTimes.findIndex(time => time.name === preferences.time);
        if (timeIndex !== -1) setSelectedTime(timeIndex);
      }

      if (preferences.serving) {
        const servingIndex = servings.findIndex(serving => serving.name === preferences.serving);
        if (servingIndex !== -1) setSelectedServing(servingIndex);
      }

      if (preferences.mealType) {
        const mealTypeIndex = mealType.findIndex(meal => meal.name === preferences.mealType);
        if (mealTypeIndex !== -1) setSelectedMealType(mealTypeIndex);
      }
    }
  }, [preferences]);

  const dietTypes = [
    { emoji: "🌱", name: "Vegetarian" },
    { emoji: "🌍", name: "Vegan" },
    { emoji: "🐟", name: "Pescatarian" },
    { emoji: "🥓", name: "Keto" },
    { emoji: "🌾", name: "Gluten-free" },
    { emoji: "🥛", name: "Dairy-free" }
  ];

  const allergies = [
    { emoji: "🥜", name: "Peanuts / Tree nuts" },
    { emoji: "🥛", name: "Milk / Dairy" },
    { emoji: "🥚", name: "Eggs" },
    { emoji: "🐟", name: "Fish" },
    { emoji: "🍤", name: "Shellfish" },
    { emoji: "🌾", name: "Wheat" },
    { emoji: "🌱", name: "Soy" }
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

  const servings = [
    { emoji: "1️⃣", name: "1" },
    { emoji: "2️⃣", name: "2" },
    { emoji: "3️⃣", name: "3" },
    { emoji: "4️⃣", name: "4" },
  ]

  const mealType = [
    { emoji: "🍳", name: "Breakfast" },
    { emoji: "🥪", name: "Lunch" },
    { emoji: "🥘", name: "Dinner" },
    { emoji: "🍎", name: "Snack" },
    { emoji: "🍽️", name: "Any" }
  ]

  // Multi-select handlers
  const handleDietSelect = (index: number) => {
    const newSelected = selectedDiet.includes(index)
      ? selectedDiet.filter(i => i !== index)
      : [...selectedDiet, index];
    setSelectedDiet(newSelected);

    const dietNames = newSelected.map(i => dietTypes[i].name);
    setData('diet', dietNames);
  };

  const handleAllergySelect = (index: number) => {
    const newSelected = selectedAllergy.includes(index)
      ? selectedAllergy.filter(i => i !== index)
      : [...selectedAllergy, index];
    setSelectedAllergy(newSelected);

    const allergyNames = newSelected.map(i => allergies[i].name);
    setData('allergies', allergyNames);
  };

  // Single-select handlers
  const handleSingleSelect = (setter: (value: number | null) => void, dataKey: string, options: { emoji: string; name: string }[]) => (index: number) => {
    setter(index);
    setData(dataKey as any, options[index].name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare form data with "None" for empty arrays
    const formData = {
      diet: data.diet.length > 0 ? data.diet : ['None'],
      allergies: data.allergies.length > 0 ? data.allergies : ['None'],
      cuisine: data.cuisine,
      spice: data.spice,
      calorie: data.calorie,
      time: data.time,
      serving: data.serving,
      mealType: data.mealType,
    };

    // Console log the form data for debugging
    console.log('Form Data:', formData);

    // Submit using router.post with the prepared data
    router.post('/preferences/save', formData, {
      onSuccess: () => {
        console.log('Preferences saved successfully!');
      },
      onError: (errors: any) => {
        console.error('Error saving preferences:', errors);
      }
    });
  };

  const PreferenceSection = ({
    title,
    options,
    selected,
    onSelect,
    multiSelect = false,
    error
  }: {
    title: string;
    options: { emoji: string; name: string }[];
    selected: number | null | number[];
    onSelect: (index: number) => void;
    multiSelect?: boolean;
    error?: string | string[];
  }) => {
    const isSelected = (index: number) => {
      if (multiSelect && Array.isArray(selected)) {
        return selected.includes(index);
      }
      return selected === index;
    };

    const getErrorMessage = () => {
      if (!error) return null;
      if (Array.isArray(error)) {
        return error.join(', ');
      }
      return error;
    };

    return (
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
            {multiSelect && (
              <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-2">
                (Select multiple)
              </span>
            )}
          </h3>
          {error && (
            <span className="text-sm text-red-600 dark:text-red-400 font-medium">
              {getErrorMessage()}
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {options.map((option, index) => (
            <motion.button
              key={index}
              type="button"
              onClick={() => onSelect(index)}
              className={`
                flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200
                ${isSelected(index)
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className={`text-2xl mb-2 transition-opacity duration-200 ${
                isSelected(index) ? 'opacity-100' : 'opacity-40'
              }`}>
                {option.emoji}
              </span>
              <span className={`text-sm font-medium text-center transition-colors duration-200 ${
                isSelected(index)
                  ? 'text-blue-700 dark:text-blue-300'
                  : 'text-gray-600 dark:text-gray-400'
              }`}>
                {option.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Tell us your preferences 👇
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Help us personalize your recipe recommendations
        </p>
      </div>


      <form onSubmit={handleSubmit} className="space-y-8">
        <PreferenceSection
          title="Diet Type"
          options={dietTypes}
          selected={selectedDiet}
          onSelect={handleDietSelect}
          multiSelect={true}
          error={errors.diet}
        />

        <PreferenceSection
          title="Allergies"
          options={allergies}
          selected={selectedAllergy}
          onSelect={handleAllergySelect}
          multiSelect={true}
          error={errors.allergies}
        />

        <PreferenceSection
          title="Preferred Cuisine"
          options={cuisines}
          selected={selectedCuisine}
          onSelect={handleSingleSelect(setSelectedCuisine, 'cuisine', cuisines)}
          error={errors.cuisine}
        />

        <PreferenceSection
          title="Meal Type"
          options={mealType}
          selected={selectedMealType}
          onSelect={handleSingleSelect(setSelectedMealType, 'mealType', mealType)}
          error={errors.mealType}
        />

        <PreferenceSection
          title="Calorie Goal"
          options={calorieGoals}
          selected={selectedCalorie}
          onSelect={handleSingleSelect(setSelectedCalorie, 'calorie', calorieGoals)}
          error={errors.calorie}
        />

        <PreferenceSection
          title="Cooking Time"
          options={cookingTimes}
          selected={selectedTime}
          onSelect={handleSingleSelect(setSelectedTime, 'time', cookingTimes)}
          error={errors.time}
        />

        <PreferenceSection
          title="Servings"
          options={servings}
          selected={selectedServing}
          onSelect={handleSingleSelect(setSelectedServing, 'serving', servings)}
          error={errors.serving}
        />

        <PreferenceSection
          title="Spice Level"
          options={spiceLevels}
          selected={selectedSpice}
          onSelect={handleSingleSelect(setSelectedSpice, 'spice', spiceLevels)}
          error={errors.spice}
        />

        <div className="flex justify-center pt-6">
          <motion.button
            type="submit"
            disabled={processing}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: processing ? 1 : 1.05 }}
            whileTap={{ scale: processing ? 1 : 0.95 }}
          >
            {processing ? 'Saving...' : 'Get My Recipes'}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
