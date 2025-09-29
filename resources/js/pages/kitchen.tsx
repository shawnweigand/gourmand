import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { ChefHat, Clock, Users, TrendingUp } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Kitchen',
        href: '/kitchen',
    },
];

export default function Kitchen() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kitchen" />

        </AppLayout>
    );
}
