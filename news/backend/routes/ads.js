import express from 'express';
import Ad from '../models/Ad.js';

const router = express.Router();

// Get all ads (optionally filter by active/position)
router.get('/', async (req, res) => {
    try {
        const { position, active } = req.query;
        let query = {};
        if (position) query.position = position;
        if (active) query.active = active === 'true';

        const ads = await Ad.find(query).sort({ createdAt: -1 });
        res.json(ads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new ad
router.post('/', async (req, res) => {
    const ad = new Ad({
        title: req.body.title,
        image: req.body.image,
        link: req.body.link,
        position: req.body.position,
        active: req.body.active !== undefined ? req.body.active : true
    });

    try {
        const newAd = await ad.save();
        res.status(201).json(newAd);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update an ad (e.g., toggle active, change image)
router.put('/:id', async (req, res) => {
    try {
        const ad = await Ad.findById(req.params.id);
        if (!ad) {
            return res.status(404).json({ message: 'Ad not found' });
        }

        if (req.body.title) ad.title = req.body.title;
        if (req.body.image) ad.image = req.body.image;
        if (req.body.link) ad.link = req.body.link;
        if (req.body.position) ad.position = req.body.position;
        if (req.body.active !== undefined) ad.active = req.body.active;

        const updatedAd = await ad.save();
        res.json(updatedAd);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete an ad
router.delete('/:id', async (req, res) => {
    try {
        const ad = await Ad.findById(req.params.id);
        if (!ad) {
            return res.status(404).json({ message: 'Ad not found' });
        }
        await Ad.findByIdAndDelete(req.params.id);
        res.json({ message: 'Ad deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
