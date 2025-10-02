import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditProgress } from '@/components/ui/credit-progress';
import { Pricing } from '@/components/ui/pricing';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Gem, CreditCard } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    // {
    //     title: 'Plans',
    //     href: '/plans',
    // },
];

const creditPlans = [
    {
        name: "Starter",
        price: "10",
        yearlyPrice: "8",
        period: "credits",
        features: [
            "10 recipe generations",
            "Basic nutritional information",
            "Standard cooking instructions",
            "No expiration"
        ],
        description: "Perfect for occasional cooking",
        buttonText: "Purchase Credits",
        href: "/checkout?credits=10",
        isPopular: false,
    },
    {
        name: "Popular",
        price: "50",
        yearlyPrice: "40",
        period: "credits",
        features: [
            "50 recipe generations",
            "Detailed nutritional information",
            "Advanced cooking instructions",
            "Recipe variations (0.5 credits each)",
            "Priority support",
            "No expiration"
        ],
        description: "Great for regular home cooks",
        buttonText: "Purchase Credits",
        href: "/checkout?credits=50",
        isPopular: true,
    },
    {
        name: "Professional",
        price: "100",
        yearlyPrice: "70",
        period: "credits",
        features: [
            "100 recipe generations",
            "Complete nutritional analysis",
            "Professional cooking instructions",
            "Unlimited recipe variations",
            "Priority support",
            "Bulk recipe generation",
            "No expiration"
        ],
        description: "Ideal for food professionals",
        buttonText: "Purchase Credits",
        href: "/checkout?credits=100",
        isPopular: false,
    },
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
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
                            <Gem className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{user.credits}</div>
                            <p className="text-xs text-muted-foreground mb-3">Available credits</p>
                            <CreditProgress
                                currentCredits={user.credits}
                                maxCredits={100}
                                size="md"
                                showText={true}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">This Month</CardTitle>
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">0</div>
                            <p className="text-xs text-muted-foreground">Credits used</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Status</CardTitle>
                            <Badge variant={user.credits > 0 ? "default" : "destructive"}>
                                {user.credits > 0 ? "Active" : "Low"}
                            </Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {user.credits > 10 ? "Good" : user.credits > 0 ? "Low" : "Empty"}
                            </div>
                            <p className="text-xs text-muted-foreground">Account status</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Purchase Credits */}
                <Pricing
                    plans={creditPlans}
                    title="Purchase Credits"
                    description="Buy more credits to continue using our recipe generation service.\nChoose the package that best fits your cooking needs."
                />

                {/* How Credits Work */}
                <Card>
                    <CardHeader>
                        <CardTitle>How Credits Work</CardTitle>
                        <CardDescription>
                            Learn about our credit system and how to use them effectively
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <h4 className="font-semibold">Recipe Generation</h4>
                                <p className="text-sm text-muted-foreground">
                                    Each recipe generation costs 1 credit. This includes ingredient lists,
                                    cooking instructions, and nutritional information.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">Recipe Variations</h4>
                                <p className="text-sm text-muted-foreground">
                                    Creating variations of existing recipes costs 0.5 credits.
                                    Perfect for dietary modifications or portion adjustments.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">No Expiration</h4>
                                <p className="text-sm text-muted-foreground">
                                    Credits never expire and can be used at any time.
                                    Purchase when you need them or stock up for future use.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">Refund Policy</h4>
                                <p className="text-sm text-muted-foreground">
                                    Unused credits can be refunded within 30 days of purchase.
                                    Contact support for assistance with refunds.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
