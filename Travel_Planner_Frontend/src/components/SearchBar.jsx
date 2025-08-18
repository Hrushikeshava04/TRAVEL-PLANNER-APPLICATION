import React, { useState, useEffect, useRef } from 'react';
import Fuse from 'fuse.js';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';

const searchItems = [
  { label: 'Home', path: '/home' },
  { label: 'Create a New Trip', path: '/create-trip' },
  { label: 'My Trips', path: '/my-trips' },
  { label: 'Shared Trips', path: '/shared-trips' },
  { label: 'Notification Preferences', path: '/preferences' },
  { label: 'Travel Advisory', path: '/travel-advisory' },
  { label: 'Flight Booking', path: '/flight-booking' },
  { label: 'Profile', path: '/profile' },
  { label: 'Logout', path: '/logout' },
];

const fuse = new Fuse(searchItems, {
  keys: ['label'],
  threshold: 0.3,
});

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  // Focus input when expanded
  useEffect(() => {
    if (expanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [expanded]);

  // Close dropdown on outside click and collapse input
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setResults([]);
        setFocusedIndex(-1);
        setExpanded(false);
        setQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update results on query change
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      setFocusedIndex(-1);
      return;
    }
    const searchResults = fuse.search(query).map(result => result.item);
    setResults(searchResults);
    setFocusedIndex(-1);
  }, [query]);

  const onSelect = (item) => {
    setQuery('');
    setResults([]);
    setFocusedIndex(-1);
    setExpanded(false);
    if (item.path === '/logout') {
      localStorage.clear();
      navigate('/login');
      return;
    }
    navigate(item.path);
  };

  const onKeyDown = (e) => {
    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (focusedIndex >= 0) onSelect(results[focusedIndex]);
    } else if (e.key === 'Escape') {
      setResults([]);
      setFocusedIndex(-1);
      setExpanded(false);
      setQuery('');
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="position-relative"
      style={{ minWidth: expanded ? '280px' : 'auto', transition: 'min-width 0.3s ease' }}
    >
      {expanded ? (
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0">
            <FaSearch className="text-muted" />
          </span>
          <input
            type="text"
            ref={inputRef}
            className="form-control rounded-end"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Search"
            autoComplete="off"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="btn btn-link text-white p-0"
          aria-label="Open search"
        >
          <FaSearch size={18} />
        </button>
      )}

      {expanded && results.length > 0 && (
        <ul
          className="list-group position-absolute w-100 shadow mt-1"
          style={{ zIndex: 1050, maxHeight: '300px', overflowY: 'auto' }}
        >
          {results.map((item, index) => (
            <li
              key={item.path}
              className={`list-group-item list-group-item-action ${index === focusedIndex ? 'active' : ''}`}
              style={{ cursor: 'pointer' }}
              onMouseDown={() => onSelect(item)}
              onMouseEnter={() => setFocusedIndex(index)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
