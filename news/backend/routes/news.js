import express from 'express';
import News from '../models/News.js';

const router = express.Router();

// Get all news (with optional filters)
router.get('/', async (req, res) => {
    try {
        const { published, category } = req.query;
        let filter = {};

        if (published !== undefined) {
            filter.published = published === 'true';
        }
        if (category) {
            filter.category = category;
        }

        const news = await News.find(filter).sort({ createdAt: -1 });
        res.json(news);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single news by ID
router.get('/:id', async (req, res) => {
    try {
        const news = await News.findById(req.params.id);
        if (!news) {
            return res.status(404).json({ message: 'News not found' });
        }
        res.json(news);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create new news
router.post('/', async (req, res) => {
    try {
        const news = new News(req.body);
        const savedNews = await news.save();
        res.status(201).json(savedNews);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update news
router.put('/:id', async (req, res) => {
    try {
        const updatedNews = await News.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedNews) {
            return res.status(404).json({ message: 'News not found' });
        }
        res.json(updatedNews);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Toggle publish status
router.patch('/:id/toggle-publish', async (req, res) => {
    try {
        const news = await News.findById(req.params.id);
        if (!news) {
            return res.status(404).json({ message: 'News not found' });
        }
        news.published = !news.published;
        const updatedNews = await news.save();
        res.json(updatedNews);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete news
router.delete('/:id', async (req, res) => {
    try {
        const deletedNews = await News.findByIdAndDelete(req.params.id);
        if (!deletedNews) {
            return res.status(404).json({ message: 'News not found' });
        }
        res.json({ message: 'News deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
