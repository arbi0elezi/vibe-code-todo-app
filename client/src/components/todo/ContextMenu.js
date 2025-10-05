import { useState, useRef, useEffect } from 'react';
import './ContextMenu.css';

const ContextMenu = ({ onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggle = (e) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    setIsOpen(false);
    onEdit();
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setIsOpen(false);
    onDelete();
  };

  return (
    <div className="context-menu" ref={menuRef}>
      <button
        className="context-menu__trigger"
        onClick={handleToggle}
        aria-label="More options"
        aria-expanded={isOpen}
      >
        ⋮
      </button>
      {isOpen && (
        <div className="context-menu__dropdown">
          <button className="context-menu__item" onClick={handleEdit}>
            <span className="context-menu__icon">✏️</span>
            <span>Edit</span>
          </button>
          <button className="context-menu__item context-menu__item--danger" onClick={handleDelete}>
            <span className="context-menu__icon">🗑️</span>
            <span>Delete</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ContextMenu;
