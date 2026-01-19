import mongoose from 'mongoose';

const adSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: String, // URL from Media Library or External
        required: true
    },
    link: {
        type: String, // Where the ad redirects to
        default: '#'
    },
    position: {
        type: String,
        enum: ['header-top', 'sidebar-top', 'sidebar-bottom', 'feed-middle', 'feed-bottom'],
        required: true
    },
    active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Ad = mongoose.model('Ad', adSchema);

export default Ad;
