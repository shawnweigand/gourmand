import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Form } from '@inertiajs/react';
import { ChefHat, Plus, X } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Kitchen',
        href: '/kitchen',
    },
    {
        title: 'Draft Recipe',
        href: '/kitchen/draft',
    },
];

interface Ingredient {
    name: string;
    quantity: string;
    unit: string;
}

interface Equipment {
    name: string;
}

interface SubStep {
    description: string;
}

interface Instruction {
    description: string;
    substeps: SubStep[];
}

const MAX_INSTRUCTIONS = 6;
const MAX_SUBSTEPS = 3;

export default function KitchenDraft() {
    const [ingredients, setIngredients] = useState<Ingredient[]>([
        { name: '', quantity: '', unit: '' },
    ]);

    const [equipment, setEquipment] = useState<Equipment[]>([
        { name: '' },
    ]);

    const [instructions, setInstructions] = useState<Instruction[]>([
        { description: '', substeps: [] },
    ]);

    const addIngredient = () => {
        setIngredients([...ingredients, { name: '', quantity: '', unit: '' }]);
    };

    const removeIngredient = (index: number) => {
        if (ingredients.length > 1) {
            setIngredients(ingredients.filter((_, i) => i !== index));
        }
    };

    const updateIngredient = (index: number, field: keyof Ingredient, value: string) => {
        const newIngredients = [...ingredients];
        newIngredients[index][field] = value;
        setIngredients(newIngredients);
    };

    const addEquipment = () => {
        setEquipment([...equipment, { name: '' }]);
    };

    const removeEquipment = (index: number) => {
        if (equipment.length > 1) {
            setEquipment(equipment.filter((_, i) => i !== index));
        }
    };

    const updateEquipment = (index: number, value: string) => {
        const newEquipment = [...equipment];
        newEquipment[index].name = value;
        setEquipment(newEquipment);
    };

    const addInstruction = () => {
        if (instructions.length < MAX_INSTRUCTIONS) {
            setInstructions([...instructions, { description: '', substeps: [] }]);
        }
    };

    const removeInstruction = (index: number) => {
        if (instructions.length > 1) {
            setInstructions(instructions.filter((_, i) => i !== index));
        }
    };

    const updateInstruction = (index: number, value: string) => {
        const newInstructions = [...instructions];
        newInstructions[index].description = value;
        setInstructions(newInstructions);
    };

    const addSubstep = (instructionIndex: number) => {
        if (instructions[instructionIndex].substeps.length < MAX_SUBSTEPS) {
            const newInstructions = [...instructions];
            newInstructions[instructionIndex].substeps.push({ description: '' });
            setInstructions(newInstructions);
        }
    };

    const removeSubstep = (instructionIndex: number, substepIndex: number) => {
        const newInstructions = [...instructions];
        newInstructions[instructionIndex].substeps = newInstructions[instructionIndex].substeps.filter((_, i) => i !== substepIndex);
        setInstructions(newInstructions);
    };

    const updateSubstep = (instructionIndex: number, substepIndex: number, value: string) => {
        const newInstructions = [...instructions];
        newInstructions[instructionIndex].substeps[substepIndex].description = value;
        setInstructions(newInstructions);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Draft Recipe" />

            <div className="max-w-3xl mx-auto p-6">
                <div className="page-header text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                            <ChefHat className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                        Draft Your Recipe
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        Share your culinary creation with the world
                    </p>
                </div>

                <Form
                    action="/kitchen/draft"
                    method="post"
                    resetOnSuccess
                    className="space-y-6"
                >
                    {({ errors, processing, wasSuccessful }) => (
                        <>
                            {/* Recipe Title */}
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    type="text"
                                    placeholder="e.g., Grandma's Secret Chocolate Cake"
                                    required
                                    aria-invalid={!!errors.title}
                                />
                                {errors.title && (
                                    <p className="text-sm text-destructive">{errors.title}</p>
                                )}
                            </div>

                            {/* Recipe Subtitle */}
                            <div className="space-y-2">
                                <Label htmlFor="subtitle">Subtitle</Label>
                                <Input
                                    id="subtitle"
                                    name="subtitle"
                                    type="text"
                                    placeholder="e.g., with Rich Chocolate Sauce"
                                    required
                                    aria-invalid={!!errors.title}
                                />
                                {errors.subtitle && (
                                    <p className="text-sm text-destructive">{errors.subtitle}</p>
                                )}
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    name="description"
                                    placeholder="Tell us about this recipe. What makes it special?"
                                    rows={3}
                                    required
                                    aria-invalid={!!errors.description}
                                />
                                {errors.description && (
                                    <p className="text-sm text-destructive">{errors.description}</p>
                                )}
                            </div>

                            {/* Servings, Cook Time & Total Time */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="servings">Servings</Label>
                                    <Input
                                        id="servings"
                                        name="servings"
                                        type="number"
                                        min="1"
                                        placeholder="4"
                                        required
                                        aria-invalid={!!errors.servings}
                                    />
                                    {errors.servings && (
                                        <p className="text-sm text-destructive">{errors.servings}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="cook_time">Cook Time (minutes)</Label>
                                    <Input
                                        id="cook_time"
                                        name="cook_time"
                                        type="number"
                                        min="1"
                                        placeholder="45"
                                        required
                                        aria-invalid={!!errors.cook_time}
                                    />
                                    {errors.cook_time && (
                                        <p className="text-sm text-destructive">{errors.cook_time}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="total_time">Total Time (minutes)</Label>
                                    <Input
                                        id="total_time"
                                        name="total_time"
                                        type="number"
                                        min="1"
                                        placeholder="75"
                                        required
                                        aria-invalid={!!errors.total_time}
                                    />
                                    {errors.total_time && (
                                        <p className="text-sm text-destructive">{errors.total_time}</p>
                                    )}
                                </div>
                            </div>

                            {/* Recipe Attributes (Optional) */}
                            <div className="space-y-4 p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                                <Label className="text-base">Recipe Attributes (Optional)</Label>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="diet" className="text-sm">Diet</Label>
                                        <Select name="diet">
                                            <SelectTrigger id="diet">
                                                <SelectValue placeholder="Select diet" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="none">None</SelectItem>
                                                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                                                <SelectItem value="vegan">Vegan</SelectItem>
                                                <SelectItem value="pescatarian">Pescatarian</SelectItem>
                                                <SelectItem value="keto">Keto</SelectItem>
                                                <SelectItem value="paleo">Paleo</SelectItem>
                                                <SelectItem value="gluten-free">Gluten-free</SelectItem>
                                                <SelectItem value="dairy-free">Dairy-free</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="allergies" className="text-sm">Allergies</Label>
                                        <Select name="allergies">
                                            <SelectTrigger id="allergies">
                                                <SelectValue placeholder="Select allergies" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="none">None</SelectItem>
                                                <SelectItem value="nut-free">Nut-free</SelectItem>
                                                <SelectItem value="dairy-free">Dairy-free</SelectItem>
                                                <SelectItem value="egg-free">Egg-free</SelectItem>
                                                <SelectItem value="fish-free">Fish-free</SelectItem>
                                                <SelectItem value="shellfish-free">Shellfish-free</SelectItem>
                                                <SelectItem value="soy-free">Soy-free</SelectItem>
                                                <SelectItem value="gluten-free">Gluten-free</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="cuisine" className="text-sm">Cuisine</Label>
                                        <Select name="cuisine">
                                            <SelectTrigger id="cuisine">
                                                <SelectValue placeholder="Select cuisine" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="american">American</SelectItem>
                                                <SelectItem value="italian">Italian</SelectItem>
                                                <SelectItem value="chinese">Chinese</SelectItem>
                                                <SelectItem value="mexican">Mexican</SelectItem>
                                                <SelectItem value="indian">Indian</SelectItem>
                                                <SelectItem value="japanese">Japanese</SelectItem>
                                                <SelectItem value="french">French</SelectItem>
                                                <SelectItem value="thai">Thai</SelectItem>
                                                <SelectItem value="greek">Greek</SelectItem>
                                                <SelectItem value="spanish">Spanish</SelectItem>
                                                <SelectItem value="korean">Korean</SelectItem>
                                                <SelectItem value="mediterranean">Mediterranean</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="spice" className="text-sm">Spice Level</Label>
                                        <Select name="spice">
                                            <SelectTrigger id="spice">
                                                <SelectValue placeholder="Select spice level" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="0">None</SelectItem>
                                                <SelectItem value="1">Mild</SelectItem>
                                                <SelectItem value="2">Medium</SelectItem>
                                                <SelectItem value="3">Hot</SelectItem>
                                                <SelectItem value="4">Very Hot</SelectItem>
                                                <SelectItem value="5">Extreme</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="meal_type" className="text-sm">Meal Type</Label>
                                        <Select name="meal_type">
                                            <SelectTrigger id="meal_type">
                                                <SelectValue placeholder="Select meal type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="breakfast">Breakfast</SelectItem>
                                                <SelectItem value="brunch">Brunch</SelectItem>
                                                <SelectItem value="lunch">Lunch</SelectItem>
                                                <SelectItem value="dinner">Dinner</SelectItem>
                                                <SelectItem value="snack">Snack</SelectItem>
                                                <SelectItem value="dessert">Dessert</SelectItem>
                                                <SelectItem value="appetizer">Appetizer</SelectItem>
                                                <SelectItem value="side-dish">Side Dish</SelectItem>
                                                <SelectItem value="beverage">Beverage</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            {/* Nutrition */}
                            <div className="space-y-4">
                                <Label>Nutrition Information (per serving)</Label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="calories" className="text-sm">Calories</Label>
                                        <Input
                                            id="calories"
                                            name="calories"
                                            type="number"
                                            min="0"
                                            placeholder="250"
                                            aria-invalid={!!errors.calories}
                                        />
                                        {errors.calories && (
                                            <p className="text-sm text-destructive">{errors.calories}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="protein" className="text-sm">Protein (g)</Label>
                                        <Input
                                            id="protein"
                                            name="protein"
                                            type="number"
                                            min="0"
                                            step="0.1"
                                            placeholder="12"
                                            aria-invalid={!!errors.protein}
                                        />
                                        {errors.protein && (
                                            <p className="text-sm text-destructive">{errors.protein}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="carbs" className="text-sm">Carbs (g)</Label>
                                        <Input
                                            id="carbs"
                                            name="carbs"
                                            type="number"
                                            min="0"
                                            step="0.1"
                                            placeholder="30"
                                            aria-invalid={!!errors.carbs}
                                        />
                                        {errors.carbs && (
                                            <p className="text-sm text-destructive">{errors.carbs}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="fat" className="text-sm">Fat (g)</Label>
                                        <Input
                                            id="fat"
                                            name="fat"
                                            type="number"
                                            min="0"
                                            step="0.1"
                                            placeholder="8"
                                            aria-invalid={!!errors.fat}
                                        />
                                        {errors.fat && (
                                            <p className="text-sm text-destructive">{errors.fat}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Ingredients */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Label>Ingredients</Label>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addIngredient}
                                        className="gap-2"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Add Ingredient
                                    </Button>
                                </div>

                                <div className="space-y-3">
                                    {ingredients.map((ingredient, index) => (
                                        <div key={index} className="flex gap-3 items-start">
                                            <div className="flex-1 grid grid-cols-12 gap-3">
                                                <div className="col-span-2">
                                                    <Input
                                                        type="text"
                                                        placeholder="2"
                                                        value={ingredient.quantity}
                                                        onChange={(e) => updateIngredient(index, 'quantity', e.target.value)}
                                                        name={`ingredients[${index}][quantity]`}
                                                    />
                                                </div>
                                                <div className="col-span-3">
                                                    <Input
                                                        type="text"
                                                        placeholder="cups"
                                                        value={ingredient.unit}
                                                        onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
                                                        name={`ingredients[${index}][unit]`}
                                                    />
                                                </div>
                                                <div className="col-span-7">
                                                    <Input
                                                        type="text"
                                                        placeholder="all-purpose flour"
                                                        value={ingredient.name}
                                                        onChange={(e) => updateIngredient(index, 'name', e.target.value)}
                                                        name={`ingredients[${index}][name]`}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => removeIngredient(index)}
                                                disabled={ingredients.length === 1}
                                                className="text-zinc-500 hover:text-destructive"
                                            >
                                                <X className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>

                                {errors.ingredients && (
                                    <p className="text-sm text-destructive">{errors.ingredients}</p>
                                )}
                            </div>

                            {/* Equipment */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Label>Equipment</Label>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addEquipment}
                                        className="gap-2"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Add Equipment
                                    </Button>
                                </div>

                                <div className="space-y-3">
                                    {equipment.map((item, index) => (
                                        <div key={index} className="flex gap-3 items-start">
                                            <div className="flex-1">
                                                <Input
                                                    type="text"
                                                    placeholder="e.g., Large mixing bowl, Whisk, 9-inch cake pan"
                                                    value={item.name}
                                                    onChange={(e) => updateEquipment(index, e.target.value)}
                                                    name={`equipment[${index}][name]`}
                                                    required
                                                />
                                            </div>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => removeEquipment(index)}
                                                disabled={equipment.length === 1}
                                                className="text-zinc-500 hover:text-destructive"
                                            >
                                                <X className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>

                                {errors.equipment && (
                                    <p className="text-sm text-destructive">{errors.equipment}</p>
                                )}
                            </div>

                            {/* Instructions */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Label>Instructions</Label>
                                    {instructions.length < MAX_INSTRUCTIONS && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={addInstruction}
                                            className="gap-2"
                                        >
                                            <Plus className="w-4 h-4" />
                                            Add Step
                                        </Button>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    {instructions.map((instruction, instructionIndex) => (
                                        <div key={instructionIndex} className="space-y-3 p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                                            <div className="flex gap-3 items-start">
                                                <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                                                    {instructionIndex + 1}
                                                </div>
                                                <div className="flex-1">
                                                    <Textarea
                                                        placeholder="e.g., Preheat oven to 350°F"
                                                        value={instruction.description}
                                                        onChange={(e) => updateInstruction(instructionIndex, e.target.value)}
                                                        name={`instructions[${instructionIndex}][description]`}
                                                        rows={2}
                                                        required
                                                    />
                                                </div>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => removeInstruction(instructionIndex)}
                                                    disabled={instructions.length === 1}
                                                    className="text-zinc-500 hover:text-destructive"
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </div>

                                            {/* Substeps */}
                                            {instruction.substeps.length > 0 && (
                                                <div className="ml-11 space-y-2">
                                                    {instruction.substeps.map((substep, substepIndex) => (
                                                        <div key={substepIndex} className="flex gap-3 items-start">
                                                            <div className="flex-shrink-0 w-6 h-6 bg-zinc-400 text-white rounded-full flex items-center justify-center font-medium text-xs">
                                                                {String.fromCharCode(97 + substepIndex)}
                                                            </div>
                                                            <div className="flex-1">
                                                                <Input
                                                                    type="text"
                                                                    placeholder="e.g., Make sure rack is in center position"
                                                                    value={substep.description}
                                                                    onChange={(e) => updateSubstep(instructionIndex, substepIndex, e.target.value)}
                                                                    name={`instructions[${instructionIndex}][substeps][${substepIndex}][description]`}
                                                                />
                                                            </div>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => removeSubstep(instructionIndex, substepIndex)}
                                                                className="text-zinc-500 hover:text-destructive"
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Add Substep Button */}
                                            {instruction.substeps.length < MAX_SUBSTEPS && (
                                                <div className="ml-11">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => addSubstep(instructionIndex)}
                                                        className="gap-2 text-zinc-600 dark:text-zinc-400"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                        Add Sub-step
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {errors.instructions && (
                                    <p className="text-sm text-destructive">{errors.instructions}</p>
                                )}
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    Maximum {MAX_INSTRUCTIONS} steps, each with up to {MAX_SUBSTEPS} sub-steps
                                </p>
                            </div>

                            {/* Success Message */}
                            {wasSuccessful && (
                                <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                                    <p className="text-green-800 dark:text-green-100 text-center font-medium">
                                        Recipe saved successfully! 🎉
                                    </p>
                                </div>
                            )}

                            {/* Submit Buttons */}
                            <div className="flex gap-4 justify-end pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.history.back()}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                                >
                                    {processing ? 'Saving...' : 'Save Recipe'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}

