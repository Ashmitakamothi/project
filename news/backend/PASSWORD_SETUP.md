# MongoDB Password Update Guide

## Quick Fix:

1. Open file: backend/.env

2. Find this line:
   MONGODB_URI=mongodb+srv://aashishofficial123_db_user:YOUR_PASSWORD@cluster0.q0seg1w.mongodb.net/news

3. Replace YOUR_PASSWORD with your actual password:
   MONGODB_URI=mongodb+srv://aashishofficial123_db_user:myActualPassword123@cluster0.q0seg1w.mongodb.net/news

4. Save the file

5. Restart backend:
   cd backend
   npm start

## If you forgot your password:

1. Go to: https://cloud.mongodb.com/
2. Login with your account
3. Click "Database Access" (left sidebar)
4. Find user: aashishofficial123_db_user
5. Click "Edit" button
6. Click "Edit Password"
7. Set new password
8. Copy the new password
9. Update backend/.env file
10. Restart backend

## Test if backend is working:

Open browser and go to:
http://localhost:5000/api/health

Should show: {"status":"OK"}
