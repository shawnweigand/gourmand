import { SearchBar } from '@/components/ui/search-bar';
import { FlipRevealDemo } from '@/components/flip-reveal-demo';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useState, useMemo } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    // {
    //     title: 'Cookbook',
    //     href: '/cookbook',
    // },
];

interface CookbookProps {
    allRecipes: App.Data.RecipeData[];
    recipesV2: App.Data.RecipeV2.RecipeV2Data[];
    userSavedRecipeSlugs: string[];
    userSavedRecipeUuids: string[];
}

export default function Cookbook({ allRecipes, recipesV2, userSavedRecipeSlugs, userSavedRecipeUuids }: CookbookProps) {
    const [searchQuery, setSearchQuery] = useState('');

    // Filter recipes based on search query
    const filteredRecipes = useMemo(() => {
        if (!searchQuery.trim()) {
            return allRecipes;
        }

        const query = searchQuery.toLowerCase().trim();
        return allRecipes.filter(recipe =>
            recipe.title.toLowerCase().includes(query) ||
            recipe.subtitle.toLowerCase().includes(query)
        );
    }, [allRecipes, searchQuery]);

    // Filter RecipeV2 based on search query
    const filteredRecipesV2 = useMemo(() => {
        if (!searchQuery.trim()) {
            return recipesV2;
        }

        const query = searchQuery.toLowerCase().trim();
        return recipesV2.filter(recipe =>
            recipe.title.toLowerCase().includes(query) ||
            (recipe.subtitle && recipe.subtitle.toLowerCase().includes(query))
        );
    }, [recipesV2, searchQuery]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Your Cookbook" />
            <div className="flex h-full flex-1 flex-col overflow-x-auto rounded-xl p-4">
                <div className="flex justify-center py-12">
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder="Search your recipes..."
                        className="w-full max-w-lg"
                    />
                </div>
                {(filteredRecipes.length > 0 || filteredRecipesV2.length > 0) ? (
                    <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border p-8">
                        <FlipRevealDemo
                            recipes={filteredRecipes}
                            recipesV2={filteredRecipesV2}
                            userSavedRecipeSlugs={userSavedRecipeSlugs}
                            userSavedRecipeUuids={userSavedRecipeUuids}
                            searchQuery={searchQuery}
                        />
                    </div>
                ) : (
                    <div className="flex flex-1 items-center justify-center rounded-xl border border-sidebar-border/70 dark:border-sidebar-border p-8">
                        <div className="text-center">
                            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                                {searchQuery ? 'No recipes found' : 'Your cookbook is empty'}
                            </h2>
                            <p className="text-neutral-600 dark:text-neutral-400">
                                {searchQuery
                                    ? 'Try adjusting your search terms'
                                    : 'Browse the menu to unlock recipes for your cookbook'
                                }
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
