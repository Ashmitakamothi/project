import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { Save, Upload, Palette } from 'lucide-react';
import './AdminSettings.css';

const AdminSettings = () => {
    const { settings, updateSettings } = useNews();
    const [formData, setFormData] = useState({
        siteName: settings.siteName || 'Gaon Junction',
        tagline: settings.tagline || 'गाँव से शहर तक, हर खबर पर हमारी नज़र',
        logo: settings.logo || '',
        primaryColor: settings.primaryColor || '#FFD700',
        secondaryColor: settings.secondaryColor || '#D80000',
        accentColor: settings.accentColor || '#FFA500',
        email: settings.email || '',
        phone: settings.phone || '',
        address: settings.address || '',
        facebook: settings.facebook || '',
        twitter: settings.twitter || '',
        instagram: settings.instagram || '',
        youtube: settings.youtube || '',
        appDownloadLink: settings.appDownloadLink || '',
        appQrCode: settings.appQrCode || ''
    });
    const [saved, setSaved] = useState(false);
    const [logoPreview, setLogoPreview] = useState(settings.logo || '');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Update logo preview
        if (name === 'logo') {
            setLogoPreview(value);
        }
    };

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                setFormData(prev => ({ ...prev, logo: base64String }));
                setLogoPreview(base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleQrUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, appQrCode: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateSettings(formData);

        // Apply theme colors to CSS variables
        document.documentElement.style.setProperty('--primary-yellow', formData.primaryColor);
        document.documentElement.style.setProperty('--primary-deep-red', formData.secondaryColor);
        document.documentElement.style.setProperty('--accent-color', formData.accentColor);

        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const resetToDefaults = () => {
        const defaults = {
            ...formData,
            primaryColor: '#FFD700',
            secondaryColor: '#D80000',
            accentColor: '#FFA500'
        };
        setFormData(defaults);
    };

    return (
        <div className="admin-settings-page">
            <div className="page-header">
                <h1>Settings</h1>
                <p>Configure your website settings and theme</p>
            </div>

            <form onSubmit={handleSubmit} className="settings-form">
                <div className="settings-grid">
                    {/* Left Column - General Info */}
                    <div className="settings-main">
                        <div className="settings-card">
                            <h2>Site Information</h2>
                            <div className="form-group">
                                <label>Site Name</label>
                                <input
                                    type="text"
                                    name="siteName"
                                    value={formData.siteName}
                                    onChange={handleChange}
                                    placeholder="Gaon Junction"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Site Tagline</label>
                                <textarea
                                    name="tagline"
                                    value={formData.tagline}
                                    onChange={handleChange}
                                    placeholder="गाँव से शहर तक, हर खबर पर हमारी नज़र"
                                    rows="2"
                                />
                            </div>
                        </div>

                        <div className="settings-card">
                            <h2><Upload size={20} /> Logo Settings</h2>
                            <div className="logo-upload-section">
                                <div className="logo-preview-box">
                                    {logoPreview ? (
                                        <div className="preview-container">
                                            <img src={logoPreview} alt="Logo Preview" className="logo-preview-img" />
                                            <button type="button" className="remove-logo" onClick={() => { setFormData({ ...formData, logo: '' }); setLogoPreview(''); }}>Remove</button>
                                        </div>
                                    ) : (
                                        <div className="logo-placeholder">
                                            <Upload size={40} />
                                            <p>No logo uploaded</p>
                                        </div>
                                    )}
                                </div>

                                <div className="logo-upload-controls">
                                    <div className="form-group">
                                        <label>Upload Logo Image</label>
                                        <div className="custom-file-upload">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleLogoUpload}
                                                id="logo-file"
                                            />
                                            <label htmlFor="logo-file" className="file-btn">Choose File</label>
                                            <span className="file-name">{formData.logo ? 'Logo selected' : 'No file chosen'}</span>
                                        </div>
                                        <p className="help-text">Recommended: PNG or SVG, max 500KB</p>
                                    </div>

                                    <div className="form-group">
                                        <label>Or Enter Logo URL</label>
                                        <input
                                            type="text"
                                            name="logo"
                                            value={formData.logo}
                                            onChange={handleChange}
                                            placeholder="https://example.com/logo.png"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="settings-card">
                            <h2>Contact Information</h2>
                            <div className="form-grid-2">
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="contact@gaonjunction.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 1234567890"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter your address"
                                    rows="3"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Theme & Social */}
                    <div className="settings-sidebar">
                        <div className="settings-card">
                            <h2><Palette size={20} /> Appearance</h2>
                            <div className="color-stack">
                                <div className="form-group color-picker-group">
                                    <label>Primary Yellow</label>
                                    <div className="color-input-wrapper">
                                        <input
                                            type="color"
                                            name="primaryColor"
                                            value={formData.primaryColor}
                                            onChange={handleChange}
                                            className="color-picker"
                                        />
                                        <input
                                            type="text"
                                            value={formData.primaryColor}
                                            onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                                            className="color-hex-input"
                                        />
                                    </div>
                                </div>

                                <div className="form-group color-picker-group">
                                    <label>Secondary Red</label>
                                    <div className="color-input-wrapper">
                                        <input
                                            type="color"
                                            name="secondaryColor"
                                            value={formData.secondaryColor}
                                            onChange={handleChange}
                                            className="color-picker"
                                        />
                                        <input
                                            type="text"
                                            value={formData.secondaryColor}
                                            onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                                            className="color-hex-input"
                                        />
                                    </div>
                                </div>

                                <div className="form-group color-picker-group">
                                    <label>Accent Color</label>
                                    <div className="color-input-wrapper">
                                        <input
                                            type="color"
                                            name="accentColor"
                                            value={formData.accentColor}
                                            onChange={handleChange}
                                            className="color-picker"
                                        />
                                        <input
                                            type="text"
                                            value={formData.accentColor}
                                            onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                                            className="color-hex-input"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button type="button" onClick={resetToDefaults} className="btn-reset">
                                Use Default Theme
                            </button>

                            <div className="theme-preview-v2">
                                <div className="preview-ui">
                                    <div className="ui-header" style={{ backgroundColor: formData.primaryColor }}></div>
                                    <div className="ui-nav" style={{ backgroundColor: formData.secondaryColor }}></div>
                                    <div className="ui-content">
                                        <div className="ui-line"></div>
                                        <div className="ui-line accent" style={{ backgroundColor: formData.accentColor }}></div>
                                        <div className="ui-line"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="settings-card">
                            <h2>Social Media</h2>
                            <div className="social-stack">
                                <div className="form-group">
                                    <label>Facebook</label>
                                    <input type="url" name="facebook" value={formData.facebook} onChange={handleChange} placeholder="URL" />
                                </div>
                                <div className="form-group">
                                    <label>YouTube</label>
                                    <input type="url" name="youtube" value={formData.youtube} onChange={handleChange} placeholder="URL" />
                                </div>
                                <div className="form-group">
                                    <label>Twitter</label>
                                    <input type="url" name="twitter" value={formData.twitter} onChange={handleChange} placeholder="URL" />
                                </div>
                            </div>
                        </div>

                        <div className="settings-card">
                            <h2>App Download</h2>
                            <div className="form-group">
                                <label>Download Link</label>
                                <input
                                    type="text"
                                    name="appDownloadLink"
                                    value={formData.appDownloadLink}
                                    onChange={handleChange}
                                    placeholder="https://play.google.com/..."
                                />
                            </div>
                            <div className="form-group">
                                <label>QR Code Image</label>
                                <div className="custom-file-upload">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleQrUpload}
                                        id="qr-file"
                                    />
                                    <label htmlFor="qr-file" className="file-btn">Upload QR</label>
                                    <span className="file-name">{formData.appQrCode ? 'QR selected' : 'No file'}</span>
                                </div>
                                {formData.appQrCode && (
                                    <div className="mt-2 text-center">
                                        <img src={formData.appQrCode} alt="QR Preview" style={{ maxWidth: '100px', borderRadius: 4 }} />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="sticky-actions">
                    <div className="actions-container">
                        <button type="submit" className="btn-save">
                            <Save size={20} />
                            Save All Changes
                        </button>
                        {saved && <span className="save-message">✓ Changes saved!</span>}
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AdminSettings;
