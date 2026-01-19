import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true
    },
    tags: {
        type: [String],
        default: []
    },
    content: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    author: {
        type: String,
        default: 'Admin'
    },
    published: {
        type: Boolean,
        default: false
    },
    time: {
        type: String,
        default: () => new Date().toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
    }
}, {
    timestamps: true
});

const News = mongoose.model('News', newsSchema);

export default News;
