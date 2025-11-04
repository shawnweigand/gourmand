declare namespace App.Data {
export type BuilderData = {
builder: Array<any> | null;
};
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
export type PreferencesData = {
diet: Array<any> | null;
allergies: Array<any> | null;
cuisine: string | null;
spice: string | null;
calorie: string | null;
time: string | null;
serving: string | null;
mealType: string | null;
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
email_verified_at: string | null;
preferences: App.Data.PreferencesData | null;
};
}
declare namespace App.Data.RecipeV2 {
export type RecipeV2Data = {
uuid: string;
user_id: number;
title: string;
subtitle: string | null;
description: string | null;
servings: number;
cook_time: number;
attributes: any | null;
calories: number | null;
protein: number | null;
carbs: number | null;
fat: number | null;
image_url: string | null;
ingredients: Array<App.Data.RecipeV2.RecipeV2IngredientData>;
equipment: Array<App.Data.RecipeV2.RecipeV2EquipmentData>;
instructions: Array<App.Data.RecipeV2.RecipeV2InstructionData>;
is_draft: boolean;
is_saved: boolean;
shareable: boolean;
created_at: string;
updated_at: string;
};
export type RecipeV2EquipmentData = {
name: string;
label: string | null;
};
export type RecipeV2IngredientData = {
name: string;
quantity: string;
unit: string;
label: string | null;
};
export type RecipeV2InstructionData = {
description: string;
image_url: string | null;
image_description: string | null;
substeps: Array<App.Data.RecipeV2.RecipeV2SubStepData>;
};
export type RecipeV2SubStepData = {
description: string;
};
}
