// src/components/Layout.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="layout">
      {/* 主内容 */}
      <main className="layout-content">{children}</main>
      
      {/* 底部导航栏 */}
      <nav className="bottom-nav">
        <Link 
          to="/home" 
          className={`nav-item ${location.pathname === '/home' ? 'active' : ''}`}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-text">首页</span>
        </Link>
        
        <Link 
          to="/library" 
          className={`nav-item ${location.pathname === '/library' ? 'active' : ''}`}
        >
          <span className="nav-icon">📚</span>
          <span className="nav-text">食库</span>
        </Link>
        
        <Link 
          to="/diary" 
          className={`nav-item ${location.pathname === '/diary' ? 'active' : ''}`}
        >
          <span className="nav-icon">📝</span>
          <span className="nav-text">手账</span>
        </Link>
        
        <Link 
          to="/profile" 
          className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-text">我的</span>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;