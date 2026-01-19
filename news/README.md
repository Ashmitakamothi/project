# Gaon Junction - News Portal with MongoDB Backend

Complete news portal with Admin Panel and MongoDB database integration.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)

### 1. Backend Setup

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Edit `backend/.env` file and replace `YOUR_PASSWORD` with your actual MongoDB password:

```env
MONGODB_URI=mongodb+srv://aashishofficial123_db_user:YOUR_ACTUAL_PASSWORD@cluster0.q0seg1w.mongodb.net/news
PORT=5000
NODE_ENV=development
```

### 3. Start Backend Server

```bash
cd backend
npm start
```

Backend will run on: `http://localhost:5000`

### 4. Start Frontend

Open a new terminal:

```bash
npm run dev
```

Frontend will run on: `http://localhost:5175`

## 📡 API Endpoints

### News
- `GET /api/news` - Get all news
- `GET /api/news/:id` - Get single news
- `POST /api/news` - Create news
- `PUT /api/news/:id` - Update news
- `PATCH /api/news/:id/toggle-publish` - Toggle publish status
- `DELETE /api/news/:id` - Delete news

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Settings
- `GET /api/settings` - Get settings
- `PUT /api/settings` - Update settings

## 🔐 Admin Access

- URL: `http://localhost:5175/admin/login`
- Username: `admin`
- Password: `admin123`

## 🎯 Features

✅ Full CRUD operations for News  
✅ Category management  
✅ Site settings configuration  
✅ Publish/Draft functionality  
✅ MongoDB Atlas integration  
✅ LocalStorage fallback  
✅ Responsive design  
✅ Real-time updates  

## 📁 Project Structure

```
news/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── .env             # Environment variables
├── src/
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── context/         # Context API
│   ├── services/        # API services
│   └── data/            # Initial data
└── README.md
```

## 🔧 Troubleshooting

### Backend not connecting?
1. Check if MongoDB password is correct in `.env`
2. Ensure MongoDB Atlas allows connections from your IP
3. Check if port 5000 is available

### Frontend not loading data?
1. Ensure backend is running on port 5000
2. Check browser console for errors
3. System will fallback to localStorage if backend fails

## 📝 Notes

- Data is automatically backed up to localStorage
- If backend is unavailable, system uses localStorage
- All changes sync to MongoDB when backend is connected
