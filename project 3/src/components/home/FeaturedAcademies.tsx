import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import CategoryCarousel from '../academies/CategoryCarousel';
import { getAcademies } from '../../data/mockData';

const FeaturedAcademies: React.FC = () => {
  const navigate = useNavigate();
  const academies = getAcademies();

  const categories = [
    { name: '영어', key: '영어' },
    { name: '수학', key: '수학' },
    { name: '과학', key: '과학' },
    { name: '음악', key: '음악' },
    { name: '미술', key: '미술' },
    { name: '체육', key: '체육' }
  ];

  const getAcademiesByCategory = (categoryKey: string) => {
    return academies.filter(academy =>
      academy.categories.some(cat => cat.includes(categoryKey))
    );
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">학원 리스트</h2>
          <p className="text-base text-gray-600">
            카테고리별로 최고의 교육 기관을 만나보세요
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => {
            const categoryAcademies = getAcademiesByCategory(category.key);

            return (
              <div key={category.key} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-gray-900">{category.name}</h3>
                  <button
                    onClick={() => navigate(`/academies?category=${category.key}`)}
                    className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1 text-sm"
                  >
                    더보기
                    <ArrowRight size={16} />
                  </button>
                </div>
                <CategoryCarousel academies={categoryAcademies} />
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <Button
            size="lg"
            className="bg-primary-500 text-white hover:bg-primary-600"
            onClick={() => navigate('/academies')}
          >
            모든 학원 보기
            <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAcademies;