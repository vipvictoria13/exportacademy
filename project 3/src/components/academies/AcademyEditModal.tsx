import React, { useState } from 'react';
import { X, Plus, Upload, Image as ImageIcon } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { Academy } from '../../types';

interface AcademyEditModalProps {
  academy: Academy;
  onSave: (academy: Academy) => void;
  onClose: () => void;
}

const AcademyEditModal: React.FC<AcademyEditModalProps> = ({
  academy,
  onSave,
  onClose
}) => {
  const [formData, setFormData] = useState({
    name: academy.name,
    description: academy.description,
    address: academy.address,
    phone: academy.phone,
    email: academy.email,
    website: academy.website,
    founded: academy.founded.toString(),
    categories: [...academy.categories],
    features: [...academy.features],
    facilities: [...(academy.facilities || ['현대적 건물', '주차장 완비', '무료 WiFi', '냉난방 완비', '화장실', '휴게 공간'])],
    operatingHours: academy.operatingHours || '평일 09:00-22:00',
    closedDays: academy.closedDays || '일요일',
    maxStudents: academy.classInfo?.maxStudents || 8,
    timeSlots: academy.classInfo?.timeSlots?.join(', ') || '오전, 오후, 저녁반',
    individualGuidance: academy.classInfo?.individualGuidance || true,
    basicPrice: academy.tuitionInfo?.basic?.price || 150000,
    basicSessions: academy.tuitionInfo?.basic?.sessions || '주 2회',
    basicDuration: academy.tuitionInfo?.basic?.duration || '90분',
    intermediatePrice: academy.tuitionInfo?.intermediate?.price || 200000,
    intermediateSessions: academy.tuitionInfo?.intermediate?.sessions || '주 3회',
    intermediateDuration: academy.tuitionInfo?.intermediate?.duration || '120분',
    advancedPrice: academy.tuitionInfo?.advanced?.price || 300000,
    advancedSessions: academy.tuitionInfo?.advanced?.sessions || '주 4회',
    advancedDuration: academy.tuitionInfo?.advanced?.duration || '150분',
    galleryImages: [...(academy.galleryImages || [])],
    studentCapacity: academy.summaryInfo?.studentCapacity || '반당 최대 8명',
    ageGroup: academy.summaryInfo?.ageGroup || '초등학생 ~ 고등학생',
    courseDuration: academy.summaryInfo?.courseDuration || '3개월 ~ 12개월',
    subjects: academy.summaryInfo?.subjects || academy.categories.slice(0, 3).join(', '),
    purpose: academy.summaryInfo?.purpose || '실력 향상 및 진학 준비'
  });

  const [newCategory, setNewCategory] = useState('');
  const [newFeature, setNewFeature] = useState('');
  const [newFacility, setNewFacility] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(academy.imageUrl);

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

  const availableFacilities = [
    '현대적 건물', '주차장 완비', '무료 WiFi', '냉난방 완비', '화장실', '휴게 공간',
    '엘리베이터', 'CCTV 보안', '정수기', '카페테리아', '도서관', '상담실',
    '실습실', '컴퓨터실', '프로젝터', '음향 시설', '녹음실', '연습실',
    '체육관', '운동장', '수영장', '헬스장', '샤워실', '라커룸'
  ];

  const handleInputChange = (field: string, value: string) => {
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

  const addFacility = (facility: string) => {
    if (facility && !formData.facilities.includes(facility)) {
      setFormData(prev => ({
        ...prev,
        facilities: [...prev.facilities, facility]
      }));
    }
    setNewFacility('');
  };

  const removeFacility = (facility: string) => {
    setFormData(prev => ({
      ...prev,
      facilities: prev.facilities.filter(f => f !== facility)
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(academy.imageUrl);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedAcademy: Academy = {
      ...academy,
      name: formData.name,
      description: formData.description,
      address: formData.address,
      phone: formData.phone,
      email: formData.email,
      website: formData.website,
      imageUrl: imagePreview,
      founded: parseInt(formData.founded) || academy.founded,
      categories: formData.categories,
      features: formData.features,
      facilities: formData.facilities,
      operatingHours: formData.operatingHours,
      closedDays: formData.closedDays,
      classInfo: {
        maxStudents: formData.maxStudents,
        timeSlots: formData.timeSlots.split(',').map(s => s.trim()),
        individualGuidance: formData.individualGuidance
      },
      tuitionInfo: {
        basic: { price: formData.basicPrice, sessions: formData.basicSessions, duration: formData.basicDuration },
        intermediate: { price: formData.intermediatePrice, sessions: formData.intermediateSessions, duration: formData.intermediateDuration },
        advanced: { price: formData.advancedPrice, sessions: formData.advancedSessions, duration: formData.advancedDuration }
      },
      galleryImages: formData.galleryImages,
      summaryInfo: {
        studentCapacity: formData.studentCapacity,
        ageGroup: formData.ageGroup,
        courseDuration: formData.courseDuration,
        subjects: formData.subjects,
        purpose: formData.purpose
      }
    };

    onSave(updatedAcademy);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">학원 정보 수정</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Tab Navigation */}
          <div className="mb-6 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <span className="py-2 px-1 border-b-2 border-blue-500 text-blue-600 font-medium">기본 정보</span>
            </nav>
          </div>

          {/* Image Upload Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">학원 대표 이미지</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-300 transition-colors duration-200">
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Academy preview"
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                  <div className="flex gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload-edit"
                    />
                    <label htmlFor="image-upload-edit" className="flex-1">
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById('image-upload-edit')?.click();
                        }}
                      >
                        <ImageIcon size={16} className="mr-2" />
                        이미지 변경
                      </Button>
                    </label>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={removeImage}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X size={16} className="mr-2" />
                      원래 이미지로 복원
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 mb-2">새 이미지를 업로드하세요</p>
                  <p className="text-sm text-gray-500 mb-4">JPG, PNG 파일만 가능</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload-edit"
                  />
                  <label htmlFor="image-upload-edit">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('image-upload-edit')?.click();
                      }}
                    >
                      이미지 선택
                    </Button>
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <h3 className="text-lg font-semibold text-gray-900 mb-4">연락처 정보</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                학원명 *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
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
                className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                주소 *
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                전화번호 *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                이메일 *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                웹사이트
              </label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                설립년도
              </label>
              <input
                type="number"
                min="1900"
                max="2025"
                value={formData.founded}
                onChange={(e) => handleInputChange('founded', e.target.value)}
                className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
              />
            </div>
          </div>

          {/* 학원 운영 정보 */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">학원 운영 정보</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  운영 시간
                </label>
                <input
                  type="text"
                  value={formData.operatingHours}
                  onChange={(e) => handleInputChange('operatingHours', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="평일 09:00-22:00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  휴무일
                </label>
                <input
                  type="text"
                  value={formData.closedDays}
                  onChange={(e) => handleInputChange('closedDays', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="일요일"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  반당 최대 학생 수
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={formData.maxStudents}
                  onChange={(e) => handleInputChange('maxStudents', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          {/* 학원요약 정보 */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">학원요약 정보</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  수강 인원
                </label>
                <input
                  type="text"
                  value={formData.studentCapacity}
                  onChange={(e) => handleInputChange('studentCapacity', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="반당 최대 8명"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  수강 연령층
                </label>
                <input
                  type="text"
                  value={formData.ageGroup}
                  onChange={(e) => handleInputChange('ageGroup', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="초등학생 ~ 고등학생"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  수강 기간
                </label>
                <input
                  type="text"
                  value={formData.courseDuration}
                  onChange={(e) => handleInputChange('courseDuration', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="3개월 ~ 12개월"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  수강 과목
                </label>
                <input
                  type="text"
                  value={formData.subjects}
                  onChange={(e) => handleInputChange('subjects', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="미술, 음악, 과학"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  수강 목적
                </label>
                <input
                  type="text"
                  value={formData.purpose}
                  onChange={(e) => handleInputChange('purpose', e.target.value)}
                  className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="실력 향상 및 진학 준비"
                />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              교육 분야 (카테고리) *
            </label>
            
            <div className="mb-4">
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="flex-1 p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="새 카테고리 입력"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCategory(newCategory))}
                />
                <Button 
                  type="button" 
                  onClick={() => addCategory(newCategory)}
                  disabled={!newCategory}
                  className="bg-blue-500 hover:bg-blue-600"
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
                        ? 'bg-blue-100 border-blue-300 text-blue-700 cursor-not-allowed'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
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
                <Badge key={category} color="primary" className="flex items-center">
                  {category}
                  <button
                    type="button"
                    onClick={() => removeCategory(category)}
                    className="ml-2 hover:text-red-600"
                  >
                    <X size={14} />
                  </button>
                </Badge>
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
                  className="flex-1 p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="새 특징 입력"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature(newFeature))}
                />
                <Button 
                  type="button" 
                  onClick={() => addFeature(newFeature)}
                  disabled={!newFeature}
                  className="bg-blue-500 hover:bg-blue-600"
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

          {/* Facilities */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              시설 및 편의사항
            </label>
            
            <div className="mb-4">
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newFacility}
                  onChange={(e) => setNewFacility(e.target.value)}
                  className="flex-1 p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                  placeholder="새 시설 입력"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFacility(newFacility))}
                />
                <Button 
                  type="button" 
                  onClick={() => addFacility(newFacility)}
                  disabled={!newFacility}
                  className="bg-blue-500 hover:bg-blue-600"
                >
                  <Plus size={16} />
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {availableFacilities.map((facility) => (
                  <button
                    key={facility}
                    type="button"
                    onClick={() => addFacility(facility)}
                    className={`px-3 py-1 rounded-full text-sm border transition-colors duration-200 ${
                      formData.facilities.includes(facility)
                        ? 'bg-blue-100 border-blue-300 text-blue-700 cursor-not-allowed'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                    disabled={formData.facilities.includes(facility)}
                  >
                    {facility}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.facilities.map((facility) => (
                <Badge key={facility} color="primary" className="flex items-center">
                  {facility}
                  <button
                    type="button"
                    onClick={() => removeFacility(facility)}
                    className="ml-2 hover:text-red-600"
                  >
                    <X size={14} />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          {/* 수업료 정보 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">수업료 정보</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-green-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">기초 과정 (월)</label>
                  <input
                    type="number"
                    value={formData.basicPrice}
                    onChange={(e) => handleInputChange('basicPrice', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="150000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">수업 횟수</label>
                  <input
                    type="text"
                    value={formData.basicSessions}
                    onChange={(e) => handleInputChange('basicSessions', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="주 2회"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">수업 시간</label>
                  <input
                    type="text"
                    value={formData.basicDuration}
                    onChange={(e) => handleInputChange('basicDuration', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="90분"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-blue-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">중급 과정 (월)</label>
                  <input
                    type="number"
                    value={formData.intermediatePrice}
                    onChange={(e) => handleInputChange('intermediatePrice', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="200000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">수업 횟수</label>
                  <input
                    type="text"
                    value={formData.intermediateSessions}
                    onChange={(e) => handleInputChange('intermediateSessions', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="주 3회"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">수업 시간</label>
                  <input
                    type="text"
                    value={formData.intermediateDuration}
                    onChange={(e) => handleInputChange('intermediateDuration', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="120분"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-purple-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">고급 과정 (월)</label>
                  <input
                    type="number"
                    value={formData.advancedPrice}
                    onChange={(e) => handleInputChange('advancedPrice', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="300000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">수업 횟수</label>
                  <input
                    type="text"
                    value={formData.advancedSessions}
                    onChange={(e) => handleInputChange('advancedSessions', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="주 4회"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">수업 시간</label>
                  <input
                    type="text"
                    value={formData.advancedDuration}
                    onChange={(e) => handleInputChange('advancedDuration', e.target.value)}
                    className="w-full p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                    placeholder="150분"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={onClose}>
              취소
            </Button>
            <Button type="submit" className="bg-blue-500 hover:bg-blue-600">
              저장
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AcademyEditModal;