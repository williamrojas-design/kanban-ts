import { useRef } from 'react';
import type { KeyboardEvent } from "react";
import './searchFilter.css';

interface SearchFilterProps {
  onFilter: (term: string) => void;
}

export const SearchFilter = ({ onFilter }: SearchFilterProps) => {

  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleSearch = () => {

    const searchTerm = searchInputRef.current?.value || '';
    
    onFilter(searchTerm);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-filter-container">
      <input
        ref={searchInputRef} 
        type="text"
        placeholder="Buscar tarea..."
        className="search-input"
        onKeyDown={handleKeyDown}
      />
      <button 
        onClick={handleSearch} 
        className="search-button"
      >
        Filtrar
      </button>
    </div>
  );
};