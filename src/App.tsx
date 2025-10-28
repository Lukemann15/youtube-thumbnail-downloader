
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ThumbnailCard } from './components/ThumbnailCard';
import { SearchIcon, LoaderIcon } from './components/Icons';
import { extractVideoId, generateThumbnailUrls } from './utils/youtube';
import type { ThumbnailOption } from './types';

const App: React.FC = () => {
    const [url, setUrl] = useState<string>('');
    const [thumbnails, setThumbnails] = useState<ThumbnailOption[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setThumbnails([]);

        if (!url) {
            setError('Please enter a YouTube video URL.');
            return;
        }

        setLoading(true);
        try {
            const videoId = extractVideoId(url);
            if (!videoId) {
                setError('Invalid YouTube URL. Please check the link and try again.');
                return;
            }
            
            const generatedThumbnails = generateThumbnailUrls(videoId);
            setThumbnails(generatedThumbnails);
        } catch (err) {
            setError('An unexpected error occurred. Please try again later.');
        } finally {
            setLoading(false);
        }
    }, [url]);

    return (
        <div className="flex flex-col min-h-screen font-sans text-gray-800 dark:text-gray-200">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
                <section className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
                        YouTube Thumbnail Downloader
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300">
                        Quickly and easily download high-quality thumbnails from any YouTube video for free. Just paste the video link below to get started.
                    </p>
                </section>

                <section className="mt-12 max-w-2xl mx-auto">
                    <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row items-center gap-2">
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="Paste YouTube video URL here..."
                            className="w-full px-5 py-4 text-lg text-gray-700 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-300"
                            aria-label="YouTube Video URL"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-red-600 rounded-full hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 transition-all duration-300 disabled:bg-red-400 disabled:cursor-not-allowed"
                            aria-label="Get Thumbnails"
                        >
                            {loading ? (
                                <>
                                    <LoaderIcon />
                                    <span>Processing...</span>
                                </>
                            ) : (
                                <>
                                    <SearchIcon />
                                    <span>Get Thumbnails</span>
                                </>
                            )}
                        </button>
                    </form>
                    {error && <p className="mt-4 text-center text-red-500 font-semibold">{error}</p>}
                </section>

                {thumbnails.length > 0 && (
                    <section className="mt-16">
                        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">Available Qualities</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {thumbnails.map((thumb) => (
                                <ThumbnailCard key={thumb.quality} thumbnail={thumb} />
                            ))}
                        </div>
                    </section>
                )}
                
                <section className="mt-20 max-w-3xl mx-auto text-gray-700 dark:text-gray-300 space-y-8">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">How It Works</h2>
                        <ol className="list-decimal list-inside space-y-2">
                            <li>Find the YouTube video whose thumbnail you want to download.</li>
                            <li>Copy the video's URL from your browser's address bar.</li>
                            <li>Paste the URL into the search box on this page.</li>
                            <li>Click "Get Thumbnails" to see all available image qualities.</li>
                            <li>Choose your desired quality and click "Download" to save the image.</li>
                        </ol>
                    </div>
                     <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions (FAQ)</h2>
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Is this service free?</h3>
                                <p>Yes, our YouTube Thumbnail Downloader is completely free to use. There are no hidden charges or limits.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Are the downloaded images high quality?</h3>
                                <p>We provide thumbnails in all available resolutions offered by YouTube, including High Definition (HD). You can choose the quality that best suits your needs, up to 1920x1080 (if available for the video).</p>
                            </div>
                             <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Do I need to give credit?</h3>
                                <p>YouTube thumbnails are the property of the video's creator. Please respect copyright laws and use the images responsibly. We recommend getting permission before using them for public or commercial projects.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default App;
