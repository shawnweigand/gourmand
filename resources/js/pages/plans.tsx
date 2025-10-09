import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditProgress } from '@/components/ui/credit-progress';
import { PricingSection } from '@/components/ui/pricing-section';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Gem } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    // {
    //     title: 'Plans',
    //     href: '/plans',
    // },
];

interface Feature {
    name: string;
    description: string;
    included: boolean;
}

interface Price {
    price: number;
    stripe_price_id: string;
}
interface PricingTier {
    name: string;
    stripe_product_id: string;
    icon: string;
    price: {
        monthly: Price;
        yearly: Price;
    };
    description: string;
    features: Feature[];
    highlight?: boolean;
    badge?: string;
}

interface PlansPageProps {
    plans: PricingTier[];
}

export default function Credits({ plans }: PlansPageProps) {
    const page = usePage<SharedData>();
    const { auth } = page.props;
    const user = auth.user;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Credits" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                {/* Credits Overview */}
                <div className="flex justify-center w-full">
                    <Card className="w-full max-w-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Current Generations</CardTitle>
                            <Gem className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{user.credits}</div>
                            <p className="text-xs text-muted-foreground mb-3">Generations this month</p>
                            <CreditProgress
                                currentCredits={user.credits}
                                maxCredits={100}
                                size="md"
                                showText={true}
                            />
                        </CardContent>
                    </Card>
                </div>

                {/* Pricing Section */}
                <PricingSection tiers={plans} className="px-0 py-8" />
            </div>
        </AppLayout>
    );
}
