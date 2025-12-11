import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/ui/Button';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('문의가 성공적으로 전송되었습니다! 빠른 시일 내에 답변드리겠습니다.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">문의하기</h1>
            <p className="text-xl opacity-90">
              질문이나 제안 사항이 있으신가요? 언제든지 연락해 주세요.
            </p>
          </div>
        </div>
      </div>
      
      {/* Contact Form & Info */}
      <div className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">메시지 보내기</h2>
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      이름
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                      placeholder="이름을 입력하세요"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      이메일
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                      placeholder="이메일 주소를 입력하세요"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    제목
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                    placeholder="문의 제목을 입력하세요"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    메시지
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                    placeholder="메시지를 입력하세요"
                  ></textarea>
                </div>

                <Button type="submit" size="lg">보내기</Button>
              </form>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">연락처 정보</h2>
              
              <div className="space-y-8">
                <div className="flex">
                  <MapPin size={24} className="text-primary-600 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">주소</h3>
                    <p className="text-gray-600">
                      서울시 강남구 테헤란로 123, 4층<br />
                      우편번호 06234
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <Phone size={24} className="text-primary-600 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">전화</h3>
                    <p className="text-gray-600">02-123-4567</p>
                  </div>
                </div>
                
                <div className="flex">
                  <Mail size={24} className="text-primary-600 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">이메일</h3>
                    <p className="text-gray-600">info@koreaedu.kr</p>
                  </div>
                </div>
                
                <div className="flex">
                  <Clock size={24} className="text-primary-600 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">운영 시간</h3>
                    <p className="text-gray-600">
                      월요일 - 금요일: 오전 9시 - 오후 6시<br />
                      토요일: 오전 10시 - 오후 2시<br />
                      일요일: 휴무
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">찾아오시는 길</h3>
                <div className="rounded-lg overflow-hidden h-64 bg-gray-100">
                  <img 
                    src="https://images.pexels.com/photos/2422588/pexels-photo-2422588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="지도" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <div className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">자주 묻는 질문</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              문의하기 전에 자주 묻는 질문을 확인해 보세요.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">학원 등록은 어떻게 하나요?</h3>
              <p className="text-gray-600">
                학원 등록은 웹사이트의 '학원 등록하기' 버튼을 통해 진행할 수 있습니다. 기본 정보를 입력하면 담당자가 검토 후 연락드립니다.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">학원 정보 수정은 어떻게 하나요?</h3>
              <p className="text-gray-600">
                학원 계정으로 로그인 후 '내 학원 관리' 페이지에서 정보를 수정할 수 있습니다. 변경 사항은 검토 후 반영됩니다.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">학생으로 가입하려면 어떻게 해야 하나요?</h3>
              <p className="text-gray-600">
                상단 메뉴의 '로그인' 버튼을 클릭한 후 '회원가입'을 선택하여 학생 계정을 만들 수 있습니다.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">제휴 및 협력은 어떻게 문의하나요?</h3>
              <p className="text-gray-600">
                제휴 및 협력 문의는 이메일(partnership@koreaedu.kr)이나 위 문의 양식을 통해 보내주시면 담당자가 검토 후 연락드립니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;