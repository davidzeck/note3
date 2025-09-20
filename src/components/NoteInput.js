import React, { useState, useRef } from 'react';
import { 
  FaList, 
  FaImage, 
  FaPaintBrush,
  FaBell, 
  FaUserPlus, 
  FaPalette, 
  FaArchive,
  FaEllipsisV,
  FaUndo,
  FaRedo,
  FaTimes,
  FaTrash
} from 'react-icons/fa';
import './NoteInput.css';

const NoteInput = ({ onNoteAdded, onNoteDeleted }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [noteId, setNoteId] = useState(null);
  const noteRef = useRef(null);

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setNoteId(null);
    setIsExpanded(false);
  };

  const handleDelete = async () => {
    if (noteId) {
      try {
        const response = await fetch(`http://localhost:5000/api/notes/${noteId}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error('Failed to delete note');
        }

        // Notify parent component about deletion
        if (onNoteDeleted) {
          onNoteDeleted(noteId);
        }
      } catch (error) {
        console.error('Error deleting note:', error);
        alert('Failed to delete note. Please try again.');
      }
    }
    // Clear the form regardless of whether we had a noteId or not
    resetForm();
  };

  const saveNote = async () => {
    // Only save if there's content or title
    if (content.trim() || title.trim()) {
      try {
        const response = await fetch('http://localhost:5000/api/notes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: title.trim(),
            content: content.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to save note');
        }

        const savedNote = await response.json();
        setNoteId(savedNote.id); // Store the note ID
        
        if (onNoteAdded) {
          onNoteAdded(savedNote);
        }
        
      } catch (error) {
        console.error('Error saving note:', error);
        alert('Failed to save note. Please try again.');
      }
    }
  };

  const handleClose = () => {
    saveNote();
    resetForm();
  };

  const handleClickOutside = (event) => {
    if (noteRef.current && !noteRef.current.contains(event.target)) {
      if (isExpanded) {
        handleClose();
      }
    }
  };

  React.useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isExpanded]);

  return (
    <div className="note-input-container" ref={noteRef}>
      {!isExpanded ? (
        <div className="note-input-collapsed">
          <input 
            type="text" 
            placeholder="Take a note..." 
            onClick={handleExpand}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="quick-actions">
            <button title="New list"><FaList /></button>
            <button title="New note with drawing"><FaPaintBrush /></button>
            <button title="New note with image"><FaImage /></button>
          </div>
        </div>
      ) : (
        <div className="note-input-expanded">
          <input 
            type="text" 
            placeholder="Title"
            className="title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => {
              if (title.trim() || content.trim()) {
                saveNote();
              }
            }}
          />
          <textarea 
            placeholder="Take a note..."
            rows="3"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onBlur={() => {
              if (title.trim() || content.trim()) {
                saveNote();
              }
            }}
          />
          <div className="note-actions">
            <div className="left-actions">
              <button title="Remind me"><FaBell /></button>
              <button title="Collaborator"><FaUserPlus /></button>
              <button title="Background options"><FaPalette /></button>
              <button title="Add image"><FaImage /></button>
              <button title="Archive"><FaArchive /></button>
              <button 
                title="Delete note" 
                onClick={handleDelete}
                className="delete-button"
              >
                <FaTrash />
              </button>
              <button title="More"><FaEllipsisV /></button>
              <button title="Undo"><FaUndo /></button>
              <button title="Redo"><FaRedo /></button>
            </div>
            <button 
              className="close-button" 
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteInput; 