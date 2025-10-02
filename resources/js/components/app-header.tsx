import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { UserMenuContent } from '@/components/user-menu-content';
import { type NavItem, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Gem, Folder, NotebookText, Bookmark, ChefHat, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AppLogoIcon from './app-logo-icon';
import { cn } from '@/lib/utils';

const mainNavItems: NavItem[] = [
    {
        title: 'Kitchen',
        href: '/kitchen',
        icon: ChefHat,
    },
    {
        title: 'Cookbook',
        href: '/cookbook',
        icon: Bookmark,
    },
    {
        title: 'Plans',
        href: '/plans',
        icon: Gem,
    },
];

export function AppHeader() {
    const page = usePage<SharedData>();
    const { auth } = page.props;

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center justify-between px-4 md:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/kitchen" prefetch className="flex items-center gap-2 font-semibold">
                    <div className="flex aspect-square size-8 items-center justify-center rounded-md">
                        {/* <AppLogoIcon className="size-5 fill-current" /> */}
                        <img src="/gourmand.png" alt="Gourmand Logo" className="h-12 w-12 object-contain" />
                    </div>
                    <span className="hidden sm:inline-block">Gourmand</span>
                </Link>

                {/* Navigation */}
                <nav className="flex items-center justify-center gap-1 mx-4 flex-1">
                    {mainNavItems.map((item) => {
                        const isActive = page.url.startsWith(typeof item.href === 'string' ? item.href : item.href.url);
                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                prefetch
                                className={cn(
                                    'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                                    isActive
                                        ? 'bg-accent text-accent-foreground'
                                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                )}
                            >
                                {item.icon && <item.icon className="size-4" />}
                                <span className="hidden md:inline-block">{item.title}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* User Menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center gap-2 px-2 h-auto">
                            <UserInfo user={auth.user} />
                            <ChevronDown className="size-4 text-muted-foreground" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end">
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
