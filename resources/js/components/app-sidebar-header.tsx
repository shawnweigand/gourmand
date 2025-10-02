import { Breadcrumbs } from '@/components/breadcrumbs';
import { CreditProgress } from '@/components/ui/credit-progress';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Gem } from 'lucide-react';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    const page = usePage<SharedData>();
    const { auth } = page.props;

    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>
            {/* <div className="ml-auto flex items-center gap-3">
                <div className="hidden sm:block min-w-32">
                    <CreditProgress
                        currentCredits={auth.user.credits}
                        maxCredits={100}
                        size="sm"
                        showText={false}
                    />
                </div>
                <Link
                    href="/credits"
                    className="font-medium hover:text-foreground transition-colors cursor-pointer flex items-center gap-1 text-sm text-muted-foreground"
                    prefetch
                >
                    💎 {auth.user.credits}
                </Link>
            </div> */}
        </header>
    );
}
