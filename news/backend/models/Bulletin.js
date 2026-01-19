import mongoose from 'mongoose';

const bulletinSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    link: {
        type: String, // Optional: Link to full story or video
        default: '#'
    },
    date: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const Bulletin = mongoose.model('Bulletin', bulletinSchema);

export default Bulletin;
