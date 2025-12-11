import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import Search, { SearchParams } from '../ui/Search';
import { useNavigate } from 'react-router-dom';
import { getAcademies } from '../../data/mockData';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  // Standard categories that should always be available
  const standardCategories = [
    '영어', '입시', 'SAT/ACT', '아이비리그', '해외진학',
    '국제학교', '과학', '음악', '미술', '디자인',
    '공연예술', '코딩', '수학', '언어', '교육',
    '체육', '스포츠', '화학', '피아노', '실험'
  ];

  // Extract unique categories from academies
  const academies = getAcademies();
  const dynamicCategories = Array.from(
    new Set(academies.flatMap(academy => academy.categories))
  );

  // Combine and deduplicate categories
  const categories = Array.from(
    new Set([...standardCategories, ...dynamicCategories])
  ).sort();

  const handleSearch = (params: SearchParams) => {
    const searchParams = new URLSearchParams();

    if (params.term) {
      searchParams.set('search', params.term);
    }
    if (params.category) {
      searchParams.set('category', params.category);
    }
    if (params.location) {
      searchParams.set('city', params.location);
    }

    navigate(`/academies?${searchParams.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ marginTop: '-80px', paddingTop: '80px', paddingBottom: '40px' }}>
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center text-white fade-in">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-wide leading-tight">
          해외 명문학교 진학을 위한<br />
          <span className="text-primary-300">프리미엄 학원</span>을 찾아보세요
        </h1>
        <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-4xl mx-auto tracking-wide leading-relaxed">
          아이비리그, 옥스브리지, 세계 톱 대학 진학 전문 학원들을 한 곳에서 만나보세요.<br />
          검증된 명문 학원들이 여러분의 <span className="font-semibold text-primary-200">글로벌 교육 꿈</span>을 현실로 만들어드립니다.
        </p>
        
        <div className="max-w-4xl mx-auto mb-8">
          <Search 
            categories={categories}
            onSearch={handleSearch} 
            className="slide-up" 
          />
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 slide-up">
          <Button 
            size="lg" 
            className="bg-primary-500 hover:bg-primary-600 text-white"
            onClick={() => navigate('/academies')}
          >
            명문 학원 찾아보기
            <ArrowRight className="ml-2" size={18} />
          </Button>
          <Button 
            size="lg"
            className="bg-primary-500 hover:bg-primary-600 text-white"
            onClick={() => navigate('/about')}
          >
            해외 진학 가이드
          </Button>
        </div>

        {/* Key Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-300 mb-2">500+</div>
            <div className="text-sm opacity-80">해외 명문대 합격생</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-300 mb-2">50+</div>
            <div className="text-sm opacity-80">검증된 프리미엄 학원</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-300 mb-2">95%</div>
            <div className="text-sm opacity-80">학부모 만족도</div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;