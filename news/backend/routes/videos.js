import express from 'express';
import Video from '../models/Video.js';

const router = express.Router();

// Get all videos
router.get('/', async (req, res) => {
    try {
        const videos = await Video.find({}).sort({ createdAt: -1 });
        res.json(videos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a video
router.post('/', async (req, res) => {
    const video = new Video({
        title: req.body.title,
        url: req.body.url,
        thumbnail: req.body.thumbnail,
        type: req.body.type
    });

    try {
        const newVideo = await video.save();
        res.status(201).json(newVideo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a video
router.delete('/:id', async (req, res) => {
    try {
        await Video.findByIdAndDelete(req.params.id);
        res.json({ message: 'Video deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
