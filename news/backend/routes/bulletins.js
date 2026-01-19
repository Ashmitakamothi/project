import express from 'express';
import Bulletin from '../models/Bulletin.js';

const router = express.Router();

// Get recent bulletins
router.get('/', async (req, res) => {
    try {
        const bulletins = await Bulletin.find({}).sort({ date: -1 }).limit(10);
        res.json(bulletins);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create bulletin
router.post('/', async (req, res) => {
    const bulletin = new Bulletin({
        title: req.body.title,
        image: req.body.image,
        link: req.body.link,
        date: req.body.date || Date.now()
    });

    try {
        const newBulletin = await bulletin.save();
        res.status(201).json(newBulletin);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete bulletin
router.delete('/:id', async (req, res) => {
    try {
        await Bulletin.findByIdAndDelete(req.params.id);
        res.json({ message: 'Bulletin deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
