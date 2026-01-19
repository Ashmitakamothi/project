import React, { useState, useEffect } from 'react';
import { Menu, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import AdBanner from './AdBanner';
import './Navbar.css';

const Navbar = () => {
    const { categories } = useNews();
    const [isSticky, setIsSticky] = useState(false);
    const [activeTab, setActiveTab] = useState('होम');

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Hide hero ad if image fails to load or is 1x1 pixel
        const heroImg = document.querySelector('.hero-ad-container img');
        if (heroImg) {
            heroImg.addEventListener('load', () => {
                if (heroImg.naturalWidth <= 1 || heroImg.naturalHeight <= 1) {
                    const heroSection = document.querySelector('.hero-ad-section');
                    if (heroSection) heroSection.style.display = 'none';
                }
            });
            heroImg.addEventListener('error', () => {
                const heroSection = document.querySelector('.hero-ad-section');
                if (heroSection) heroSection.style.display = 'none';
            });
        }
    }, []);

    return (
        <>
            <nav className={`main-navbar ${isSticky ? 'sticky' : ''}`}>
                <div className="navbar-container">
                    <div className="nav-left">
                        <div className="hamburger-icon">
                            <Menu size={22} />
                        </div>

                        <ul className="nav-links">
                            <li className={activeTab === 'होम' ? 'active-home' : ''} onClick={() => setActiveTab('होम')}>
                                <Link to="/">होम</Link>
                            </li>
                            {categories.slice(0, 6).map((cat) => (
                                <li key={cat.id} className={activeTab === cat.name ? 'active' : ''} onClick={() => setActiveTab(cat.name)}>
                                    <Link to={`/category/${cat.name}`}>{cat.name}</Link>
                                </li>
                            ))}

                        </ul>
                    </div>

                    <div className="nav-right">
                        <div className="search-icon">
                            <Search size={20} />
                        </div>
                    </div>
                </div>
            </nav>

            {/* Dynamic Below Nav Link */}
            <AdBanner position="nav-bottom" className="hero-ad-section hero-ad-container" />
        </>
    );
};

export default Navbar;
