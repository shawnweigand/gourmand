import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditProgress } from '@/components/ui/credit-progress';
import { Pricing } from '@/components/ui/pricing';
import { PricingSection } from '@/components/ui/pricing-section';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Gem, CreditCard, Sparkles, ChefHat } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    // {
    //     title: 'Plans',
    //     href: '/plans',
    // },
];

const pricingTiers = [
    {
        name: "Entrée",
        price: {
            monthly: 2,
            yearly: 19,
        },
        description: "Perfect for home cooks exploring new recipes",
        highlight: true,
        badge: "Limited Time Offer",
        icon: (
            <div className="relative">
                <ChefHat className="w-7 h-7 relative z-10 text-zinc-600 dark:text-zinc-400" />
            </div>
        ),
        features: [
            {
                name: "100 Recipe Credits",
                description: "Generate up to 100 AI-powered recipes",
                included: true,
            },
            {
                name: "Basic Recipe Customization",
                description: "Adjust ingredients and servings",
                included: true,
            },
            {
                name: "Recipe Library",
                description: "Save and organize your favorite recipes",
                included: true,
            },
            {
                name: "Priority Support",
                description: "24/7 priority email and chat support",
                included: false,
            },
        ],
    },
    // {
    //     name: "Pro",
    //     price: {
    //         monthly: 19,
    //         yearly: 190,
    //     },
    //     description: "Ideal for passionate cooks and food enthusiasts",
    //     highlight: true,
    //     badge: "Most Popular",
    //     icon: (
    //         <div className="relative">
    //             <Sparkles className="w-7 h-7 relative z-10" />
    //         </div>
    //     ),
    //     features: [
    //         {
    //             name: "Unlimited Recipe Credits",
    //             description: "Generate unlimited AI-powered recipes",
    //             included: true,
    //         },
    //         {
    //             name: "Advanced Customization",
    //             description: "Full control over dietary preferences and restrictions",
    //             included: true,
    //         },
    //         {
    //             name: "Kitchen Assistant",
    //             description: "AI-powered cooking guidance and tips",
    //             included: true,
    //         },
    //         {
    //             name: "Priority Support",
    //             description: "24/7 priority email and chat support",
    //             included: true,
    //         },
    //     ],
    // }
];

export default function Credits() {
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
                <PricingSection tiers={pricingTiers} className="px-0 py-8" />
            </div>
        </AppLayout>
    );
}
