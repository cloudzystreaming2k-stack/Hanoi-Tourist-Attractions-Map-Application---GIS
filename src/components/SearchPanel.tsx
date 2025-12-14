import { useState, useEffect } from 'react';
import type { Attraction } from '../data/attractions';
import { searchAttractions, filterByCategory } from '../utils/locationUtils';
import './SearchPanel.css';

interface SearchPanelProps {
   attractions: Attraction[];
   onSearchResults: (results: Attraction[]) => void;
}

export const SearchPanel = ({ attractions, onSearchResults }: SearchPanelProps) => {
   const [searchQuery, setSearchQuery] = useState('');
   const [selectedCategory, setSelectedCategory] = useState('All');
   const [resultsCount, setResultsCount] = useState(attractions.length);

   const categories = ['All', ...new Set(attractions.map((a) => a.category))];

   const handleSearch = (query: string) => {
      setSearchQuery(query);
      applyFilters(query, selectedCategory);
   };

   const handleCategoryChange = (category: string) => {
      setSelectedCategory(category);
      applyFilters(searchQuery, category);
   };

   const applyFilters = (query: string, category: string) => {
      let results = attractions;

      if (query.trim()) {
         results = searchAttractions(results, query);
      }

      results = filterByCategory(results, category);
      setResultsCount(results.length);
      onSearchResults(results);
   };

   const handleReset = () => {
      setSearchQuery('');
      setSelectedCategory('All');
      setResultsCount(attractions.length);
      onSearchResults(attractions);
   };

   // Update resultsCount when the base attractions list changes
   useEffect(() => {
      setResultsCount(attractions.length);
   }, [attractions]);

   return (
      <div className="search-panel">
         <div className="search-container">
            <input
               type="text"
               placeholder="🔍 Search attractions..."
               value={searchQuery}
               onChange={(e) => handleSearch(e.target.value)}
               className="search-input"
            />
         </div>

         <div className="category-filter">
            <h3>Filter by Category</h3>
            <div className="category-buttons">
               {categories.map((category) => (
                  <button
                     key={category}
                     className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                     onClick={() => handleCategoryChange(category)}
                  >
                     {category}
                  </button>
               ))}
            </div>
         </div>

         <button className="reset-btn" onClick={handleReset}>
            Reset Filters
         </button>

         <div className="results-info">
            <p>
               Results: <strong>{resultsCount}</strong>
            </p>
         </div>
      </div>
   );
};
