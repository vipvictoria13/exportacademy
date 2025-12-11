import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '../../data/mockData';
import Rating from '../ui/Rating';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerPage = 1;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === totalPages - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? totalPages - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-20 bg-primary-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">학생들의 이야기</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            우리 학원에서 꿈을 키워나간 학생들의 생생한 경험담을 들어보세요.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out" 
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 text-center">
                    <div className="w-20 h-20 mx-auto mb-6">
                      <img 
                        src={testimonial.imageUrl} 
                        alt={testimonial.studentName}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <Quote className="w-12 h-12 mx-auto mb-6 text-primary-300 opacity-50" />
                    <p className="text-lg md:text-xl text-gray-700 italic mb-6">
                      "{testimonial.text}"
                    </p>
                    <div className="flex justify-center mb-2">
                      <Rating value={testimonial.rating} size="lg" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{testimonial.studentName}</h3>
                    <p className="text-gray-600">
                      {testimonial.programName}, {testimonial.graduationYear}년 졸업
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg text-gray-700 hover:text-primary-600 transition-colors duration-200 focus:outline-none"
            onClick={prevSlide}
            aria-label="이전 후기"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg text-gray-700 hover:text-primary-600 transition-colors duration-200 focus:outline-none"
            onClick={nextSlide}
            aria-label="다음 후기"
          >
            <ArrowRight size={20} />
          </button>

          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-200 focus:outline-none ${
                  index === currentIndex ? 'bg-primary-500' : 'bg-gray-300'
                }`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`페이지 ${index + 1}로 이동`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;