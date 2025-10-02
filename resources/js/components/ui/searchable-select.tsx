import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SearchableSelectProps {
    value: string;
    onValueChange: (value: string) => void;
    placeholder?: string;
    options: Record<string, { label: string; image_url?: string }>;
    className?: string;
    disabled?: boolean;
}

export function SearchableSelect({
    value,
    onValueChange,
    placeholder = "Search and select...",
    options,
    className = "",
    disabled = false
}: SearchableSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [displayValue, setDisplayValue] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Filter options based on search term
    const filteredOptions = Object.entries(options).filter(([key, config]) =>
        config.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Update display value when value changes
    useEffect(() => {
        if (value) {
            const option = Object.entries(options).find(([key, config]) => config.label === value);
            setDisplayValue(option ? option[1].label : value);
        } else {
            setDisplayValue('');
        }
    }, [value, options]);

    // Handle clicking outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearchTerm('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (optionKey: string, optionLabel: string) => {
        onValueChange(optionLabel);
        setDisplayValue(optionLabel);
        setIsOpen(false);
        setSearchTerm('');
    };

    const handleClear = () => {
        onValueChange('');
        setDisplayValue('');
        setSearchTerm('');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setSearchTerm(inputValue);
        setDisplayValue(inputValue);
        onValueChange(inputValue);
        
        if (!isOpen) {
            setIsOpen(true);
        }
    };

    const handleInputFocus = () => {
        setIsOpen(true);
        if (inputRef.current) {
            inputRef.current.select();
        }
    };

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <div className="relative">
                <Input
                    ref={inputRef}
                    type="text"
                    value={displayValue}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    placeholder={placeholder}
                    disabled={disabled}
                    className="pr-20"
                />
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    {displayValue && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleClear}
                            className="h-6 w-6 p-0 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                            <X className="h-3 w-3" />
                        </Button>
                    )}
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsOpen(!isOpen)}
                        className="h-6 w-6 p-0 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                        <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </Button>
                </div>
            </div>

            {isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-md shadow-lg max-h-60 overflow-auto">
                    {/* Show current typed value as first option if it's not empty and not already in the list */}
                    {searchTerm && searchTerm.trim() !== '' && !filteredOptions.some(([_, config]) => config.label.toLowerCase() === searchTerm.toLowerCase()) && (
                        <button
                            type="button"
                            className="w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 focus:bg-zinc-100 dark:focus:bg-zinc-800 focus:outline-none border-b border-zinc-200 dark:border-zinc-700"
                            onClick={() => handleSelect('', searchTerm)}
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                                    Use "{searchTerm}"
                                </span>
                            </div>
                        </button>
                    )}
                    
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map(([key, config]) => (
                            <button
                                key={key}
                                type="button"
                                className="w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 focus:bg-zinc-100 dark:focus:bg-zinc-800 focus:outline-none"
                                onClick={() => handleSelect(key, config.label)}
                            >
                                <div className="flex items-center gap-2">
                                    {config.image_url && (
                                        <img
                                            src={config.image_url}
                                            alt={config.label}
                                            className="w-4 h-4 object-cover rounded"
                                        />
                                    )}
                                    <span className="text-sm">{config.label}</span>
                                </div>
                            </button>
                        ))
                    ) : (
                        !searchTerm && (
                            <div className="px-3 py-2 text-sm text-zinc-500 dark:text-zinc-400">
                                No options found
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
}
