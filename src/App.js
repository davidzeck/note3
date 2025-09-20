import React, { useState } from 'react';
import NavBar from './components/NavBar';
import Sidebar from './components/Sidebar';
import NoteInput from './components/NoteInput';
import NotesDisplay from './components/NotesDisplay';
import './App.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [refreshNotes, setRefreshNotes] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleNoteAdded = () => {
    setRefreshNotes(prev => prev + 1);
    setSearchQuery('');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="App">
      <NavBar 
        toggleSidebar={toggleSidebar} 
        onSearch={handleSearch}
      />
      <Sidebar isOpen={isSidebarOpen} />
      <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="notes-container">
          <NoteInput 
            onNoteAdded={handleNoteAdded}
            isSearchActive={!!searchQuery}
          />
          <NotesDisplay 
            refreshTrigger={refreshNotes} 
            searchQuery={searchQuery}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
