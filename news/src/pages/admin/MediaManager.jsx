import React, { useState, useEffect, useRef } from 'react';
import { Upload, Image as ImageIcon, Trash2, Copy, File, CheckCircle } from 'lucide-react';
import { mediaAPI } from '../../services/api';
import './MediaManager.css';

const MediaManager = () => {
    const [media, setMedia] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [toast, setToast] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchMedia();
    }, []);

    const fetchMedia = async () => {
        try {
            const response = await mediaAPI.getAll();
            setMedia(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching media:', error);
            setLoading(false);
        }
    };

    const handleFileSelect = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            await uploadFiles(files);
        }
    };

    const uploadFiles = async (files) => {
        setUploading(true);
        try {
            for (const file of files) {
                const formData = new FormData();
                formData.append('file', file);
                await mediaAPI.upload(formData);
            }
            await fetchMedia();
            showToast('Files uploaded successfully!');
        } catch (error) {
            console.error('Error uploading files:', error);
            showToast('Error uploading files');
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this file?')) {
            try {
                await mediaAPI.delete(id);
                setMedia(media.filter(item => item._id !== id));
                showToast('File deleted');
            } catch (error) {
                console.error('Error deleting file:', error);
            }
        }
    };

    const copyToClipboard = (url) => {
        navigator.clipboard.writeText(url);
        showToast('URL copied to clipboard!');
    };

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setDragging(false);
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        setDragging(false);
        const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
        if (files.length > 0) {
            await uploadFiles(files);
        } else {
            showToast('Please drop image files only');
        }
    };

    const formatSize = (bytes) => {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    };

    return (
        <div className="media-manager-container">
            <div className="media-manager-header">
                <div>
                    <h2>Media Library</h2>
                    <p>Upload and manage images for your news articles.</p>
                </div>
            </div>

            <div
                className={`upload-area ${dragging ? 'drag-active' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    multiple
                    accept="image/*"
                    style={{ display: 'none' }}
                />
                <div className="upload-placeholder">
                    {uploading ? (
                        <>
                            <div className="spinner"></div> {/* Use simple spinner or text */}
                            <p className="upload-text-main">Uploading...</p>
                        </>
                    ) : (
                        <>
                            <Upload size={48} color="#ccc" />
                            <div>
                                <p className="upload-text-main">Drop images here or click to upload</p>
                                <p className="upload-text-sub">Supports: JPG, PNG, WEBP (Max 5MB)</p>
                            </div>
                            <button className="btn-select-files">Select Files</button>
                        </>
                    )}
                </div>
            </div>

            <div className="media-stats">
                <span>Total Files: {media.length}</span>
                {/* <span>Total Usage: {formatSize(media.reduce((acc, curr) => acc + curr.size, 0))}</span> */}
            </div>

            <div className="media-grid">
                {media.map(item => (
                    <div key={item._id} className="media-card">
                        <div className="media-thumb-wrapper">
                            <img src={item.url} alt={item.originalName} className="media-thumb" />
                            <div className="media-overlay">
                                <button className="btn-icon-action copy" onClick={() => copyToClipboard(item.url)} title="Copy URL">
                                    <Copy size={18} />
                                </button>
                                <button className="btn-icon-action delete" onClick={() => handleDelete(item._id)} title="Delete">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="media-info">
                            <div className="media-name" title={item.originalName}>{item.originalName}</div>
                            <div className="media-meta">
                                <span>{formatSize(item.size)}</span>
                                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                ))}
                {media.length === 0 && !loading && (
                    <div className="empty-state" style={{ gridColumn: '1/-1' }}>
                        <ImageIcon size={48} style={{ opacity: 0.2, marginBottom: 15 }} />
                        <p>No media files yet. Upload some!</p>
                    </div>
                )}
            </div>

            {toast && (
                <div className="copy-toast">
                    <CheckCircle size={16} style={{ display: 'inline', marginRight: 8 }} />
                    {toast}
                </div>
            )}
        </div>
    );
};

export default MediaManager;
