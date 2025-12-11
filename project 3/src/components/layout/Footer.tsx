import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">한국교육연맹</h3>
            <p className="text-gray-400 mb-4">
              최고의 교육 기관들을 한 곳에서 찾아보세요. 당신의 미래를 위한 최선의 선택을 도와드립니다.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-medium mb-4">빠른 링크</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/academies" className="text-gray-400 hover:text-white transition-colors duration-200">
                  학원 찾기
                </Link>
              </li>
              <li>
                <Link to="/register-academy" className="text-gray-400 hover:text-white transition-colors duration-200">
                  학원 등록
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors duration-200">
                  소개
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors duration-200">
                  문의하기
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-medium mb-4">연락처</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="mr-2 text-primary-400 flex-shrink-0 mt-1" size={18} />
                <span>서울시 강남구 테헤란로 123, 4층<br />우편번호 06234</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 text-primary-400 flex-shrink-0" size={18} />
                <span>02-123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 text-primary-400 flex-shrink-0" size={18} />
                <span>info@koreaedu.kr</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>© 2025 한국교육연맹. 모든 권리 보유.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;