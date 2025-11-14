import React, { useState } from 'react';
import './SearchPopup.css';
import { useNavigate } from 'react-router-dom';

const SearchPopup = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

  const handleSearchChange = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term) {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/class/classrooms/search?term=${encodeURIComponent(term)}`);
        if (!res.ok) throw new Error('Network response was not ok');

        const data = await res.json();
        setResults(data.data || []);
      } catch (error) {
        console.error('Search failed:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    } else {
      setResults([]);
    }
  };

  const handleItemClick = (id) => {
    navigate(`/classes/${id}`);
    onClose();
  };

  return (
    <div className="search-popup">
      <div className="search-popup-content">
        <div className="searchContainer">
          <input
            type="text"
            placeholder="Search for classrooms..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <button className="search-popup-close" onClick={onClose}>x</button>
        </div>

        <ul className="search-results">
          {loading ? (
            <li>Searching...</li>
          ) : results.length > 0 ? (
            results.map((result) => (
              <li key={result._id} onClick={() => handleItemClick(result._id)}>
                <span>{result.name}</span>
              </li>
            ))
          ) : searchTerm ? (
            <li>No results found</li>
          ) : null}
        </ul>
      </div>
    </div>
  );
};

export default SearchPopup;