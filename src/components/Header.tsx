
import React from 'react';
import { AdPlaceholder } from './AdPlaceholder';
import { LogoIcon } from './Icons';

export const Header: React.FC = () => {
    return (
        <header className="bg-white dark:bg-gray-800 shadow-md w-full">
            <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center gap-3 text-2xl font-bold text-gray-800 dark:text-white mb-4 md:mb-0">
                    <LogoIcon />
                    <span>YT Thumbnail Downloader</span>
                </div>
                <div className="w-full md:w-auto">
                    <AdPlaceholder width={728} height={90} text="Header Ad (728x90)" />
                </div>
            </div>
        </header>
    );
};
