import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import './ManageCategories.css';

const ManageCategories = () => {
    const { categories, addCategory, updateCategory, deleteCategory } = useNews();
    const [newCategory, setNewCategory] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (newCategory.trim()) {
            addCategory(newCategory.trim());
            setNewCategory('');
        }
    };

    const handleEdit = (category) => {
        setEditingId(category.id);
        setEditValue(category.name);
    };

    const handleSave = (id) => {
        if (editValue.trim()) {
            updateCategory(id, editValue.trim());
            setEditingId(null);
            setEditValue('');
        }
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            deleteCategory(id);
        }
    };

    return (
        <div className="manage-categories-page">
            <div className="page-header">
                <div>
                    <h1>Manage Categories</h1>
                    <p>Total {categories.length} categories</p>
                </div>
            </div>

            {/* Add New Category */}
            <div className="add-category-card">
                <h2>Add New Category</h2>
                <form onSubmit={handleAdd} className="add-category-form">
                    <input
                        type="text"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="Enter category name..."
                        required
                    />
                    <button type="submit" className="btn-add">
                        <Plus size={20} />
                        Add Category
                    </button>
                </form>
            </div>

            {/* Categories List */}
            <div className="categories-grid">
                {categories.map((category) => (
                    <div key={category.id} className="category-card">
                        {editingId === category.id ? (
                            <div className="edit-mode">
                                <input
                                    type="text"
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                    autoFocus
                                />
                                <div className="edit-actions">
                                    <button onClick={() => handleSave(category.id)} className="icon-btn save">
                                        <Save size={16} />
                                    </button>
                                    <button onClick={() => setEditingId(null)} className="icon-btn cancel">
                                        <X size={16} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h3>{category.name}</h3>
                                <div className="category-actions">
                                    <button onClick={() => handleEdit(category)} className="icon-btn edit">
                                        <Edit2 size={16} />
                                    </button>
                                    <button onClick={() => handleDelete(category.id)} className="icon-btn delete">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageCategories;
