import React from 'react';
import SidebarLeft from '../components/SidebarLeft';
import MainFeed from '../components/MainFeed';
import SidebarRight from '../components/SidebarRight';

const Home = () => {
    return (
        <div className="main-layout">
            <div className="content-grid">
                <SidebarLeft />
                <MainFeed />
                <SidebarRight />
            </div>
        </div>
    );
};

export default Home;
