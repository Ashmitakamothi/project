# 🚀 SETUP INSTRUCTIONS - Gaon Junction

## ⚡ Quick Setup (5 Minutes)

### Step 1: Update MongoDB Password

1. Open file: `backend/.env`
2. Replace `YOUR_PASSWORD` with your actual MongoDB password
3. Save the file

Example:
```env
MONGODB_URI=mongodb+srv://aashishofficial123_db_user:myActualPassword123@cluster0.q0seg1w.mongodb.net/news
```

### Step 2: Start Backend Server

Open Terminal 1:
```bash
cd backend
npm start
```

You should see:
```
✅ Connected to MongoDB Atlas
📊 Database: news
🚀 Server is running on http://localhost:5000
```

### Step 3: Start Frontend

Open Terminal 2:
```bash
npm run dev
```

You should see:
```
VITE ready in XXX ms
➜  Local:   http://localhost:5175/
```

### Step 4: Access the Application

- **Frontend**: http://localhost:5175/
- **Admin Panel**: http://localhost:5175/admin/login
  - Username: `admin`
  - Password: `admin123`
- **API**: http://localhost:5000/api

## 🔍 Verify Everything is Working

1. Go to http://localhost:5000/api/health
   - Should show: `{"status":"OK"}`

2. Go to http://localhost:5175/
   - Should show the news portal

3. Login to admin panel
   - Add a test news article
   - Publish it
   - Check if it appears on frontend

## ❌ Troubleshooting

### Backend not starting?
```bash
# Check if MongoDB password is correct
# Edit backend/.env and update password
```

### Frontend showing old data?
```bash
# Clear browser localStorage
# Press F12 → Application → Local Storage → Clear All
# Refresh page
```

### Port already in use?
```bash
# Change port in backend/.env
PORT=5001

# Or kill the process using port 5000
```

## 📞 Need Help?

Check the main README.md for detailed documentation.
