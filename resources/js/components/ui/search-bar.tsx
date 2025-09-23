import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search recipes...", className = "" }: SearchBarProps) {
    const handleClear = () => {
        onChange("");
    };

    return (
        <div className={`relative ${className}`}>
            <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <Input
                    type="text"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="pl-12 pr-12 h-14 text-base rounded-full bg-gray-100 border-gray-200 focus:bg-white focus:border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:focus:bg-gray-700 dark:focus:border-gray-600"
                />
                {value && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleClear}
                        className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 p-0 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}
