declare namespace App.Data {
export type EquipmentData = {
name: string;
image: string;
};
export type IngredientData = {
name: string;
image: string;
quantity: string;
unit: string;
};
export type InstructionData = {
uuid: string;
title: string;
image: string;
substeps: Array<App.Data.SubStepData>;
};
export type NutritionData = {
calories: number;
protein: number;
carbs: number;
fat: number;
};
export type RecipeData = {
slug: string;
source_type: string | null;
source_url: string | null;
title: string;
subtitle: string;
ready_in_minutes: number;
nutrition: App.Data.NutritionData;
servings: number;
description: string;
image: string;
equipment: Array<App.Data.EquipmentData>;
ingredients: Array<App.Data.IngredientData>;
diets: Array<string>;
allergens: Array<string>;
spice: number;
intro_audio: string | null;
instructions: Array<App.Data.InstructionData>;
ai_enabled: boolean;
};
export type SubStepData = {
text: string;
video: string;
audio: string;
};
export type UserData = {
id: number;
name: string;
email: string;
avatar: string | null;
credits: number;
email_verified_at: string | null;
preferences: App.Data.PreferencesData | null;
};
export type PreferencesData = {
diet: Array<string> | null;
allergies: Array<string> | null;
cuisine: string | null;
spice: string | null;
calorie: string | null;
time: string | null;
serving: string | null;
mealType: string | null;
};
}
