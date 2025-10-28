
import React from 'react';

interface AdPlaceholderProps {
    width: number;
    height: number;
    text: string;
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ text }) => {
    return (
        <div 
            className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed border-gray-400 dark:border-gray-500 flex items-center justify-center w-full max-w-[728px] h-[90px] mx-auto"
        >
            <span className="text-gray-500 dark:text-gray-400 font-semibold">{text}</span>
        </div>
    );
};
