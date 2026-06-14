import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Layout = ({ children, title, showBack = false }) => {
  const navigate = useNavigate();

  return (
    <div className="phone-container">
      <header>
        {showBack && (
          <button onClick={() => navigate(-1)} style={{ marginRight: '12px', background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', color: 'inherit' }}>
            ←
          </button>
        )}
        <span style={{ fontSize: '16px', fontWeight: '700' }}>{title}</span>
      </header>

      <main className="main-content">
        {children}
      </main>

      <nav>
        <NavLink to="/" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
          <span style={{ fontSize: '18px' }}>🏠</span> Beranda
        </NavLink>
        <NavLink to="/discover" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
          <span style={{ fontSize: '18px' }}>🔍</span> Temukan
        </NavLink>
        <NavLink to="/bookmarks" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
          <span style={{ fontSize: '18px' }}>🔖</span> Simpan
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
          <span style={{ fontSize: '18px' }}>⚙️</span> Opsi
        </NavLink>
      </nav>
    </div>
  );
};

export default Layout;