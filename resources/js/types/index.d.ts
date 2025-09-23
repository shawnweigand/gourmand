import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

declare global {
    function route(name: string, params?: any): string;
}

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    credits: number;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Recipe {
    slug: string;
    source_type?: string;
    source_url?: string;
    title: string;
    subtitle: string;
    ready_in_minutes: number;
    nutrition: {
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
        fiber: number;
        sugar: number;
        sodium: number;
    };
    servings: number;
    description: string;
    image: string;
    equipment: Array<{
        id: string;
        name: string;
        image?: string;
    }>;
    ingredients: Array<{
        id: string;
        name: string;
        amount: number;
        unit: string;
        image?: string;
    }>;
    diets: string[];
    allergens: string[];
    trait?: string;
    intro_audio?: string;
    instructions: Array<{
        id: string;
        title: string;
        description: string;
        time_minutes: number;
        image?: string;
        substeps: Array<{
            id: string;
            description: string;
            time_minutes: number;
        }>;
    }>;
}
