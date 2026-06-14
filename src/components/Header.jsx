import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ title, showBackButton }) => {
  const navigate = useNavigate();

  return (
    <header className="h-14 border-b border-gray-200 dark:border-gray-700 flex items-center px-4 bg-white dark:bg-gray-800 shrink-0 sticky top-0 z-50">
      {showBackButton && (
        <button onClick={() => navigate(-1)} className="mr-3 text-xl focus:outline-none">
          ←
        </button>
      )}
      <h1 className="text-lg font-bold truncate flex-1">{title}</h1>
    </header>
  );
};

export default Header;