import React, { useState } from 'react';
import { Search, MapPin, BookOpen, GraduationCap, Star, X, ChevronDown } from 'lucide-react';

interface FilterOptions {
  searchTerm: string;
  categories: string[];
  cities: string[];
  ratings: number[];
  grades: string[];
}

interface AcademyFilterProps {
  onFilter: (filters: FilterOptions) => void;
  categories: string[];
}

const AcademyFilter: React.FC<AcademyFilterProps> = ({ onFilter, categories }) => {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<string[]>([]);

  const cities = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
  const grades = ['초등', '중등', '고등', '성인'];
  const ratings = [3, 4, 4.5, 5];

  const handleCategoryToggle = (category: string) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(updated);
    applyFilters({ categories: updated });
  };

  const handleCityToggle = (city: string) => {
    const updated = selectedCities.includes(city)
      ? selectedCities.filter(c => c !== city)
      : [...selectedCities, city];
    setSelectedCities(updated);
    applyFilters({ cities: updated });
  };

  const handleRatingToggle = (rating: number) => {
    const updated = selectedRatings.includes(rating)
      ? selectedRatings.filter(r => r !== rating)
      : [...selectedRatings, rating];
    setSelectedRatings(updated);
    applyFilters({ ratings: updated });
  };

  const handleGradeToggle = (grade: string) => {
    const updated = selectedGrades.includes(grade)
      ? selectedGrades.filter(g => g !== grade)
      : [...selectedGrades, grade];
    setSelectedGrades(updated);
    applyFilters({ grades: updated });
  };

  const applyFilters = (partialFilters: Partial<FilterOptions> = {}) => {
    const filters: FilterOptions = {
      searchTerm: search,
      categories: selectedCategories,
      cities: selectedCities,
      ratings: selectedRatings,
      grades: selectedGrades,
      ...partialFilters
    };
    onFilter(filters);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    applyFilters({ searchTerm: value });
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedCategories([]);
    setSelectedCities([]);
    setSelectedRatings([]);
    setSelectedGrades([]);
    onFilter({
      searchTerm: '',
      categories: [],
      cities: [],
      ratings: [],
      grades: []
    });
  };

  const removeTag = (type: string, value: string | number) => {
    switch (type) {
      case 'category':
        handleCategoryToggle(value as string);
        break;
      case 'city':
        handleCityToggle(value as string);
        break;
      case 'rating':
        handleRatingToggle(value as number);
        break;
      case 'grade':
        handleGradeToggle(value as string);
        break;
    }
  };

  const hasActiveFilters = selectedCategories.length > 0 || selectedCities.length > 0 || 
                          selectedRatings.length > 0 || selectedGrades.length > 0 || search.length > 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Filter by:</h3>
      </div>

      <div className="divide-y divide-gray-200">
        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="검색..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Regions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-gray-900">지역</h4>
          </div>
          <div className="relative mb-3">
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) {
                  handleCityToggle(e.target.value);
                }
              }}
              className="w-full px-3 py-2 pr-8 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white text-gray-700 cursor-pointer"
            >
              <option value="">지역 선택</option>
              {cities.map(city => (
                <option
                  key={city}
                  value={city}
                  disabled={selectedCities.includes(city)}
                >
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
          {selectedCities.length > 0 && (
            <div className="space-y-1">
              {selectedCities.map(city => (
                <label key={city} className="flex items-center text-sm text-gray-700 cursor-pointer hover:bg-gray-50 py-1 px-2 rounded">
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={() => handleCityToggle(city)}
                    className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span>{city}</span>
                  <span className="ml-auto text-xs text-gray-500">선택됨</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Education Categories */}
        <div className="p-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">교육 분야</h4>
          <div className="space-y-1">
            {categories.map(category => (
              <label key={category} className="flex items-center text-sm text-gray-700 cursor-pointer hover:bg-gray-50 py-1 px-2 rounded">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Grade Levels */}
        <div className="p-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">학년</h4>
          <div className="space-y-1">
            {grades.map(grade => (
              <label key={grade} className="flex items-center text-sm text-gray-700 cursor-pointer hover:bg-gray-50 py-1 px-2 rounded">
                <input
                  type="checkbox"
                  checked={selectedGrades.includes(grade)}
                  onChange={() => handleGradeToggle(grade)}
                  className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span>{grade}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Ratings */}
        <div className="p-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">평점</h4>
          <div className="space-y-1">
            {ratings.map(rating => (
              <label key={rating} className="flex items-center text-sm text-gray-700 cursor-pointer hover:bg-gray-50 py-1 px-2 rounded">
                <input
                  type="checkbox"
                  checked={selectedRatings.includes(rating)}
                  onChange={() => handleRatingToggle(rating)}
                  className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span>{rating}점 이상</span>
              </label>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        {hasActiveFilters && (
          <div className="p-4">
            <button
              onClick={resetFilters}
              className="w-full px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors font-medium"
            >
              필터 초기화
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AcademyFilter;