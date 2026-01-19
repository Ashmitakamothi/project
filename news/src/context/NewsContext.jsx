import React, { createContext, useContext, useState, useEffect } from 'react';
import { newsAPI, categoriesAPI, settingsAPI, videosAPI, adsAPI, bulletinsAPI } from '../services/api';
import { newsItems as initialNews } from '../data/newsData';

const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
    const [news, setNews] = useState([]);
    const [videos, setVideos] = useState([]);
    const [ads, setAds] = useState([]);
    const [bulletins, setBulletins] = useState([]);
    const [categories, setCategories] = useState([]);
    const [settings, setSettings] = useState({
        siteName: 'Gaon Junction',
        logo: '/gaon_junction_v2.png'
    });
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('gaon_junction_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [loading, setLoading] = useState(true);


    // Fetch data from backend
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Use Promise.allSettled to allow partial loading (if one fails, others still load)
                const results = await Promise.allSettled([
                    newsAPI.getAll(),
                    categoriesAPI.getAll(),
                    settingsAPI.get(),
                    videosAPI.getAll(),
                    adsAPI.getAll(),
                    bulletinsAPI.getAll()
                ]);

                const [newsRes, catsRes, settingsRes, videosRes, adsRes, bulletinsRes] = results;

                // News
                if (newsRes.status === 'fulfilled') {
                    setNews(newsRes.value.data.map(item => ({ ...item, id: item._id })));
                }

                // Categories
                if (catsRes.status === 'fulfilled') {
                    setCategories(catsRes.value.data.map(cat => ({ id: cat._id, name: cat.name })));
                }

                // Settings
                if (settingsRes.status === 'fulfilled') {
                    setSettings(settingsRes.value.data);
                    // Apply theme colors
                    const s = settingsRes.value.data;
                    if (s.primaryColor) document.documentElement.style.setProperty('--primary-yellow', s.primaryColor);
                    if (s.secondaryColor) document.documentElement.style.setProperty('--primary-deep-red', s.secondaryColor);
                    if (s.accentColor) document.documentElement.style.setProperty('--accent-color', s.accentColor);
                }

                // Other data
                if (videosRes.status === 'fulfilled') setVideos(videosRes.value.data.map(v => ({ ...v, id: v._id })));
                if (adsRes.status === 'fulfilled') setAds(adsRes.value.data.map(a => ({ ...a, id: a._id })));
                if (bulletinsRes.status === 'fulfilled') setBulletins(bulletinsRes.value.data.map(b => ({ ...b, id: b._id })));

                setLoading(false);
            } catch (error) {
                console.error('Critical initialization error:', error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Save user session to localStorage (for auth persistence)
    useEffect(() => {
        if (user) {
            localStorage.setItem('gaon_junction_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('gaon_junction_user');
        }
    }, [user]);

    const login = (username, password) => {
        if (username === 'admin' && password === 'admin123') {
            setUser({ name: 'Super Admin', role: 'admin' });
            return true;
        }
        return false;
    };

    const logout = () => setUser(null);

    const addNews = async (item) => {
        try {
            const response = await newsAPI.create(item);
            const newNews = { ...response.data, id: response.data._id };
            setNews([newNews, ...news]);
        } catch (error) {
            console.error('Error adding news:', error);
            alert('Failed to add news. Please check your connection.');
        }
    };

    const updateNews = async (id, updatedItem) => {
        try {
            await newsAPI.update(id, updatedItem);
            setNews(news.map(item => item.id === id ? { ...item, ...updatedItem } : item));
        } catch (error) {
            console.error('Error updating news:', error);
            alert('Failed to update news. Please check your connection.');
        }
    };

    const deleteNews = async (id) => {
        try {
            await newsAPI.delete(id);
            setNews(news.filter(item => item.id !== id));
        } catch (error) {
            console.error('Error deleting news:', error);
            alert('Failed to delete news. Please check your connection.');
        }
    };

    const togglePublish = async (id) => {
        try {
            await newsAPI.togglePublish(id);
            setNews(news.map(item => item.id === id ? { ...item, published: !item.published } : item));
        } catch (error) {
            console.error('Error toggling publish:', error);
            alert('Failed to toggle publish status. Please check your connection.');
        }
    };

    const addCategory = async (name) => {
        if (categories.find(cat => cat.name === name)) return;
        try {
            const response = await categoriesAPI.create({ name });
            setCategories([...categories, { id: response.data._id, name: response.data.name }]);
        } catch (error) {
            console.error('Error adding category:', error);
            alert('Failed to add category. Please check your connection.');
        }
    };

    const updateCategory = async (id, newName) => {
        try {
            await categoriesAPI.update(id, { name: newName });
            setCategories(categories.map(cat => cat.id === id ? { ...cat, name: newName } : cat));
        } catch (error) {
            console.error('Error updating category:', error);
            alert('Failed to update category. Please check your connection.');
        }
    };

    const deleteCategory = async (id) => {
        try {
            await categoriesAPI.delete(id);
            setCategories(categories.filter(cat => cat.id !== id));
        } catch (error) {
            console.error('Error deleting category:', error);
            alert('Failed to delete category. Please check your connection.');
        }
    };

    const updateSettings = async (newSettings) => {
        try {
            await settingsAPI.update(newSettings);
            setSettings(newSettings);
        } catch (error) {
            console.error('Error updating settings:', error);
            alert('Failed to update settings. Please check your connection.');
        }
    };

    const addVideo = async (video) => {
        try {
            const response = await videosAPI.create(video);
            setVideos([response.data, ...videos]);
        } catch (error) {
            console.error('Error adding video:', error);
            alert('Failed to add video. Please check your connection.');
        }
    };

    const deleteVideo = async (id) => {
        try {
            await videosAPI.delete(id);
            setVideos(videos.filter(v => v.id !== id));
        } catch (error) {
            console.error('Error deleting video:', error);
            alert('Failed to delete video. Please check your connection.');
        }
    };

    const addAd = async (ad) => {
        try {
            const response = await adsAPI.create(ad);
            setAds([response.data, ...ads]);
        } catch (error) {
            console.error('Error adding ad:', error);
            alert('Failed to add ad. Please check your connection.');
        }
    };

    const updateAd = async (id, updatedData) => {
        try {
            const response = await adsAPI.update(id, updatedData);
            setAds(ads.map(ad => ad.id === id ? { ...response.data, id: response.data._id } : ad));
        } catch (error) {
            console.error('Error updating ad:', error);
            alert('Failed to update ad. Please check your connection.');
        }
    };

    const deleteAd = async (id) => {
        try {
            await adsAPI.delete(id);
            setAds(ads.filter(a => a.id !== id));
        } catch (error) {
            console.error('Error deleting ad:', error);
            alert('Failed to delete ad. Please check your connection.');
        }
    };

    const addBulletin = async (bulletin) => {
        try {
            const response = await bulletinsAPI.create(bulletin);
            setBulletins([response.data, ...bulletins]);
        } catch (error) {
            console.error('Error adding bulletin:', error);
            alert('Failed to add bulletin. Please check your connection.');
        }
    };

    const deleteBulletin = async (id) => {
        try {
            await bulletinsAPI.delete(id);
            setBulletins(bulletins.filter(b => b.id !== id));
        } catch (error) {
            console.error('Error deleting bulletin:', error);
            alert('Failed to delete bulletin. Please check your connection.');
        }
    };

    return (
        <NewsContext.Provider value={{
            news, addNews, updateNews, deleteNews, togglePublish,
            user, login, logout,
            categories, addCategory, updateCategory, deleteCategory,
            settings, updateSettings,
            videos, addVideo, deleteVideo,
            ads, addAd, updateAd, deleteAd,
            bulletins, addBulletin, deleteBulletin,
            loading
        }}>
            {children}
        </NewsContext.Provider>
    );
};

export const useNews = () => useContext(NewsContext);
