import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navItems = [
    { path: '/', label: 'Beranda', icon: '🏠' },
    { path: '/discover', label: 'Temukan', icon: '🔍' },
    { path: '/bookmarks', label: 'Bookmark', icon: '🔖' },
    { path: '/settings', label: 'Pengaturan', icon: '⚙️' },
  ];

  return (
    <nav className="h-16 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-around items-center absolute bottom-0 left-0 right-0 z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full text-xs font-medium transition-colors ${
              isActive ? 'text-blue-500 font-bold' : 'text-gray-400 dark:text-gray-500'
            }`
          }
        >
          <span className="text-xl mb-0.5">{item.icon}</span>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;