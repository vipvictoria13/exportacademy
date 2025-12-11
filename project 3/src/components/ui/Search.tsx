import React, { useState } from 'react';
import { Search as SearchIcon, MapPin } from 'lucide-react';

interface SearchProps {
  placeholder?: string;
  onSearch: (params: SearchParams) => void;
  className?: string;
  categories?: string[];
  locations?: string[];
}

export interface SearchParams {
  term: string;
  category?: string;
  location?: string;
}

const Search: React.FC<SearchProps> = ({
  placeholder = '학원 또는 프로그램 검색...',
  onSearch,
  className = '',
  categories = [],
  locations = ['서울', '부산', '대전', '인천', '광주', '강원'],
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      term: searchTerm,
      category: selectedCategory || undefined,
      location: selectedLocation || undefined,
    });
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className={`relative flex flex-col md:flex-row gap-2 ${className}`}
    >
      <div className="flex-1 relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          className="w-full py-3 pl-10 pr-4 rounded-full border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200 bg-white text-gray-900 placeholder-gray-500"
        />
        <SearchIcon 
          className="absolute left-3 top-3.5 text-gray-400" 
          size={18} 
        />
      </div>

      <div className="flex gap-2">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="py-3 px-4 rounded-full border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200 bg-white text-gray-900 min-w-[120px]"
        >
          <option value="">전체 분야</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <div className="relative">
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="py-3 pl-9 pr-4 rounded-full border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200 bg-white text-gray-900 min-w-[120px]"
          >
            <option value="">전체 지역</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
          <MapPin 
            className="absolute left-3 top-3.5 text-gray-400" 
            size={18} 
          />
        </div>

        <button
          type="submit"
          className="bg-primary-500 text-white px-6 py-3 rounded-full hover:bg-primary-600 transition-colors duration-200 whitespace-nowrap"
          aria-label="검색"
        >
          검색하기
        </button>
      </div>
    </form>
  );
};

export default Search;