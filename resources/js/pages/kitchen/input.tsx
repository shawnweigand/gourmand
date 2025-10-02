import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Form, useForm } from '@inertiajs/react';
import { ChefHat, Plus, X } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    // {
    //     title: 'Kitchen',
    //     href: '/kitchen',
    // },
    // {
    //     title: 'Draft Recipe',
    //     href: '/kitchen/draft',
    // },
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
    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm<{
        title: string;
        subtitle: string;
        description: string;
        servings: string;
        cook_time: string;
        diet: string;
        allergies: string;
        cuisine: string;
        spice: string;
        meal_type: string;
        calories: string;
        protein: string;
        carbs: string;
        fat: string;
        ingredients: Ingredient[];
        equipment: Equipment[];
        instructions: Instruction[];
    }>({
        title: '',
        subtitle: '',
        description: '',
        servings: '',
        cook_time: '',
        diet: '',
        allergies: '',
        cuisine: '',
        spice: '',
        meal_type: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        ingredients: [{ name: '', quantity: '', unit: '' }],
        equipment: [],
        instructions: [{ description: '', substeps: [] }],
    });

    const addIngredient = () => {
        setData('ingredients', [...data.ingredients, { name: '', quantity: '', unit: '' }]);
    };

    const removeIngredient = (index: number) => {
        if (data.ingredients.length > 1) {
            setData('ingredients', data.ingredients.filter((_, i) => i !== index));
        }
    };

    const updateIngredient = (index: number, field: keyof Ingredient, value: string) => {
        const newIngredients = [...data.ingredients];
        newIngredients[index][field] = value;
        setData('ingredients', newIngredients);
    };

    const addEquipment = () => {
        setData('equipment', [...data.equipment, { name: '' }]);
    };

    const removeEquipment = (index: number) => {
        setData('equipment', data.equipment.filter((_, i) => i !== index));
    };

    const updateEquipment = (index: number, value: string) => {
        const newEquipment = [...data.equipment];
        newEquipment[index].name = value;
        setData('equipment', newEquipment);
    };

    const addInstruction = () => {
        if (data.instructions.length < MAX_INSTRUCTIONS) {
            setData('instructions', [...data.instructions, { description: '', substeps: [] }]);
        }
    };

    const removeInstruction = (index: number) => {
        if (data.instructions.length > 1) {
            setData('instructions', data.instructions.filter((_, i) => i !== index));
        }
    };

    const updateInstruction = (index: number, value: string) => {
        const newInstructions = [...data.instructions];
        newInstructions[index].description = value;
        setData('instructions', newInstructions);
    };

    const addSubstep = (instructionIndex: number) => {
        if (data.instructions[instructionIndex].substeps.length < MAX_SUBSTEPS) {
            const newInstructions = [...data.instructions];
            newInstructions[instructionIndex] = {
                ...newInstructions[instructionIndex],
                substeps: [...newInstructions[instructionIndex].substeps, { description: '' }]
            };
            setData('instructions', newInstructions);
        }
    };

    const removeSubstep = (instructionIndex: number, substepIndex: number) => {
        const newInstructions = [...data.instructions];
        newInstructions[instructionIndex] = {
            ...newInstructions[instructionIndex],
            substeps: newInstructions[instructionIndex].substeps.filter((_, i) => i !== substepIndex)
        };
        setData('instructions', newInstructions);
    };

    const updateSubstep = (instructionIndex: number, substepIndex: number, value: string) => {
        const newInstructions = [...data.instructions];
        newInstructions[instructionIndex] = {
            ...newInstructions[instructionIndex],
            substeps: newInstructions[instructionIndex].substeps.map((substep, index) =>
                index === substepIndex ? { ...substep, description: value } : substep
            )
        };
        setData('instructions', newInstructions);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/kitchen/draft', {
            onSuccess: () => {
                reset();
            },
        });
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

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Recipe Title */}
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            id="title"
                            name="title"
                            type="text"
                            placeholder="e.g., Grandma's Secret Chocolate Cake"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            aria-invalid={!!errors.title}
                            className="placeholder:text-zinc-400"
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
                            value={data.subtitle}
                            onChange={(e) => setData('subtitle', e.target.value)}
                            aria-invalid={!!errors.subtitle}
                            className="placeholder:text-zinc-400"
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
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            aria-invalid={!!errors.description}
                            className="placeholder:text-zinc-400"
                        />
                        {errors.description && (
                            <p className="text-sm text-destructive">{errors.description}</p>
                        )}
                    </div>

                    {/* Servings & Cook Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="servings">Servings</Label>
                            <Input
                                id="servings"
                                name="servings"
                                type="number"
                                min="1"
                                placeholder="4"
                                value={data.servings}
                                onChange={(e) => setData('servings', e.target.value)}
                                aria-invalid={!!errors.servings}
                                className="placeholder:text-zinc-400"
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
                                value={data.cook_time}
                                onChange={(e) => setData('cook_time', e.target.value)}
                                aria-invalid={!!errors.cook_time}
                                className="placeholder:text-zinc-400"
                            />
                            {errors.cook_time && (
                                <p className="text-sm text-destructive">{errors.cook_time}</p>
                            )}
                        </div>
                    </div>

                    {/* Recipe Attributes (Optional) */}
                    <div className="space-y-4">
                        <Label className="text-lg font-semibold">Recipe Attributes (Optional)</Label>
                        <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="diet" className="text-sm">Diet</Label>
                                <Select value={data.diet} onValueChange={(value) => setData('diet', value)}>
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
                                <Select value={data.allergies} onValueChange={(value) => setData('allergies', value)}>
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
                                <Select value={data.cuisine} onValueChange={(value) => setData('cuisine', value)}>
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
                                <Select value={data.spice} onValueChange={(value) => setData('spice', value)}>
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
                                <Select value={data.meal_type} onValueChange={(value) => setData('meal_type', value)}>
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
                    </div>

                    {/* Nutrition Information Section */}
                    <div className="space-y-4">
                        <div>
                            <Label className="text-lg font-semibold">Nutrition Information (optional)</Label>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">per serving</p>
                        </div>
                        <div className="p-6 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="calories" className="text-sm">Calories</Label>
                                <Input
                                    id="calories"
                                    name="calories"
                                    type="number"
                                    min="0"
                                    placeholder="250"
                                    value={data.calories}
                                    onChange={(e) => setData('calories', e.target.value)}
                                    aria-invalid={!!errors.calories}
                                    className="placeholder:text-zinc-400"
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
                                    value={data.protein}
                                    onChange={(e) => setData('protein', e.target.value)}
                                    aria-invalid={!!errors.protein}
                                    className="placeholder:text-zinc-400"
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
                                    value={data.carbs}
                                    onChange={(e) => setData('carbs', e.target.value)}
                                    aria-invalid={!!errors.carbs}
                                    className="placeholder:text-zinc-400"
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
                                    value={data.fat}
                                    onChange={(e) => setData('fat', e.target.value)}
                                    aria-invalid={!!errors.fat}
                                    className="placeholder:text-zinc-400"
                                />
                                {errors.fat && (
                                    <p className="text-sm text-destructive">{errors.fat}</p>
                                )}
                            </div>
                        </div>
                        </div>
                    </div>

                    {/* Ingredients Section */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label className="text-lg font-semibold">Ingredients</Label>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">at least one is required</p>
                            </div>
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
                        <div className="p-6 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">

                        <div className="space-y-3">
                            {data.ingredients.map((ingredient, index) => (
                                <div key={index} className="flex gap-3 items-start">
                                    <div className="flex-1 grid grid-cols-12 gap-3">
                                        <div className="col-span-2">
                                            <Label htmlFor={`ingredients[${index}][quantity]`} className="text-sm text-zinc-600 dark:text-zinc-400">
                                                Quantity
                                            </Label>
                                            <Input
                                                id={`ingredients[${index}][quantity]`}
                                                type="text"
                                                placeholder="2"
                                                value={ingredient.quantity}
                                                onChange={(e) => updateIngredient(index, 'quantity', e.target.value)}
                                                name={`ingredients[${index}][quantity]`}
                                                className="placeholder:text-zinc-400"
                                            />
                                        </div>
                                        <div className="col-span-3">
                                            <Label htmlFor={`ingredients[${index}][unit]`} className="text-sm text-zinc-600 dark:text-zinc-400">
                                                Unit
                                            </Label>
                                            <Input
                                                id={`ingredients[${index}][unit]`}
                                                type="text"
                                                placeholder="cups"
                                                value={ingredient.unit}
                                                onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
                                                name={`ingredients[${index}][unit]`}
                                                className="placeholder:text-zinc-400"
                                            />
                                        </div>
                                        <div className="col-span-7">
                                            <Label htmlFor={`ingredients[${index}][name]`} className="text-sm text-zinc-600 dark:text-zinc-400">
                                                Ingredient
                                            </Label>
                                            <Input
                                                id={`ingredients[${index}][name]`}
                                                type="text"
                                                placeholder="all-purpose flour"
                                                value={ingredient.name}
                                                onChange={(e) => updateIngredient(index, 'name', e.target.value)}
                                                name={`ingredients[${index}][name]`}
                                                className="placeholder:text-zinc-400"
                                            />
                                        </div>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => removeIngredient(index)}
                                        disabled={data.ingredients.length === 1}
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
                        {Object.keys(errors).filter(key => key.startsWith('ingredients.')).map(key => (
                            <p key={key} className="text-sm text-destructive">{(errors as any)[key]}</p>
                        ))}
                        </div>
                    </div>

                    {/* Equipment Section */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label className="text-lg font-semibold">Equipment (optional)</Label>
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
                        <div className="p-6 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">

                        {data.equipment.length === 0 ? (
                            <div className="text-center py-8">
                                <p className="text-zinc-500 dark:text-zinc-400 mb-4">No equipment specified</p>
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
                        ) : (
                            <div className="space-y-3">
                                {data.equipment.map((item, index) => (
                                    <div key={index} className="flex gap-3 items-start">
                                        <div className="flex-1">
                                            <Input
                                                type="text"
                                                placeholder="e.g., Large mixing bowl, Whisk, 9-inch cake pan"
                                                value={item.name}
                                                onChange={(e) => updateEquipment(index, e.target.value)}
                                                name={`equipment[${index}][name]`}
                                                className="placeholder:text-zinc-400"
                                            />
                                        </div>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeEquipment(index)}
                                            className="text-zinc-500 hover:text-destructive"
                                        >
                                            <X className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {errors.equipment && (
                            <p className="text-sm text-destructive">{errors.equipment}</p>
                        )}
                        {Object.keys(errors).filter(key => key.startsWith('equipment.')).map(key => (
                            <p key={key} className="text-sm text-destructive">{(errors as any)[key]}</p>
                        ))}
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Instructions</Label>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                    Maximum {MAX_INSTRUCTIONS} steps, each with up to {MAX_SUBSTEPS} sub-steps
                                </p>
                            </div>
                            {data.instructions.length < MAX_INSTRUCTIONS && (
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
                            {data.instructions.map((instruction, instructionIndex) => (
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
                                                className="placeholder:text-zinc-400"
                                            />
                                        </div>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeInstruction(instructionIndex)}
                                            disabled={data.instructions.length === 1}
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
                                                                    className="placeholder:text-zinc-400"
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
                        {Object.keys(errors).filter(key => key.startsWith('instructions.')).map(key => (
                            <p key={key} className="text-sm text-destructive">{(errors as any)[key]}</p>
                        ))}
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
                </form>
            </div>
        </AppLayout>
    );
}

