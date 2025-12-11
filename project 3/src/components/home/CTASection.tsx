import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

const CTASection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-primary-600 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary-500 opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary-500 opacity-10 translate-x-1/2 translate-y-1/2"></div>
      
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            지금 최고의 교육 기회를 만나보세요
          </h2>
          <p className="text-xl opacity-90 mb-8">
            전국 최고의 학원들이 여러분의 잠재력을 깨울 준비가 되어 있습니다. 지금 시작하세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="primary" 
              size="lg"
              className="bg-primary-600 text-white hover:bg-primary-700 border-2 border-white font-semibold"
              onClick={() => navigate('/academies')}
            >
              학원 찾아보기
            </Button>
            <Button 
              variant="primary"
              size="lg"
              className="bg-transparent text-white hover:bg-white hover:text-primary-600 border-2 border-white font-semibold"
              onClick={() => navigate('/register-academy')}
            >
              학원 등록하기
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;