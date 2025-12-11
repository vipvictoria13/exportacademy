import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Users, Award, Building, Globe, Shield } from 'lucide-react';

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">한국교육연맹 소개</h1>
            <p className="text-xl opacity-90">
              최고의 교육 기관을 연결하고, 학생들에게 최적의 학습 기회를 제공하는 국내 최대 교육 네트워크입니다.
            </p>
          </div>
        </div>
      </div>
      
      {/* Mission Section */}
      <div className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">우리의 미션</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                한국교육연맹은 한국 전역의 우수한 교육 기관들을 발굴하고 연결하여, 모든 학생들이 자신의 잠재력을 최대한 발휘할 수 있는 교육 기회를 찾을 수 있도록 돕는 것을 사명으로 합니다.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                우리는 교육의 질과 접근성을 높이며, 투명하고 정직한 정보 제공을 통해 학생과 학부모가 최선의 교육 결정을 내릴 수 있도록 지원합니다.
              </p>
              <Button onClick={() => navigate('/academies')}>학원 둘러보기</Button>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="우리의 미션"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Values Section */}
      <div className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">우리의 핵심 가치</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              한국교육연맹은 다음과 같은 핵심 가치를 바탕으로 운영됩니다.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full flex items-center justify-center">
                <Users className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">학생 중심</h3>
              <p className="text-gray-600">
                모든 결정과 행동의 중심에는 학생의 성장과 발전이 있습니다.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full flex items-center justify-center">
                <Award className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">교육 우수성</h3>
              <p className="text-gray-600">
                최고 수준의 교육 품질과 혁신적인 교육 방법을 추구합니다.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full flex items-center justify-center">
                <Globe className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">포용성</h3>
              <p className="text-gray-600">
                모든 배경과 능력의 학생들이 접근할 수 있는 교육 기회를 제공합니다.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full flex items-center justify-center">
                <Shield className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">신뢰성</h3>
              <p className="text-gray-600">
                정확하고 투명한 정보 제공으로 신뢰할 수 있는 교육 파트너가 됩니다.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Team Section */}
      <div className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">우리 팀</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              한국교육연맹은 교육에 대한 열정을 가진 전문가들로 구성되어 있습니다.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
              <img 
                src="https://images.pexels.com/photos/3760514/pexels-photo-3760514.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="김지은 대표" 
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">김지은</h3>
                <p className="text-primary-600 mb-3">대표이사</p>
                <p className="text-gray-600">
                  15년 이상의 교육 분야 경력을 가진 교육 전문가로, 한국교육연맹의 비전과 전략을 이끌고 있습니다.
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
              <img 
                src="https://images.pexels.com/photos/5989069/pexels-photo-5989069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="박민호 교육이사" 
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">박민호</h3>
                <p className="text-primary-600 mb-3">교육이사</p>
                <p className="text-gray-600">
                  전직 대학 교수이자 교육 컨설턴트로, 교육 품질 관리와 커리큘럼 개발을 담당합니다.
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
              <img 
                src="https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="이수진 마케팅 책임자" 
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">이수진</h3>
                <p className="text-primary-600 mb-3">마케팅 책임자</p>
                <p className="text-gray-600">
                  디지털 마케팅 전문가로, 학생과 교육 기관을 연결하는 효과적인 마케팅 전략을 개발합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="py-16 bg-primary-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">함께 교육의 미래를 만들어가요</h2>
            <p className="text-lg text-gray-700 mb-8">
              한국교육연맹은 항상 새로운 파트너와 협력 기회를 환영합니다. 우리와 함께 더 나은 교육 환경을 만들어 나가는 데 동참해 주세요.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" onClick={() => navigate('/register-academy')}>학원 등록하기</Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>제휴 문의</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;