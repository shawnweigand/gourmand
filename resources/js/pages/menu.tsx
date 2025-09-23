import { SearchBar } from '@/components/ui/search-bar';
import { FlipRevealDemo } from '@/components/flip-reveal-demo';
import AppLayout from '@/layouts/app-layout';
import { menu } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useState, useMemo } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Menu',
        href: '/menu',
    },
];

interface MenuProps {
    recipes: App.Data.RecipeData[];
    userSavedRecipeSlugs: string[];
}

export default function Menu({ recipes, userSavedRecipeSlugs }: MenuProps) {
    const [searchQuery, setSearchQuery] = useState('');

    // Filter recipes based on search query
    const filteredRecipes = useMemo(() => {
        if (!searchQuery.trim()) {
            return recipes;
        }

        const query = searchQuery.toLowerCase().trim();
        return recipes.filter(recipe => 
            recipe.title.toLowerCase().includes(query) ||
            recipe.subtitle.toLowerCase().includes(query)
        );
    }, [recipes, searchQuery]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Menu" />
            <div className="flex h-full flex-1 flex-col overflow-x-auto rounded-xl p-4">
                <div className="flex justify-center py-12">
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder="Search recipes..."
                        className="w-full max-w-lg"
                    />
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border p-8">
                    <FlipRevealDemo recipes={filteredRecipes} userSavedRecipeSlugs={userSavedRecipeSlugs} />
                </div>
            </div>
        </AppLayout>
    );
}
