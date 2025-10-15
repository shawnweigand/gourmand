import { type ReactNode } from 'react';
import { Toaster } from 'sonner';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';

interface SimpleLayoutProps {
    children: ReactNode;
}

export default function SimpleLayout({ children }: SimpleLayoutProps) {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="flex h-16 items-center justify-between px-4 md:px-6 lg:px-8">
                    {/* Logo */}
                    <Link href="/" prefetch className="flex items-center gap-2 font-semibold">
                        <div className="flex aspect-square size-8 items-center justify-center rounded-md">
                            <img src="/gourmand.png" alt="Gourmand Logo" className="h-8 w-8 object-contain" />
                        </div>
                        <span className="hidden sm:inline-block">Gourmand</span>
                    </Link>

                    {/* Login Button */}
                    <Button asChild>
                        <Link href={route('login')}>
                            Try for free!
                        </Link>
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main>
                {children}
            </main>

            <Toaster />
        </div>
    );
}
