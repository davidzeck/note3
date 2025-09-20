import React from 'react';
import { FaLightbulb, FaBell, FaPen, FaArchive, FaTrash } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = ({ isOpen }) => {
  const menuItems = [
    { icon: <FaLightbulb />, text: 'Notes' },
    { icon: <FaBell />, text: 'Reminders' },
    { icon: <FaPen />, text: 'Edit labels' },
    { icon: <FaArchive />, text: 'Archive' },
    { icon: <FaTrash />, text: 'Trash' }
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      {menuItems.map((item, index) => (
        <button key={index} className="sidebar-item hover:bg-yellow-100">
          <span className="icon">{item.icon}</span>
          <span className="text">{item.text}</span>
        </button>
      ))}
    </div>
  );
};

export default Sidebar; 