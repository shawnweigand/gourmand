import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Demo } from '@/components/ui/demo';
import Globe3D from '@/components/ui/hero';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Menu',
        href: '/menu',
    },
];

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

interface MenuProps {
    preferences: PreferencesData;
}

export default function Menu({ preferences }: MenuProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Menu" />
            <div className="flex h-full flex-1 flex-col overflow-x-auto">
                <Globe3D preferences={preferences} />
                <div className="rounded-xl p-4">
                    {/* Menu content cleared */}
                </div>
            </div>
        </AppLayout>
    );
}
