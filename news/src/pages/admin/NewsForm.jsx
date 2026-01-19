import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNews } from '../../context/NewsContext';
import { Save, X, Upload, Eye } from 'lucide-react';
import './NewsForm.css';

const NewsForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { news, addNews, updateNews, categories } = useNews();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        category: categories.length > 0 ? categories[0].name : '',
        tags: '',
        content: '',
        image: '',
        author: 'Admin',
        published: false
    });

    useEffect(() => {
        if (isEdit) {
            const newsItem = news.find(item => item.id === id);
            if (newsItem) {
                setFormData({
                    title: newsItem.title,
                    category: newsItem.category,
                    content: newsItem.content,
                    image: newsItem.image,
                    tags: newsItem.tags ? newsItem.tags.join(', ') : '',
                    author: newsItem.author,
                    published: newsItem.published
                });
            }
        } else if (categories.length > 0 && !formData.category) {
            setFormData(prev => ({ ...prev, category: categories[0].name }));
        }
    }, [id, news, isEdit, categories, formData.category]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newsData = {
            ...formData,
            time: new Date().toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            }),
            tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
        };

        if (isEdit) {
            updateNews(id, newsData);
        } else {
            addNews(newsData);
        }

        navigate('/admin/news');
    };

    return (
        <div className="news-form-page">
            <div className="form-header">
                <h1>{isEdit ? 'Edit News' : 'Add New News'}</h1>
                <button onClick={() => navigate('/admin/news')} className="btn-cancel">
                    <X size={20} />
                    Cancel
                </button>
            </div>

            <form onSubmit={handleSubmit} className="news-form">
                <div className="form-grid">
                    {/* Left Column */}
                    <div className="form-main">
                        <div className="form-card">
                            <div className="form-group">
                                <label>Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter news title..."
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Content *</label>
                                <textarea
                                    name="content"
                                    value={formData.content}
                                    onChange={handleChange}
                                    placeholder="Write your news content here..."
                                    rows="15"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Featured Image URL *</label>
                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://example.com/image.jpg"
                                    required
                                />
                                {formData.image && (
                                    <div className="image-preview">
                                        <img src={formData.image} alt="Preview" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="form-sidebar">
                        <div className="form-card">
                            <h3>Publish</h3>
                            <div className="form-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        name="published"
                                        checked={formData.published}
                                        onChange={handleChange}
                                    />
                                    <span>Publish immediately</span>
                                </label>
                            </div>
                            <button type="submit" className="btn-submit">
                                <Save size={20} />
                                {isEdit ? 'Update News' : 'Save News'}
                            </button>
                        </div>

                        <div className="form-card">
                            <h3>Category & Tags</h3>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Tags (Comma separated)</label>
                                <input
                                    type="text"
                                    name="tags"
                                    value={formData.tags}
                                    onChange={handleChange}
                                    placeholder="e.g. politics, farming, viral"
                                />
                            </div>
                        </div>

                        <div className="form-card">
                            <h3>Author</h3>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="author"
                                    value={formData.author}
                                    onChange={handleChange}
                                    placeholder="Author name"
                                    required
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default NewsForm;
