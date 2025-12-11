import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, Plus, MapPin, Phone, Mail, Globe, Building } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { addNewAcademy } from '../data/mockData';
import { Academy } from '../types';
import { useAuth } from '../components/auth/AuthContext';

interface AcademyFormData {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  founded: string;
  categories: string[];
  features: string[];
  images: File[];
}

const AcademyRegistrationPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Function to get colorful button styles for categories
  const getCategoryButtonStyle = (category: string) => {
    const categoryStyles: { [key: string]: string } = {
      '미술': 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 hover:border-blue-300',
      '음악': 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100 hover:border-purple-300',
      '과학': 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100 hover:border-green-300',
      '언어': 'bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100 hover:border-yellow-300',
      '요리': 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100 hover:border-red-300',
      '스포츠': 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100 hover:border-indigo-300',
      '수학': 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100 hover:border-cyan-300',
      '영어': 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300',
      '코딩': 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300',
      '디자인': 'bg-pink-50 border-pink-200 text-pink-700 hover:bg-pink-100 hover:border-pink-300',
      '공연예술': 'bg-violet-50 border-violet-200 text-violet-700 hover:bg-violet-100 hover:border-violet-300',
      '입시': 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100 hover:border-orange-300',
      'SAT/ACT': 'bg-teal-50 border-teal-200 text-teal-700 hover:bg-teal-100 hover:border-teal-300',
      '아이비리그': 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 hover:border-amber-300',
      '해외진학': 'bg-lime-50 border-lime-200 text-lime-700 hover:bg-lime-100 hover:border-lime-300',
      '국제학교': 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100 hover:border-sky-300',
      '특목고': 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100 hover:border-rose-300',
      '자사고': 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700 hover:bg-fuchsia-100 hover:border-fuchsia-300'
    };
    
    return categoryStyles[category] || 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300';
  };
  
  // Function to get selected category badge styles
  const getSelectedCategoryStyle = (category: string) => {
    const selectedStyles: { [key: string]: string } = {
      '미술': 'bg-blue-100 text-blue-800 border border-blue-200',
      '음악': 'bg-purple-100 text-purple-800 border border-purple-200',
      '과학': 'bg-green-100 text-green-800 border border-green-200',
      '언어': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      '요리': 'bg-red-100 text-red-800 border border-red-200',
      '스포츠': 'bg-indigo-100 text-indigo-800 border border-indigo-200',
      '수학': 'bg-cyan-100 text-cyan-800 border border-cyan-200',
      '영어': 'bg-emerald-100 text-emerald-800 border border-emerald-200',
      '코딩': 'bg-slate-100 text-slate-800 border border-slate-200',
      '디자인': 'bg-pink-100 text-pink-800 border border-pink-200',
      '공연예술': 'bg-violet-100 text-violet-800 border border-violet-200',
      '입시': 'bg-orange-100 text-orange-800 border border-orange-200',
      'SAT/ACT': 'bg-teal-100 text-teal-800 border border-teal-200',
      '아이비리그': 'bg-amber-100 text-amber-800 border border-amber-200',
      '해외진학': 'bg-lime-100 text-lime-800 border border-lime-200',
      '국제학교': 'bg-sky-100 text-sky-800 border border-sky-200',
      '특목고': 'bg-rose-100 text-rose-800 border border-rose-200',
      '자사고': 'bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-200'
    };
    
    return selectedStyles[category] || 'bg-gray-100 text-gray-800 border border-gray-200';
  };
  
  const [formData, setFormData] = useState<AcademyFormData>({
    name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    founded: '',
    categories: [],
    features: [],
    images: []
  });

  const [newCategory, setNewCategory] = useState('');
  const [newFeature, setNewFeature] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableCategories = [
    '미술', '음악', '과학', '언어', '요리', '스포츠', '수학', '영어', 
    '코딩', '디자인', '공연예술', '입시', 'SAT/ACT', '아이비리그', 
    '해외진학', '국제학교', '특목고', '자사고'
  ];

  const availableFeatures = [
    '전문 강사진', '소규모 강의', '최신 시설', '포트폴리오 지원',
    '1:1 레슨', '정기 공연', '최신 악기', '오디션 준비',
    '실험 위주의 학습', '국제 대회 참가', '연구 프로젝트', '대학 연계 프로그램',
    '원어민 강사', '문화 교류 프로그램', '시험 대비 과정', '취업 연계',
    '개인별 맞춤 프로그램', '대회 준비 지원', '해외 교환 프로그램', '장학금 지원'
  ];

  const handleInputChange = (field: keyof AcademyFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addCategory = (category: string) => {
    if (category && !formData.categories.includes(category)) {
      setFormData(prev => ({
        ...prev,
        categories: [...prev.categories, category]
      }));
    }
    setNewCategory('');
  };

  const removeCategory = (category: string) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.filter(c => c !== category)
    }));
  };

  const addFeature = (feature: string) => {
    if (feature && !formData.features.includes(feature)) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, feature]
      }));
    }
    setNewFeature('');
  };

  const removeFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature)
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files].slice(0, 5) // Max 5 images
    }));
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      const imageUrl = formData.images.length > 0
        ? URL.createObjectURL(formData.images[0])
        : "https://images.pexels.com/photos/256520/pexels-photo-256520.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";

      const academyData: Omit<Academy, 'id'> = {
        name: formData.name,
        description: formData.description,
        address: formData.address,
        phone: formData.phone,
        email: formData.email,
        website: formData.website || '',
        imageUrl: imageUrl,
        founded: parseInt(formData.founded) || new Date().getFullYear(),
        rating: 4.5,
        categories: formData.categories,
        features: formData.features,
        coordinates: {
          lat: 37.5665 + (Math.random() - 0.5) * 0.1,
          lng: 126.9780 + (Math.random() - 0.5) * 0.1
        }
      };
      
      // Add the academy immediately to the list
      const newAcademy = addNewAcademy(academyData, user?.id);
      
      // Dispatch custom event to notify other components
      window.dispatchEvent(new CustomEvent('academiesUpdated'));
      
      // Simulate a brief loading time
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      alert('🎉 학원이 성공적으로 등록되었습니다! 지금 바로 학원 찾기 페이지에서 확인하실 수 있습니다.');
      
      // Redirect to academies page to show the new listing
      navigate('/academies');
      
    } catch (error) {
      console.error('Error registering academy:', error);
      alert('등록 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <div className="bg-green-600 text-white py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">무료 학원 등록</h1>
            <p className="text-xl opacity-90">
              한국교육연맹에 여러분의 학원을 무료로 등록하고 즉시 더 많은 학생들과 만나보세요!
            </p>
            <div className="mt-4 flex items-center space-x-4">
              <div className="flex items-center">
                <span className="text-green-200 mr-2">✓</span>
                <span>100% 무료</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-200 mr-2">✓</span>
                <span>즉시 등록</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 text-xl">🚀</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">즉시 노출</h3>
              <p className="text-gray-600 text-sm">등록 즉시 학원 찾기 페이지에 표시됩니다</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 text-xl">💰</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">완전 무료</h3>
              <p className="text-gray-600 text-sm">등록비, 월 사용료 등 어떤 비용도 없습니다</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-purple-600 text-xl">👥</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">더 많은 학생</h3>
              <p className="text-gray-600 text-sm">전국의 학생들이 여러분의 학원을 찾을 수 있습니다</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Free Registration Notice */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-green-600 text-2xl">🎉</span>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-green-800">무료 즉시 등록 서비스</h3>
              <p className="text-green-700">
                정보를 입력하시면 바로 학원 찾기 페이지에 등록됩니다!
            </p>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep >= step 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step}
                </div>
                <span className={`ml-2 font-medium ${
                  currentStep >= step ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {step === 1 && '기본 정보'}
                  {step === 2 && '카테고리 & 특징'}
                  {step === 3 && '이미지 & 완료'}
                </span>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-4 ${
                    currentStep > step ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">기본 정보</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    학원명 *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="학원 이름을 입력하세요"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    학원 소개 *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="학원에 대한 상세한 설명을 입력하세요"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin size={16} className="inline mr-1" />
                    주소 *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="학원 주소를 입력하세요"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone size={16} className="inline mr-1" />
                    전화번호 *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="02-123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail size={16} className="inline mr-1" />
                    이메일 *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="info@academy.kr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Globe size={16} className="inline mr-1" />
                    웹사이트
                  </label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="https://academy.kr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Building size={16} className="inline mr-1" />
                    설립년도
                  </label>
                  <input
                    type="number"
                    min="1900"
                    max="2025"
                    value={formData.founded}
                    onChange={(e) => handleInputChange('founded', e.target.value)}
                    className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="2020"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <Button onClick={nextStep} type="button" className="bg-green-500 hover:bg-green-600">
                  다음 단계
                </Button>
              </div>
            </Card>
          )}

          {/* Step 2: Categories & Features */}
          {currentStep === 2 && (
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">카테고리 & 특징</h2>
              
              {/* Categories */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  교육 분야 (카테고리) *
                </label>
                
                <div className="mb-4">
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="flex-1 p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                      placeholder="새 카테고리 입력"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCategory(newCategory))}
                    />
                    <Button 
                      type="button" 
                      onClick={() => addCategory(newCategory)}
                      disabled={!newCategory}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      <Plus size={16} />
                    </Button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {availableCategories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => addCategory(category)}
                        className={`px-3 py-1 rounded-full text-sm border transition-colors duration-200 ${
                          formData.categories.includes(category)
                            ? 'bg-green-100 border-green-300 text-green-700 cursor-not-allowed'
                            : getCategoryButtonStyle(category)
                        }`}
                        disabled={formData.categories.includes(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {formData.categories.map((category) => (
                    <div key={category} className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getSelectedCategoryStyle(category)}`}>
                      {category}
                      <button
                        type="button"
                        onClick={() => removeCategory(category)}
                        className="ml-2 hover:text-red-600 transition-colors duration-200"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  주요 특징
                </label>
                
                <div className="mb-4">
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newFeature}
                      onChange={(e) => setNewFeature(e.target.value)}
                      className="flex-1 p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                      placeholder="새 특징 입력"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature(newFeature))}
                    />
                    <Button 
                      type="button" 
                      onClick={() => addFeature(newFeature)}
                      disabled={!newFeature}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      <Plus size={16} />
                    </Button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {availableFeatures.map((feature) => (
                      <button
                        key={feature}
                        type="button"
                        onClick={() => addFeature(feature)}
                        className={`px-3 py-1 rounded-full text-sm border transition-colors duration-200 ${
                          formData.features.includes(feature)
                            ? 'bg-secondary-100 border-secondary-300 text-secondary-700 cursor-not-allowed'
                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                        disabled={formData.features.includes(feature)}
                      >
                        {feature}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {formData.features.map((feature) => (
                    <Badge key={feature} color="secondary" className="flex items-center">
                      {feature}
                      <button
                        type="button"
                        onClick={() => removeFeature(feature)}
                        className="ml-2 hover:text-red-600"
                      >
                        <X size={14} />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={prevStep} type="button">
                  이전 단계
                </Button>
                <Button onClick={nextStep} type="button" className="bg-green-500 hover:bg-green-600">
                  다음 단계
                </Button>
              </div>
            </Card>
          )}

          {/* Step 3: Images & Submit */}
          {currentStep === 3 && (
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">이미지 업로드 & 완료</h2>
              
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  학원 이미지 (최대 5개, 선택사항)
                </label>
                
                <div
                  className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-300 transition-colors duration-200 cursor-pointer"
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
                    if (files.length > 0) {
                      setFormData(prev => ({
                        ...prev,
                        images: [...prev.images, ...files].slice(0, 5)
                      }));
                    }
                  }}
                  onClick={() => document.getElementById('image-upload')?.click()}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 mb-2">이미지를 드래그하거나 클릭하여 업로드하세요</p>
                  <p className="text-sm text-gray-500 mb-4">JPG, PNG 파일만 가능 (최대 5MB) - 이미지가 없어도 등록 가능합니다</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <div onClick={(e) => e.stopPropagation()}>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        document.getElementById('image-upload')?.click();
                      }}
                    >
                      이미지 선택
                    </Button>
                  </div>
                </div>

                {formData.images.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors duration-200"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Summary */}
              <div className="bg-green-50 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">등록 정보 요약</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">학원명:</span> {formData.name}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">주소:</span> {formData.address}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">전화번호:</span> {formData.phone}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">이메일:</span> {formData.email}
                  </div>
                  <div className="md:col-span-2">
                    <span className="font-medium text-gray-700">카테고리:</span> {formData.categories.join(', ')}
                  </div>
                  <div className="md:col-span-2">
                    <span className="font-medium text-gray-700">특징:</span> {formData.features.join(', ')}
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-100 rounded-md">
                  <p className="text-green-800 text-sm font-medium">
                    ✅ 등록 즉시 학원 찾기 페이지에 표시됩니다!
                  </p>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={prevStep} type="button">
                  이전 단계
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400"
                >
                  {isSubmitting ? '등록 중...' : '🚀 즉시 등록하기'}
                </Button>
              </div>
            </Card>
          )}
        </form>
      </div>
    </div>
  );
};

export default AcademyRegistrationPage;