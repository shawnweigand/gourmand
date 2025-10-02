import { AppContent } from '@/components/app-content';
import { AppHeader } from '@/components/app-header';
import { AppShell } from '@/components/app-shell';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { type BreadcrumbItem } from '@/types';
import { type PropsWithChildren } from 'react';

export default function AppHeaderLayout({ children, breadcrumbs = [] }: PropsWithChildren<{ breadcrumbs?: BreadcrumbItem[] }>) {
    return (
        <AppShell variant="header">
            <AppHeader />
            <div className="px-4 py-6 md:px-6 lg:px-8">
                {breadcrumbs.length > 0 && (
                    <div className="mb-4">
                        <Breadcrumbs breadcrumbs={breadcrumbs} />
                    </div>
                )}
                <AppContent variant="header">
                    {children}
                </AppContent>
            </div>
        </AppShell>
    );
}
