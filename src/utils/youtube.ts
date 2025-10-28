
import type { ThumbnailOption } from '../types';

export const extractVideoId = (url: string): string | null => {
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([\w-]{11})(?:\S+)?/;
    const match = url.match(regex);
    return match ? match[1] : null;
};

export const generateThumbnailUrls = (videoId: string): ThumbnailOption[] => {
    const baseUrl = `https://img.youtube.com/vi/${videoId}/`;
    
    return [
        {
            quality: 'maxresdefault',
            url: `${baseUrl}maxresdefault.jpg`,
            width: 1920,
            height: 1080,
            label: 'Full HD (1080p)',
        },
        {
            quality: 'sddefault',
            url: `${baseUrl}sddefault.jpg`,
            width: 640,
            height: 480,
            label: 'Standard Definition (480p)',
        },
        {
            quality: 'hqdefault',
            url: `${baseUrl}hqdefault.jpg`,
            width: 480,
            height: 360,
            label: 'High Quality (360p)',
        },
        {
            quality: 'mqdefault',
            url: `${baseUrl}mqdefault.jpg`,
            width: 320,
            height: 180,
            label: 'Medium Quality (180p)',
        },
        {
            quality: 'default',
            url: `${baseUrl}default.jpg`,
            width: 120,
            height: 90,
            label: 'Default Quality',
        },
    ];
};
