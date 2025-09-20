import React, { useState, useEffect } from 'react';
import { FaBars, FaSearch, FaPlus, FaBell, FaChevronDown } from 'react-icons/fa';
import './NavBar.css';

const NavBar = ({ toggleSidebar, onSearch }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSearchClick = (e) => {
    e.preventDefault();
    // Only trigger search if there's a query
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (searchQuery.trim()) {
        onSearch(searchQuery.trim());
      }
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // If search box is cleared, reset search
    if (!value.trim()) {
      onSearch('');
    }
  };

  return (
    <nav className="navbar border-b border-gray-300">
      <div className="nav-left">
        <button 
          className="icon-button" 
          aria-label="Menu"
          onClick={toggleSidebar}
        >
          <FaBars />
        </button>
        
        <div className="keep-logo">
          <img 
            src="https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png" 
            alt="Keep Logo" 
          />
          <span>Keep</span>
        </div>
        
        <div className="search-box h-[46px] ml-16">
          <button 
            className="search-button"
            onClick={handleSearchClick}
            aria-label="Search notes"
          >
            <FaSearch className="search-icon" />
          </button>
          <input 
            type="text" 
            placeholder={isMobile ? "Search" : "Search your notes"} 
            aria-label="Search notes"
            value={searchQuery}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
          />
        </div>
      </div>

      <div className="nav-right">
        <button className="icon-button" aria-label="Create note">
          <FaPlus />
        </button>
        <button className="icon-button" aria-label="Notifications">
          <FaBell />
        </button>
        <button className="icon-button" aria-label="Settings">
          <FaChevronDown />
        </button>
      </div>
    </nav>
  );
};

export default NavBar;