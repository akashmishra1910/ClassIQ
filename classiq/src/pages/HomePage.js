import React, { useState } from 'react';
import './HomePage.css';
import { useNavigate } from 'react-router-dom';


const Homepage = ({ user,onClose }) => {
  
  const [searchTerm, setSearchTerm] = useState('');
      const [results, setResults] = useState([]);
      const navigate = useNavigate();
const handleSearchChange = async (e) => {
        const term = e.target.value;
        setSearchTerm(term);

        if (term) {
            try {
                const res = await fetch(`${process.env.REACT_APP_API_BASE_URL }/class/classrooms/search?term=${encodeURIComponent(term)}`);

                if (!res.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await res.json();
                console.log(data)
                setResults(data.data)
            }
            catch (error) {
                console.error('Search failed:', error);
                setResults([]); // Clear results or handle as needed
            }
        }
        else {
            setResults([])
        }
    }

    const handleItemClick = (id) => {
        navigate(`/classes/${id}`);
        
     }





  //if (!user) return null; // Hide homepage if user is not logged in

  return (
    <div className="homepage-bg">
      <div className="homepage-overlay">
        <h1 className="homepage-title">Focus. Learn. Achieve.</h1>
        <div className='searchContainer'>
                    <input
                        type="text"
                        placeholder="Search for classrooms..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                    

                </div>
                <ul className="search-results">
                    {results.length > 0 ? (
                        results.map((result) => (
                            <li key={result._id} onClick={() => handleItemClick(result._id)}>
                                <span>{result.name}</span>
                            </li>
                        ))
                    ) : (
                        <li>No results found</li>
                    )}
                </ul>
           </div>

      
    </div>
  );
};

export default Homepage;