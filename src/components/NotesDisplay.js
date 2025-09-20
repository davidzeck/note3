import React, { useState, useEffect } from 'react';
import './NotesDisplay.css';
import { FaBell, FaUserPlus, FaPalette, FaImage, FaArchive, FaEllipsisV, FaTrash } from 'react-icons/fa';

const NotesDisplay = ({ refreshTrigger, searchQuery }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotes = async () => {
    try {
      let url = 'http://localhost:5000/api/notes';
      
      // Only use search endpoint if there's an actual search query
      if (searchQuery && typeof searchQuery === 'string' && searchQuery.trim()) {
        url = `http://localhost:5000/api/notes/search?q=${encodeURIComponent(searchQuery.trim())}`;
      }
        
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch notes');
      }
      const data = await response.json();
      setNotes(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleDelete = async (id, event) => {
    event.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/notes/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error('Failed to delete note');
        }

        // Remove the note from the local state
        setNotes(notes.filter(note => note.id !== id));
      } catch (err) {
        console.error('Error deleting note:', err);
        alert('Failed to delete note. Please try again.');
      }
    }
  };

  // Fetch notes when component mounts, when search query changes, or when notes are added/deleted
  useEffect(() => {
    fetchNotes();
  }, [searchQuery, refreshTrigger]);

  if (loading) return <div className="notes-loading">Loading notes...</div>;
  if (error) return <div className="notes-error">Error: {error}</div>;

  return (
    <div className="notes-display-container">
      <div className="notes-grid">
        {notes.length === 0 && searchQuery ? (
          <div className="no-results">No notes found matching your search</div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="note-card" onClick={(e) => e.stopPropagation()}>
              {note.title && <h3 className="note-title">{note.title}</h3>}
              <p className="note-content">{note.content}</p>
              <div className="note-card-actions">
                <button title="Remind me" onClick={(e) => e.stopPropagation()}><FaBell /></button>
                <button title="Collaborator" onClick={(e) => e.stopPropagation()}><FaUserPlus /></button>
                <button title="Background options" onClick={(e) => e.stopPropagation()}><FaPalette /></button>
                <button title="Add image" onClick={(e) => e.stopPropagation()}><FaImage /></button>
                <button title="Archive" onClick={(e) => e.stopPropagation()}><FaArchive /></button>
                <button 
                  title="Delete note" 
                  onClick={(e) => handleDelete(note.id, e)}
                  className="delete-button"
                >
                  <FaTrash />
                </button>
                <button title="More" onClick={(e) => e.stopPropagation()}><FaEllipsisV /></button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotesDisplay; 