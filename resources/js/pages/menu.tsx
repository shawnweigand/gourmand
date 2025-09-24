import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Demo } from '@/components/ui/demo';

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
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Menu" />
            <div className="flex h-full flex-1 flex-col overflow-x-auto">
                <Demo />
                <div className="rounded-xl p-4">
                    {/* Menu content cleared */}
                </div>
            </div>
        </AppLayout>
    );
}
