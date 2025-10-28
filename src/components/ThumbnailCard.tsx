
import React, { useState } from 'react';
import type { ThumbnailOption } from '../types';
import { DownloadIcon, LoaderIcon } from './Icons';

interface ThumbnailCardProps {
    thumbnail: ThumbnailOption;
}

export const ThumbnailCard: React.FC<ThumbnailCardProps> = ({ thumbnail }) => {
    const [isDownloading, setIsDownloading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDownload = async () => {
        setIsDownloading(true);
        setError(null);
        try {
            const response = await fetch(thumbnail.url);
            if (!response.ok || response.headers.get('content-length') === '0') {
                 // Fallback for when maxresdefault isn't available
                 if(thumbnail.quality === 'maxresdefault') {
                     const fallbackUrl = thumbnail.url.replace('maxresdefault.jpg', 'hqdefault.jpg');
                     await downloadImage(fallbackUrl);
                 } else {
                    throw new Error('Image not found or is empty.');
                 }
            } else {
                await downloadImage(thumbnail.url);
            }
        } catch (e) {
            console.error('Download failed:', e);
            setError('Download failed. Image might not be available at this quality.');
        } finally {
            setIsDownloading(false);
        }
    };

    const downloadImage = async (url: string) => {
        const response = await fetch(url);
        const blob = await response.blob();
        const objectUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = `thumbnail-${thumbnail.quality}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(objectUrl);
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
            <div className="relative">
                <img 
                    src={thumbnail.url} 
                    alt={`${thumbnail.label} thumbnail`}
                    className="w-full h-auto aspect-video object-cover" 
                    onError={(e) => {
                        // YouTube returns a 404 for maxresdefault if it doesn't exist.
                        // We can replace it with a lower quality one for display.
                        if (thumbnail.quality === 'maxresdefault') {
                             (e.target as HTMLImageElement).src = thumbnail.url.replace('maxresdefault.jpg', 'hqdefault.jpg');
                        }
                    }}
                />
                <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs font-bold px-2 py-1 rounded-md">
                    {thumbnail.width} x {thumbnail.height}
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{thumbnail.label}</h3>
                <div className="flex-grow mt-4">
                    {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                </div>
                <button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 transition-colors duration-300 disabled:bg-red-400 disabled:cursor-wait"
                >
                    {isDownloading ? (
                        <>
                            <LoaderIcon />
                            <span>Downloading...</span>
                        </>
                    ) : (
                        <>
                            <DownloadIcon />
                            <span>Download</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};
