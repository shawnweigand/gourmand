import React from "react";
import { PromptBox } from "@/components/ui/prompt-box";
import { CyclingTags } from "@/components/ui/cycling-tags";
import AppLayout from "@/layouts/app-layout";
import { type BreadcrumbItem } from "@/types";

const breadcrumbs: BreadcrumbItem[] = [
    // {
    //     title: 'Kitchen',
    //     href: '/kitchen',
    // },
    // {
    //     title: 'Chat',
    //     href: '/kitchen/chat',
    // },
];

interface ChatProps {
    // Add any additional props your chat page might need
    tags: {
        label: string;
        emoji: string;
    }[];
}

export default function Chat({ tags }: ChatProps) {
    const [selectedTags, setSelectedTags] = React.useState<{ emoji: string; label: string; }[]>([]);

    const handleSelectedTagsChange = (newSelectedTags: { emoji: string; label: string; }[]) => {
        setSelectedTags(newSelectedTags);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex min-h-screen w-full flex-col bg-background dark:bg-[#212121]">
                <div className="w-full max-w-xl mx-auto flex flex-col gap-10 p-4 pt-8">
                    <p className="text-center text-3xl text-foreground">
                        Whatcha feelin?
                    </p>
                    <div className="mt-auto space-y-4">
                        <PromptBox className="bg-gray-100 dark:bg-gray-800" selectedTags={selectedTags} />
                        <CyclingTags tags={tags} onSelectedTagsChange={handleSelectedTagsChange} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
