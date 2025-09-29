import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { ArrowLeft, Sparkles } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Kitchen',
        href: '/kitchen',
    },
];

interface KitchenBuilderPageProps {
    preferences: App.Data.PreferencesData;
}

export default function KitchenBuilder({ preferences }: KitchenBuilderPageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Recipe Builder" />

        </AppLayout>
    );
}
