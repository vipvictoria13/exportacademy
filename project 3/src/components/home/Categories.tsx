import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Palette, Music, FlaskRound as Flask, Languages, ChefHat, Dumbbell, BookOpen } from 'lucide-react';
import Card from '../ui/Card';

interface CategoryCard {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
  color: string;
}

const Categories: React.FC = () => {
  const navigate = useNavigate();
  
  const categories: CategoryCard[] = [
    {
      id: '영어',
      name: '영어',
      icon: <BookOpen size={32} />,
      count: 18,
      color: 'bg-red-50 text-red-600',
    },
    {
      id: '언어',
      name: '언어',
      icon: <Languages size={32} />,
      count: 16,
      color: 'bg-yellow-50 text-yellow-600',
    },
    {
      id: '수학',
      name: '수학',
      icon: <Languages size={32} />,
      count: 20,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      id: '과학',
      name: '과학',
      icon: <Flask size={32} />,
      count: 12,
      color: 'bg-green-50 text-green-600',
    },
    {
      id: '음악',
      name: '음악',
      icon: <Music size={32} />,
      count: 18,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      id: '미술',
      name: '미술',
      icon: <Palette size={32} />,
      count: 24,
      color: 'bg-blue-50 text-blue-600',
    }
  ];

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/academies?category=${categoryId}`);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">카테고리</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            관심 있는 분야의 학원을 쉽게 찾아보세요. 다양한 카테고리별로 최고의 교육 기관을 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Card 
              key={category.id}
              className="flex flex-col items-center text-center p-6 transition-transform duration-300 hover:scale-105"
              onClick={() => handleCategoryClick(category.id)}
            >
              <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                {category.icon}
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">{category.name}</h3>
              <p className="text-sm text-gray-500">{category.count}개 학원</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;