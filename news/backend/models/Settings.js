import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
    siteName: {
        type: String,
        default: 'Gaon Junction'
    },
    tagline: {
        type: String,
        default: 'गाँव से शहर तक, हर खबर पर हमारी नज़र'
    },
    logo: {
        type: String,
        default: '/logo.png'
    },
    // Theme Colors
    primaryColor: {
        type: String,
        default: '#FFD700' // Yellow
    },
    secondaryColor: {
        type: String,
        default: '#D80000' // Deep Red
    },
    accentColor: {
        type: String,
        default: '#FFA500' // Orange
    },
    // Contact Info
    email: String,
    phone: String,
    address: String,
    // Social Media
    facebook: String,
    twitter: String,
    instagram: String,
    youtube: String,
    // App Download
    appDownloadLink: {
        type: String,
        default: '#'
    },
    appQrCode: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

const Settings = mongoose.model('Settings', settingsSchema);

export default Settings;
