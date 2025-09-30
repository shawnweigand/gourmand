import { Button } from '@/components/ui/button';
import { Button8 } from '@/components/ui/button-8';
import { WarpDialog, WarpDialogContent, WarpDialogTrigger } from '@/components/ui/warp-dialog';
import { CountAnimation } from '@/components/ui/count-animation';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { Sparkles, Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Kitchen',
        href: '/kitchen',
    },
];

interface KitchenPageProps {
    // preferences: App.Data.PreferencesData;
    userCredits: number;
}

export default function Kitchen({ userCredits }: KitchenPageProps) {
    // Helper functions to get emojis based on values (same as circular testimonials)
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

    const getSpiceEmoji = (spice: string) => {
        const spiceLevel = parseInt(spice);
        const spiceMap: { [key: number]: string } = {
            0: '😌',
            1: '😊',
            2: '🌶️',
            3: '🥵',
            4: '🔥',
            5: '🔥'
        };
        return spiceMap[spiceLevel] || '🌶️';
    };

    const getTimeEmoji = (time: string) => {
        const timeNum = parseInt(time);
        if (timeNum <= 15) return '⚡';
        if (timeNum <= 30) return '⏳';
        if (timeNum <= 45) return '⏰';
        return '🐌';
    };

    const getCalorieEmoji = (calorie: string) => {
        const calorieNum = parseInt(calorie);
        if (calorieNum <= 300) return '📉';
        if (calorieNum <= 500) return '⚖️';
        return '📈';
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

    // Build kitchen stats from user preferences
    const kitchenStats = [];

    // // Add all diet types
    // if (preferences?.diet && preferences.diet.length > 0) {
    //     preferences.diet.forEach((diet) => {
    //         kitchenStats.push({
    //             emoji: getDietEmoji(diet),
    //             label: 'Diet',
    //             value: diet,
    //         });
    //     });
    // }

    // // Add all allergies
    // if (preferences?.allergies && preferences.allergies.length > 0) {
    //     preferences.allergies.forEach((allergy) => {
    //         kitchenStats.push({
    //             emoji: getAllergyEmoji(allergy),
    //             label: 'Allergy',
    //             value: allergy,
    //         });
    //     });
    // }

    // if (preferences?.cuisine) {
    //     kitchenStats.push({
    //         emoji: getCuisineEmoji(preferences.cuisine),
    //         label: 'Cuisine',
    //         value: preferences.cuisine,
    //     });
    // }

    // if (preferences?.spice) {
    //     kitchenStats.push({
    //         emoji: getSpiceEmoji(preferences.spice),
    //         label: 'Spice',
    //         value: preferences.spice,
    //     });
    // }

    // if (preferences?.time) {
    //     kitchenStats.push({
    //         emoji: getTimeEmoji(preferences.time),
    //         label: 'Time',
    //         value: preferences.time,
    //     });
    // }

    // if (preferences?.calorie) {
    //     kitchenStats.push({
    //         emoji: getCalorieEmoji(preferences.calorie),
    //         label: 'Calories',
    //         value: preferences.calorie,
    //     });
    // }

    // if (preferences?.serving) {
    //     kitchenStats.push({
    //         emoji: '👥',
    //         label: 'Serving',
    //         value: preferences.serving,
    //     });
    // }

    // If no preferences are set, show default message
    if (kitchenStats.length === 0) {
        kitchenStats.push({
            emoji: '⚙️',
            label: 'Setup',
            value: 'Preferences',
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kitchen" />

            <div className="kitchen-page">
                <div className="page-header">
                    <h1 className="page-title">Let's Get Cookin' 🧑‍🍳</h1>
                    <p className="page-description">
                        Track your cooking progress and dietary preferences
                    </p>
                </div>

                {/* Recipe Action Buttons */}
                <div className="flex justify-center gap-4 mb-6">
                    {/* <Button
                        variant="outline"
                        className="px-6 py-3 text-base"
                        onClick={() => {
                            // TODO: Implement extract recipe functionality
                            console.log('Extract Recipe clicked');
                        }}
                    >
                        Extract Recipe
                    </Button> */}
                    <Button
                        variant="outline"
                        className="px-6 py-3 text-base"
                        onClick={() => {
                            // TODO: Implement write recipe functionality
                            console.log('Write Recipe clicked');
                        }}
                    >
                        Write Recipe
                    </Button>
                </div>

                {/* Generate Recipe Button */}
                {/* <div className="flex justify-center mb-10">
                    <WarpDialog>
                        <WarpDialogTrigger asChild>
                            <Button8
                                text="Generate Recipe"
                                className="my-0"
                            />
                        </WarpDialogTrigger>
                        <WarpDialogContent>
                            <div className="bg-white dark:bg-zinc-900 rounded-2xl p-10 shadow-2xl border border-zinc-200 dark:border-zinc-700 max-w-lg mx-4">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Sparkles className="w-10 h-10 text-white" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                                        Welcome to <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Sous Chef</span>
                                    </h2>
                                    <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                                        Your AI cooking assistant is ready to help you create a personalized recipe!
                                    </p>
                                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-sm font-bold">💎</span>
                                                </div>
                                                <span className="text-base font-medium text-blue-900 dark:text-blue-100">
                                                    You have <CountAnimation number={userCredits} className="inline-block font-bold text-blue-600 dark:text-blue-400 text-xl" /> credits remaining
                                                </span>
                                            </div>
                                            <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                                                This will use 1 credit
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 justify-center">
                                        <Button
                                            variant="default"
                                            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg"
                                            onClick={() => {
                                                router.post(route('kitchen.builder.initialize'));
                                            }}
                                        >
                                            Generate Recipe
                                        </Button>
                                        <Button
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 text-lg"
                                            onClick={() => {
                                                router.visit(route('credits'));
                                            }}
                                        >
                                            <Plus size={16} className="ml-2" />
                                            Add Credits
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </WarpDialogContent>
                    </WarpDialog>
                </div> */}

                {/* <div className="preferences-header mb-4 text-center">
                    <h2 className="preferences-title text-2xl font-bold">Your Preferences</h2>
                </div>
                <div className="kitchen-content">
                    <div className="info-grid">
                        {kitchenStats.map((stat, index) => (
                            <div key={index} className="info-item">
                                <div className="info-emoji">{stat.emoji}</div>
                                <div className="info-label">{stat.label}</div>
                                <div className="info-value">{stat.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex justify-center my-6">
                    <Button onClick={() => router.visit(route('menu'))} variant="outline" size="sm">Modify Preferences</Button>
                </div> */}
            </div>

            <style>{`
                .kitchen-page {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 1rem;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 2rem;
                }
                .page-title {
                    font-size: 1.875rem;
                    font-weight: 700;
                    color: #1f2937;
                    margin: 0 0 0.75rem 0;
                    line-height: 1.2;
                }
                .page-description {
                    font-size: 1rem;
                    color: #6b7280;
                    margin: 0;
                    line-height: 1.5;
                }
                .kitchen-content {
                    display: flex;
                    justify-content: center;
                    padding: 0 0.5rem;
                }
                .info-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(70px, 1fr));
                    gap: 0.75rem;
                    padding: 1rem;
                    background: rgba(0, 0, 0, 0.02);
                    border-radius: 0.75rem;
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    max-width: 800px;
                    width: 100%;
                }
                .info-item {
                    text-align: center;
                    padding: 0.375rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.125rem;
                }
                .info-label {
                    font-size: 0.625rem;
                    font-weight: 500;
                    color: #6b7280;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    line-height: 1.2;
                }
                .info-emoji {
                    font-size: 2rem;
                    line-height: 1;
                }
                .info-value {
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #1f2937;
                    line-height: 1.2;
                    word-break: break-word;
                }
                /* Small mobile screens */
                @media (max-width: 480px) {
                    .kitchen-page {
                        padding: 0.75rem;
                    }
                    .page-header {
                        margin-bottom: 1.5rem;
                    }
                    .page-title {
                        font-size: 1.5rem;
                        margin-bottom: 0.5rem;
                    }
                    .page-description {
                        font-size: 0.875rem;
                    }
                    .kitchen-content {
                        padding: 0;
                    }
                    .info-grid {
                        grid-template-columns: repeat(2, 1fr);
                        gap: 0.5rem;
                        padding: 0.75rem;
                    }
                    .info-item {
                        padding: 0.25rem;
                    }
                    .info-emoji {
                        font-size: 2rem;
                    }
                    .info-label {
                        font-size: 0.5rem;
                    }
                    .info-value {
                        font-size: 0.625rem;
                    }
                }
                /* Medium mobile screens */
                @media (min-width: 481px) and (max-width: 640px) {
                    .info-grid {
                        grid-template-columns: repeat(3, 1fr);
                        gap: 0.75rem;
                    }
                    .info-emoji {
                        font-size: 2rem;
                    }
                }
                /* Tablet and larger */
                @media (min-width: 641px) {
                    .kitchen-page {
                        padding: 2rem;
                    }
                    .page-header {
                        margin-bottom: 3rem;
                    }
                    .page-title {
                        font-size: 2.5rem;
                        margin-bottom: 1rem;
                    }
                    .page-description {
                        font-size: 1.125rem;
                    }
                    .kitchen-content {
                        padding: 0;
                    }
                    .info-grid {
                        grid-template-columns: repeat(4, 1fr);
                        gap: 1rem;
                        padding: 1.5rem;
                    }
                    .info-item {
                        padding: 0.5rem;
                        gap: 0.25rem;
                    }
                    .info-emoji {
                        font-size: 2rem;
                    }
                    .info-label {
                        font-size: 0.75rem;
                    }
                    .info-value {
                        font-size: 0.875rem;
                    }
                }
                /* Desktop */
                @media (min-width: 768px) {
                    .info-grid {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }
            `}</style>
        </AppLayout>
    );
}
