import { CreditProgress } from '@/components/ui/credit-progress';
import { PricingSection } from '@/components/ui/pricing-section';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Calendar, Gem } from 'lucide-react';
import { cn } from '@/lib/utils';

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
    generationsThisCycle: number;
    currentPlanCredits: number;
    currentCycle: {
        cycle_start: string | null;
        cycle_end: string | null;
    };
    currentPrice: string;
    cancelAtPeriodEnd: boolean;
}

export default function Credits({ plans, generationsThisCycle, currentPlanCredits, currentCycle, currentPrice, cancelAtPeriodEnd }: PlansPageProps) {
    const page = usePage<SharedData>();
    const { auth } = page.props;
    const user = auth.user;

    // Parse date as local date to avoid timezone issues
    const [year, month, day] = currentCycle.cycle_end?.split('-').map(Number) ?? [];
    const cycleEndDate = (year && month && day) ? new Date(year, month - 1, day) : null;

    // Calculate days remaining in the current cycle
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const daysRemaining = cycleEndDate ? Math.ceil((cycleEndDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)) : null;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Credits" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                {/* Credits Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
                    <div className={cn(
                        "p-8",
                        "bg-white dark:bg-zinc-800/50",
                        "border border-zinc-200 dark:border-zinc-700",
                        "rounded-3xl shadow-md",
                        "transition-all duration-300 hover:shadow-lg"
                    )}>
                        <div className="flex flex-row items-center justify-between mb-6">
                            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Current Generations</h3>
                            <Gem className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
                        </div>
                        <div className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">{user.credits}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">Generations this cycle</p>
                        <CreditProgress
                            currentCredits={generationsThisCycle}
                            maxCredits={currentPlanCredits}
                            size="md"
                            showText={true}
                        />
                    </div>

                    <div className={cn(
                        "p-8",
                        "bg-white dark:bg-zinc-800/50",
                        "border border-zinc-200 dark:border-zinc-700",
                        "rounded-3xl shadow-md",
                        "transition-all duration-300 hover:shadow-lg"
                    )}>
                        <div className="flex flex-row items-center justify-between mb-6">
                            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Current Cycle</h3>
                            <Calendar className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
                        </div>
                        {(cycleEndDate && daysRemaining) ? (
                        <div>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">Cycle ends on</p>
                            <div className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                                {cycleEndDate.toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric'
                                })}
                            </div>
                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'} remaining
                            </p>
                        </div>
                        ) : (
                            <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">Select a plan to see your current cycle</div>
                        )}
                    </div>
                </div>

                {/* Pricing Section */}
                <PricingSection tiers={plans} currentPrice={currentPrice} cancelAtPeriodEnd={cancelAtPeriodEnd} className="px-0 py-8" />
            </div>
        </AppLayout>
    );
}
