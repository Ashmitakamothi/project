import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.js';

dotenv.config({ path: './backend/.env' });

const categories = [
    { name: 'खेती-किसानी', order: 1 },
    { name: 'खबर जंक्शन', order: 2 },
    { name: 'श्रेष्ठ प्रधान', order: 3 },
    { name: 'पशुधन', order: 4 },
    { name: 'मिसाल-बेमिसाल', order: 5 }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('📦 Connected to MongoDB');

        console.log('🧹 Clearing existing categories...');
        await Category.deleteMany({});

        console.log('🌱 Seeding default Categories...');
        await Category.insertMany(categories);
        console.log('✅ Categories seeded successfully');

        process.exit();
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
