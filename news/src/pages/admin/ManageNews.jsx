import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNews } from '../../context/NewsContext';
import { Search, Filter, Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import './ManageNews.css';

const ManageNews = () => {
    const { news, deleteNews, togglePublish } = useNews();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');

    const categories = [...new Set(news.map(item => item.category))];

    const filteredNews = news.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' ||
            (filterStatus === 'published' && item.published) ||
            (filterStatus === 'draft' && !item.published);
        const matchesCategory = filterCategory === 'all' || item.category === filterCategory;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this news?')) {
            deleteNews(id);
        }
    };

    return (
        <div className="manage-news-page">
            <div className="page-header">
                <div>
                    <h1>Manage News</h1>
                    <p>Total {filteredNews.length} articles</p>
                </div>
                <Link to="/admin/news/new" className="btn-primary">
                    <Plus size={20} />
                    Add New News
                </Link>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search news..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                        <option value="all">All Status</option>
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                    </select>

                    <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                        <option value="all">All Categories</option>
                        {categories.map((cat, index) => (
                            <option key={index} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* News Table */}
            <div className="news-table-container">
                <table className="news-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Author</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredNews.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="no-data">No news found</td>
                            </tr>
                        ) : (
                            filteredNews.map(item => (
                                <tr key={item.id}>
                                    <td>
                                        <img src={item.image} alt={item.title} className="news-thumb" />
                                    </td>
                                    <td className="title-cell">{item.title}</td>
                                    <td><span className="category-tag">{item.category}</span></td>
                                    <td>{item.author}</td>
                                    <td>
                                        <span className={`status-tag ${item.published ? 'published' : 'draft'}`}>
                                            {item.published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td>{item.time}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <Link to={`/admin/news/edit/${item.id}`} className="icon-btn edit" title="Edit">
                                                <Edit2 size={16} />
                                            </Link>
                                            <button
                                                onClick={() => togglePublish(item.id)}
                                                className="icon-btn toggle"
                                                title={item.published ? 'Unpublish' : 'Publish'}
                                            >
                                                {item.published ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="icon-btn delete"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageNews;
