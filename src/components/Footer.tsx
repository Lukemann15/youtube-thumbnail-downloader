
import React from 'react';
import { AdPlaceholder } from './AdPlaceholder';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
            <div className="container mx-auto px-4 py-8 flex flex-col items-center gap-6">
                <div className="w-full">
                    <AdPlaceholder width={728} height={90} text="Footer Ad (728x90)" />
                </div>
                <p className="text-center text-gray-600 dark:text-gray-400">
                    &copy; {currentYear} YT Thumbnail Downloader. All Rights Reserved.
                </p>
                <p className="text-center text-sm text-gray-500 dark:text-gray-500 max-w-2xl">
                    Disclaimer: This tool is for personal use only. All thumbnails are the property of their respective owners. Please respect copyright and the intellectual property of content creators.
                </p>
            </div>
        </footer>
    );
};
