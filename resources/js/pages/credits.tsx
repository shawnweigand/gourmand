import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Gem, CreditCard, Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Credits',
        href: '/credits',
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
                            <p className="text-xs text-muted-foreground">Available credits</p>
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
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Plus className="h-5 w-5" />
                            Purchase Credits
                        </CardTitle>
                        <CardDescription>
                            Buy more credits to continue using our recipe generation service
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-3">
                            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer">
                                <CardContent className="p-6 text-center">
                                    <div className="text-3xl font-bold">10</div>
                                    <div className="text-sm text-muted-foreground mb-4">Credits</div>
                                    <div className="text-2xl font-bold mb-2">$9.99</div>
                                    <Button className="w-full" asChild>
                                        <Link href="/checkout?credits=10">
                                            Purchase
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card className="border-2 border-primary hover:border-primary transition-colors cursor-pointer">
                                <CardContent className="p-6 text-center relative">
                                    <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                                        Popular
                                    </Badge>
                                    <div className="text-3xl font-bold">50</div>
                                    <div className="text-sm text-muted-foreground mb-4">Credits</div>
                                    <div className="text-2xl font-bold mb-2">$39.99</div>
                                    <div className="text-sm text-green-600 mb-2">Save 20%</div>
                                    <Button className="w-full" asChild>
                                        <Link href="/checkout?credits=50">
                                            Purchase
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer">
                                <CardContent className="p-6 text-center">
                                    <div className="text-3xl font-bold">100</div>
                                    <div className="text-sm text-muted-foreground mb-4">Credits</div>
                                    <div className="text-2xl font-bold mb-2">$69.99</div>
                                    <div className="text-sm text-green-600 mb-2">Save 30%</div>
                                    <Button className="w-full" asChild>
                                        <Link href="/checkout?credits=100">
                                            Purchase
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </CardContent>
                </Card>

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
