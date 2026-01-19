import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NewsProvider, useNews } from './context/NewsContext';

// Components
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import NewsDetail from './pages/NewsDetail';
import Login from './pages/Login';
import VideosPage from './pages/VideosPage';
import ShortsPage from './pages/ShortsPage';
import BulletinsPage from './pages/BulletinsPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageNews from './pages/admin/ManageNews';
import NewsForm from './pages/admin/NewsForm';
import ManageCategories from './pages/admin/ManageCategories';
import AdminSettings from './pages/admin/AdminSettings';
import VideoManager from './pages/admin/VideoManager';
import MediaManager from './pages/admin/MediaManager';
import AdManager from './pages/admin/AdManager';
import BulletinManager from './pages/admin/BulletinManager';

import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useNews();
  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Admin Login */}
      <Route path="/admin/login" element={<Login />} />

      {/* Admin Panel Routes (Protected) */}
      <Route path="/admin" element={
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="news" element={<ManageNews />} />
        <Route path="news/new" element={<NewsForm />} />
        <Route path="news/edit/:id" element={<NewsForm />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="settings" element={<AdminSettings />} />
        {/* Placeholder for future sections */}
        <Route path="media" element={<MediaManager />} />
        <Route path="videos" element={<VideoManager />} />
        <Route path="ads" element={<AdManager />} />
        <Route path="bulletins" element={<BulletinManager />} />
      </Route>

      {/* Public Site Routes */}
      <Route path="*" element={
        <>
          <Header />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/category/:category" element={<Home />} />
            <Route path="/tag/:tag" element={<Home />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/shorts" element={<ShortsPage />} />
            <Route path="/bulletins" element={<BulletinsPage />} />
            {/* Catch all for public - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </>
      } />
    </Routes>
  );
}

function App() {
  return (
    <NewsProvider>
      <Router>
        <div className="app-container">
          <AppRoutes />
        </div>
      </Router>
    </NewsProvider>
  );
}

export default App;
