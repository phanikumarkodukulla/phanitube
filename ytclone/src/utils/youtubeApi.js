import axios from 'axios';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

export const fetchPopularVideos = async (maxResults = 50) => {
    try {
        const response = await axios.get(`${BASE_URL}/videos`, {
            params: {
                part: 'snippet,contentDetails,statistics',
                chart: 'mostPopular',
                regionCode: 'IN',
                maxResults,
                key: API_KEY,
            },
        });
        return response.data.items;
    } catch (error) {
        console.error('Error fetching popular videos:', error);
        throw error;
    }
};

export const searchVideos = async (query, maxResults = 20) => {
    try {
        const response = await axios.get(`${BASE_URL}/search`, {
            params: {
                part: 'snippet',
                q: query,
                type: 'video',
                maxResults,
                key: API_KEY,
            },
        });
        return response.data.items;
    } catch (error) {
        console.error('Error searching videos:', error);
        throw error;
    }
};

export const fetchVideoById = async (videoId) => {
    try {
        const response = await axios.get(`${BASE_URL}/videos`, {
            params: {
                part: 'snippet,contentDetails,statistics',
                id: videoId,
                key: API_KEY,
            },
        });
        return response.data.items[0];
    } catch (error) {
        console.error('Error fetching video by ID:', error);
        throw error;
    }
};

export const fetchVideosByCategory = async (categoryId, maxResults = 20) => {
    try {
        const response = await axios.get(`${BASE_URL}/videos`, {
            params: {
                part: 'snippet,contentDetails,statistics',
                chart: 'mostPopular',
                videoCategoryId: categoryId,
                regionCode: 'IN',
                maxResults,
                key: API_KEY,
            },
        });
        return response.data.items;
    } catch (error) {
        console.error('Error fetching videos by category:', error);
        throw error;
    }
};
export const searchResultsByQuery = async (query, maxResults = 20) => {
    try {
        const response = await axios.get(`${BASE_URL}/search`, {
            parms: {
                part: 'snippet',
                q: query,
                type: 'video',
                maxResults,
                key: API_KEY,
            }
        });
        return response.data.items;
    } catch (error) {
        console.error('Error searching videos:', error);
        throw error;
    }
};