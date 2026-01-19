import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    url: {
        type: String, // YouTube URL or ID
        required: true
    },
    thumbnail: {
        type: String,
        default: ''
    },
    type: {
        type: String,
        enum: ['long', 'short'], // 'long' for main video section, 'short' for shorts
        default: 'long'
    },
    published: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Video = mongoose.model('Video', videoSchema);

export default Video;
