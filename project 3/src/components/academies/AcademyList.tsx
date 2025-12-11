import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import AcademyCard from './AcademyCard';
import AcademyFilter from './AcademyFilter';
import { getAcademies } from '../../data/mockData';
import { Academy, FilterOptions } from '../../types';

const AcademyList: React.FC = () => {
  const [allAcademies, setAllAcademies] = useState<Academy[]>([]);
  const [filteredAcademies, setFilteredAcademies] = useState<Academy[]>([]);
  const [displayedAcademies, setDisplayedAcademies] = useState<Academy[]>([]);
  const [page, setPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const ITEMS_PER_PAGE = 10;
  
  // Load academies on component mount and listen for storage changes
  useEffect(() => {
    const loadAcademies = () => {
      console.log('Loading academies...');
      const academies = getAcademies();
      console.log('Loaded academies:', academies.length);
      setAllAcademies(academies);
      setFilteredAcademies(academies); // Show all academies initially
      setIsLoading(false);
    };
    
    loadAcademies();
    
    // Listen for storage changes (when new academies are added)
    const handleStorageChange = () => {
      console.log('Storage changed, reloading academies...');
      loadAcademies();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-tab updates
    window.addEventListener('academiesUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('academiesUpdated', handleStorageChange);
    };
  }, []);
  
  // Extract unique categories
  const allCategories = Array.from(
    new Set(allAcademies.flatMap(academy => academy.categories))
  );
  
  useEffect(() => {
    // Apply filters from URL parameters
    const categories = searchParams.get('category') ? [searchParams.get('category')!] : undefined;
    const cities = searchParams.get('city') ? [searchParams.get('city')!] : undefined;
    const ratings = searchParams.get('rating') 
      ? [Number(searchParams.get('rating'))] 
      : undefined;
    const searchTerm = searchParams.get('search') || undefined;
    const grades = searchParams.get('grade') ? [searchParams.get('grade')!] : undefined;
    
    if (categories || cities || ratings || searchTerm || grades) {
      applyFilters({ categories, cities, ratings, searchTerm, grades });
    } else {
      // No filters applied, show all academies
      setFilteredAcademies(allAcademies);
    }
  }, [searchParams, allAcademies]);
  
  const applyFilters = (filters: FilterOptions) => {
    console.log('Received filters:', filters);
    console.log('All academies count:', allAcademies.length);
    let result = [...allAcademies];

    if (filters.searchTerm) {
      const search = filters.searchTerm.toLowerCase();
      result = result.filter(
        academy =>
          academy.name.toLowerCase().includes(search) ||
          academy.description.toLowerCase().includes(search)
      );
      console.log('After search filter:', result.length);
    }

    if (filters.categories && filters.categories.length > 0) {
      result = result.filter(
        academy => filters.categories!.some(category => academy.categories.includes(category))
      );
      console.log('After category filter:', result.length);
    }

    if (filters.cities && filters.cities.length > 0) {
      result = result.filter(
        academy => filters.cities!.some(city => academy.address.includes(city))
      );
      console.log('After city filter:', result.length);
    }

    if (filters.ratings && filters.ratings.length > 0) {
      const minRating = Math.min(...filters.ratings);
      result = result.filter(academy => academy.rating >= minRating);
      console.log('After rating filter:', result.length);
    }

    if (filters.grades && filters.grades.length > 0) {
      result = result.filter(academy => {
        const gradeKeywords = {
          '초등': ['초등', '초등학교', '초등학생', '유치원'],
          '중등': ['중등', '중학교', '중학생'],
          '고등': ['고등', '고등학교', '고등학생', '입시', '수능', '대입'],
          '성인': ['성인', '직장인', '성인교육', '평생교육', '성인반', '직장인반', '성인과정']
        };

        const searchText = `${academy.name} ${academy.description} ${academy.categories.join(' ')} ${academy.features.join(' ')}`.toLowerCase();

        return filters.grades!.some(grade => {
          const keywords = gradeKeywords[grade as keyof typeof gradeKeywords] || [];
          return keywords.some(keyword => searchText.includes(keyword.toLowerCase()));
        });
      });
      console.log('After grade filter:', result.length);
    }

    console.log('Final filtered academies:', result.length);
    setFilteredAcademies(result);
    setPage(1);

    const newParams = new URLSearchParams();
    if (filters.categories && filters.categories.length > 0) newParams.set('category', filters.categories[0]);
    if (filters.cities && filters.cities.length > 0) newParams.set('city', filters.cities[0]);
    if (filters.ratings && filters.ratings.length > 0) newParams.set('rating', filters.ratings[0].toString());
    if (filters.searchTerm) newParams.set('search', filters.searchTerm);
    if (filters.grades && filters.grades.length > 0) newParams.set('grade', filters.grades[0]);
    setSearchParams(newParams, { replace: true });
  };

  useEffect(() => {
    const startIndex = 0;
    const endIndex = page * ITEMS_PER_PAGE;
    setDisplayedAcademies(filteredAcademies.slice(startIndex, endIndex));
  }, [filteredAcademies, page]);

  const loadMore = useCallback(() => {
    if (displayedAcademies.length < filteredAcademies.length) {
      setPage(prev => prev + 1);
    }
  }, [displayedAcademies.length, filteredAcademies.length]);

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    }, { threshold: 0.1 });

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [loadMore]);
  
  if (isLoading) {
    return (
      <div className="container-custom py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">학원 목록을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex gap-6 items-start">
          <aside className="w-72 flex-shrink-0">
            <AcademyFilter
              onFilter={applyFilters}
              categories={allCategories}
            />
          </aside>

          <main className="flex-1 min-w-0 pb-12">
            <div className="mb-4 text-sm text-gray-600">
              총 {allAcademies.length}개의 학원이 등록되어 있습니다.
              {filteredAcademies.length !== allAcademies.length && (
                <span> (필터 적용: {filteredAcademies.length}개 표시)</span>
              )}
            </div>

            {filteredAcademies.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  {allAcademies.length === 0 ? '등록된 학원이 없습니다' : '검색 결과가 없습니다'}
                </h3>
                <p className="text-gray-600">
                  {allAcademies.length === 0
                    ? '첫 번째 학원을 등록해 보세요!'
                    : '다른 검색어나 필터 조건을 사용해 보세요.'
                  }
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {displayedAcademies.map(academy => (
                    <AcademyCard
                      key={academy.id}
                      academy={academy}
                      variant="rectangle"
                      hideFeatures={false}
                    />
                  ))}
                </div>

                {displayedAcademies.length < filteredAcademies.length && (
                  <div ref={loadMoreRef} className="py-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AcademyList;