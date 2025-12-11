import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Calendar, Star, ArrowLeft, ExternalLink, Edit, Save, X, Plus, Award } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Rating from '../ui/Rating';
import ReviewSection from './ReviewSection';
import { getAcademies, updateAcademy } from '../../data/mockData';
import { Academy } from '../../types';
import { useAuth } from '../auth/AuthContext';

const AcademyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [academy, setAcademy] = useState<Academy | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'intro' | 'curriculum'>('intro');
  const [isEditingSummary, setIsEditingSummary] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [isEditingFacilities, setIsEditingFacilities] = useState(false);
  const [isEditingClassInfo, setIsEditingClassInfo] = useState(false);
  const [isEditingAchievements, setIsEditingAchievements] = useState(false);
  const [editedAchievements, setEditedAchievements] = useState(academy?.achievements || '');
  const [isEditingCategories, setIsEditingCategories] = useState(false);
  const [isEditingFeatures, setIsEditingFeatures] = useState(false);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);
  const [summaryData, setSummaryData] = useState({
    studentCapacity: '',
    ageGroup: '',
    courseDuration: '',
    subjects: '',
    purpose: ''
  });
  const [descriptionData, setDescriptionData] = useState('');
  const [facilitiesData, setFacilitiesData] = useState<string[]>([]);
  const [classInfoData, setClassInfoData] = useState({
    operatingHours: '',
    closedDays: '',
    maxStudents: 8,
    timeSlots: '',
    individualGuidance: true,
    basicPrice: 150000,
    basicSessions: '주 2회',
    basicDuration: '90분',
    intermediatePrice: 200000,
    intermediateSessions: '주 3회',
    intermediateDuration: '120분',
    advancedPrice: 300000,
    advancedSessions: '주 4회',
    advancedDuration: '150분'
  });
  const [categoriesData, setCategoriesData] = useState<string[]>([]);
  const [featuresData, setFeaturesData] = useState<string[]>([]);
  const [contactData, setContactData] = useState({
    phone: '',
    email: '',
    website: ''
  });
  const [editedAcademy, setEditedAcademy] = useState<Academy | null>(null);
  const [newCategory, setNewCategory] = useState('');
  const [newFeature, setNewFeature] = useState('');
  const [newFacility, setNewFacility] = useState('');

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

  useEffect(() => {
    const loadAcademy = () => {
      const academies = getAcademies();
      const foundAcademy = academies.find(a => a.id === id);
      setAcademy(foundAcademy || null);
      if (foundAcademy) {
        setEditedAcademy(foundAcademy);
        setSummaryData({
          studentCapacity: foundAcademy.summaryInfo?.studentCapacity || '반당 최대 8명',
          ageGroup: foundAcademy.summaryInfo?.ageGroup || '초등학생 ~ 고등학생',
          courseDuration: foundAcademy.summaryInfo?.courseDuration || '3개월 ~ 12개월',
          subjects: foundAcademy.summaryInfo?.subjects || foundAcademy.categories.slice(0, 3).join(', '),
          purpose: foundAcademy.summaryInfo?.purpose || '실력 향상 및 진학 준비'
        });
        setDescriptionData(foundAcademy.description);
        setFacilitiesData(foundAcademy.facilities || ['현대적 건물', '주차장 완비', '무료 WiFi', '냉난방 완비', '화장실', '휴게 공간']);
        setClassInfoData({
          operatingHours: foundAcademy.operatingHours || '평일 09:00-22:00',
          closedDays: foundAcademy.closedDays || '일요일',
          maxStudents: foundAcademy.classInfo?.maxStudents || 8,
          timeSlots: foundAcademy.classInfo?.timeSlots?.join(', ') || '오전, 오후, 저녁반',
          individualGuidance: foundAcademy.classInfo?.individualGuidance || true,
          basicPrice: foundAcademy.tuitionInfo?.basic?.price || 150000,
          basicSessions: foundAcademy.tuitionInfo?.basic?.sessions || '주 2회',
          basicDuration: foundAcademy.tuitionInfo?.basic?.duration || '90분',
          intermediatePrice: foundAcademy.tuitionInfo?.intermediate?.price || 200000,
          intermediateSessions: foundAcademy.tuitionInfo?.intermediate?.sessions || '주 3회',
          intermediateDuration: foundAcademy.tuitionInfo?.intermediate?.duration || '120분',
          advancedPrice: foundAcademy.tuitionInfo?.advanced?.price || 300000,
          advancedSessions: foundAcademy.tuitionInfo?.advanced?.sessions || '주 4회',
          advancedDuration: foundAcademy.tuitionInfo?.advanced?.duration || '150분'
        });
        setCategoriesData([...foundAcademy.categories]);
        setFeaturesData([...foundAcademy.features]);
        setContactData({
          phone: foundAcademy.phone,
          email: foundAcademy.email,
          website: foundAcademy.website
        });
      }
      setIsLoading(false);
    };

    loadAcademy();

    // Listen for academy updates
    const handleAcademiesUpdate = () => {
      loadAcademy();
    };

    window.addEventListener('academiesUpdated', handleAcademiesUpdate);

    return () => {
      window.removeEventListener('academiesUpdated', handleAcademiesUpdate);
    };
  }, [id]);

  const canEdit = user && academy && (user.userType === 'admin' || academy.ownerId === user.id);

  const handleSave = (section: string) => {
    if (!academy || !editedAcademy) return;
    
    let updatedAcademy: Academy = { ...academy };
    
    switch (section) {
      case 'location':
        updatedAcademy = {
          ...academy,
          address: editedAcademy.address
        };
        setEditingLocation(false);
        break;
      case 'classInfo':
        setIsEditingClassInfo(false);
        break;
      case 'categories':
        setIsEditingCategories(false);
        break;
      default:
        return;
    }
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleSaveSummary = () => {
    if (!academy) return;
    
    const updatedAcademy: Academy = {
      ...academy,
      summaryInfo: {
        studentCapacity: summaryData.studentCapacity,
        ageGroup: summaryData.ageGroup,
        courseDuration: summaryData.courseDuration,
        subjects: summaryData.subjects,
        purpose: summaryData.purpose
      }
    };
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    setIsEditingSummary(false);
    
    // Trigger update event
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleCancelEdit = () => {
    if (academy) {
      setSummaryData({
        studentCapacity: academy.summaryInfo?.studentCapacity || '반당 최대 8명',
        ageGroup: academy.summaryInfo?.ageGroup || '초등학생 ~ 고등학생',
        courseDuration: academy.summaryInfo?.courseDuration || '3개월 ~ 12개월',
        subjects: academy.summaryInfo?.subjects || academy.categories.slice(0, 3).join(', '),
        purpose: academy.summaryInfo?.purpose || '실력 향상 및 진학 준비'
      });
    }
    setIsEditingSummary(false);
  };

  const handleSaveDescription = () => {
    if (!academy) return;
    
    const updatedAcademy: Academy = {
      ...academy,
      description: descriptionData
    };
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    setIsEditingDescription(false);
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleCancelDescription = () => {
    if (academy) {
      setDescriptionData(academy.description);
    }
    setIsEditingDescription(false);
  };

  const handleSaveFacilities = () => {
    if (!academy) return;
    
    const updatedAcademy: Academy = {
      ...academy,
      facilities: facilitiesData
    };
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    setIsEditingFacilities(false);
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleCancelFacilities = () => {
    if (academy) {
      setFacilitiesData(academy.facilities || ['현대적 건물', '주차장 완비', '무료 WiFi', '냉난방 완비', '화장실', '휴게 공간']);
    }
    setIsEditingFacilities(false);
  };

  const addFacility = (facility: string) => {
    if (facility && !facilitiesData.includes(facility)) {
      setFacilitiesData(prev => [...prev, facility]);
    }
    setNewFacility('');
  };

  const removeFacility = (facility: string) => {
    setFacilitiesData(prev => prev.filter(f => f !== facility));
  };

  const handleSaveClassInfo = () => {
    if (!academy) return;
    
    const updatedAcademy: Academy = {
      ...academy,
      operatingHours: classInfoData.operatingHours,
      closedDays: classInfoData.closedDays,
      classInfo: {
        maxStudents: classInfoData.maxStudents,
        timeSlots: classInfoData.timeSlots.split(',').map(s => s.trim()),
        individualGuidance: classInfoData.individualGuidance
      },
      tuitionInfo: {
        basic: { price: classInfoData.basicPrice, sessions: classInfoData.basicSessions, duration: classInfoData.basicDuration },
        intermediate: { price: classInfoData.intermediatePrice, sessions: classInfoData.intermediateSessions, duration: classInfoData.intermediateDuration },
        advanced: { price: classInfoData.advancedPrice, sessions: classInfoData.advancedSessions, duration: classInfoData.advancedDuration }
      }
    };
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    setIsEditingClassInfo(false);
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleCancelClassInfo = () => {
    if (academy) {
      setClassInfoData({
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
        advancedDuration: academy.tuitionInfo?.advanced?.duration || '150분'
      });
    }
    setIsEditingClassInfo(false);
  };

  const handleSaveAchievements = () => {
    if (academy) {
      const updatedAcademy = {
        ...academy,
        achievements: editedAchievements
      };
      updateAcademy(updatedAcademy);
      setIsEditingAchievements(false);
    }
  };

  const handleSaveCategories = () => {
    if (!academy) return;
    
    const updatedAcademy: Academy = {
      ...academy,
      categories: categoriesData
    };
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    setIsEditingCategories(false);
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleCancelCategories = () => {
    if (academy) {
      setCategoriesData([...academy.categories]);
    }
    setIsEditingCategories(false);
  };

  const addCategory = (category: string) => {
    if (category && !categoriesData.includes(category)) {
      setCategoriesData(prev => [...prev, category]);
    }
    setNewCategory('');
  };

  const removeCategory = (category: string) => {
    setCategoriesData(prev => prev.filter(c => c !== category));
  };

  const handleSaveFeatures = () => {
    if (!academy) return;
    
    const updatedAcademy: Academy = {
      ...academy,
      features: featuresData
    };
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    setIsEditingFeatures(false);
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleCancelFeatures = () => {
    if (academy) {
      setFeaturesData([...academy.features]);
    }
    setIsEditingFeatures(false);
  };

  const addFeature = (feature: string) => {
    if (feature && !featuresData.includes(feature)) {
      setFeaturesData(prev => [...prev, feature]);
    }
    setNewFeature('');
  };

  const removeFeature = (feature: string) => {
    setFeaturesData(prev => prev.filter(f => f !== feature));
  };

  const handleSaveContact = () => {
    if (!academy) return;
    
    const updatedAcademy: Academy = {
      ...academy,
      phone: contactData.phone,
      email: contactData.email,
      website: contactData.website
    };
    
    updateAcademy(updatedAcademy);
    setAcademy(updatedAcademy);
    setIsEditingContact(false);
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
  };

  const handleCancelContact = () => {
    if (academy) {
      setContactData({
        phone: academy.phone,
        email: academy.email,
        website: academy.website
      });
    }
    setIsEditingContact(false);
  };

  // Function to get colorful category styles
  const getCategoryStyle = (category: string) => {
    const categoryStyles: { [key: string]: string } = {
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
    
    return categoryStyles[category] || 'bg-gray-100 text-gray-800 border border-gray-200';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
          <p className="mt-4 text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (!academy) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">학원을 찾을 수 없습니다</h1>
          <Button onClick={() => navigate('/academies')}>
            목록으로 돌아가기
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container-custom py-16">
          <div className="flex items-center mb-6">
            <Button
              variant="outline"
              onClick={() => navigate('/academies')}
              className="mr-4 text-white border-white hover:bg-white hover:text-primary-600"
            >
              <ArrowLeft size={20} className="mr-2" />
              목록으로
            </Button>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-4">{academy.name}</h1>
              <p className="text-xl text-white/90 mb-6">{academy.description}</p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Rating value={academy.rating} readonly />
                  <span className="text-white/90">({academy.rating}점)</span>
                </div>
                <div className="flex items-center text-white/90">
                  <MapPin size={16} className="mr-2" />
                  <span>{academy.address}</span>
                </div>
              </div>

              {/* Reviews and Achievements Mini Section */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Reviews Summary */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                      <Star className="text-amber-400 mr-2" size={16} />
                      학부모 리뷰
                    </h4>
                    {/* academyReviews.length > 0 ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                size={14}
                                className={`${
                                  star <= Math.round(averageRating)
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {averageRating.toFixed(1)}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({academyReviews.length}개 리뷰)
                          </span>
                        </div>
                        <div className="text-xs text-gray-600">
                          <div className="flex justify-between">
                            <span>교육품질:</span>
                            <span>{averageTeachingQuality.toFixed(1)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>시설:</span>
                            <span>{averageFacilities.toFixed(1)}</span>
                          </div>
                        </div>
                        {academyReviews.length > 0 && (
                          <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                            <p className="text-gray-600 line-clamp-2">
                              "{academyReviews[0].content}"
                            </p>
                            <p className="text-gray-500 mt-1">- {academyReviews[0].userName}</p>
                          </div>
                        )}
                      </div>
                    ) : ( */}
                      <p className="text-xs text-gray-500">아직 리뷰가 없습니다</p>
                    {/* ) */}
                  </div>

                  {/* Achievements Summary */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-gray-900 flex items-center">
                        <Award className="text-blue-500 mr-2" size={16} />
                        주요 성과
                      </h4>
                      {(user?.userType === 'admin' || academy.ownerId === user?.id) && (
                        <button
                          onClick={() => setIsEditingAchievements(!isEditingAchievements)}
                          className="text-xs text-blue-600 hover:text-blue-700 transition-colors duration-200"
                        >
                          {isEditingAchievements ? '취소' : '수정'}
                        </button>
                      )}
                    </div>
                    
                    {isEditingAchievements ? (
                      <div className="space-y-2">
                        <textarea
                          value={editedAchievements}
                          onChange={(e) => setEditedAchievements(e.target.value)}
                          className="w-full p-2 text-xs rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                          rows={4}
                          placeholder="주요 성과를 입력하세요&#10;예시:&#10;• 2020년 - 서울시 우수 교육기관 선정&#10;• 2021년 - 전국 대회 최우수상 수상&#10;• 2022년 - 명문대 합격률 95% 달성"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={handleSaveAchievements}
                            className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-200"
                          >
                            저장
                          </button>
                          <button
                            onClick={() => {
                              setIsEditingAchievements(false);
                              setEditedAchievements(academy.achievements || '');
                            }}
                            className="px-2 py-1 text-xs bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors duration-200"
                          >
                            취소
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        {academy.achievements ? (
                          <div className="space-y-1">
                            {academy.achievements.split('\n').filter(line => line.trim()).slice(0, 3).map((achievement, index) => (
                              <div key={index} className="flex items-start text-xs text-gray-600">
                                <Award size={12} className="text-blue-500 mr-1 mt-0.5 flex-shrink-0" />
                                <span className="line-clamp-1">{achievement.replace(/^[•\-\*]\s*/, '')}</span>
                              </div>
                            ))}
                            {academy.achievements.split('\n').filter(line => line.trim()).length > 3 && (
                              <p className="text-xs text-gray-500 mt-1">
                                +{academy.achievements.split('\n').filter(line => line.trim()).length - 3}개 더
                              </p>
                            )}
                          </div>
                        ) : (
                          <p className="text-xs text-gray-500">
                            {(user?.userType === 'admin' || academy.ownerId === user?.id) 
                              ? '성과를 추가해보세요' 
                              : '등록된 성과가 없습니다'
                            }
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-8">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('intro')}
                  className={`py-3 px-4 border-b-2 font-medium text-lg transition-colors duration-200 ${
                    activeTab === 'intro'
                      ? 'border-primary-500 text-primary-600 bg-primary-50 rounded-t-lg'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:bg-gray-50 rounded-t-lg'
                  }`}
                >
                  📚 학원소개
                </button>
                <button
                  onClick={() => setActiveTab('curriculum')}
                  className={`py-3 px-4 border-b-2 font-medium text-lg transition-colors duration-200 ${
                    activeTab === 'curriculum'
                      ? 'border-primary-500 text-primary-600 bg-primary-50 rounded-t-lg'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:bg-gray-50 rounded-t-lg'
                  }`}
                >
                  🎯 커리큘럼
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'intro' && (
              <Card className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">학원 소개</h2>
                  {canEdit && !isEditingDescription && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditingDescription(true)}
                      className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                    >
                      <Edit size={16} className="mr-1" />
                      수정
                    </Button>
                  )}
                  {canEdit && isEditingDescription && (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSaveDescription}
                        className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                      >
                        <Save size={16} className="mr-1" />
                        저장
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancelDescription}
                        className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                      >
                        <X size={16} className="mr-1" />
                        취소
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="prose max-w-none mb-8">
                  {isEditingDescription ? (
                    <textarea
                      rows={4}
                      value={descriptionData}
                      onChange={(e) => setDescriptionData(e.target.value)}
                      className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 text-lg"
                      placeholder="학원 소개를 입력하세요..."
                    />
                  ) : (
                    <p className="text-lg text-gray-700 leading-relaxed">{academy.description}</p>
                  )}
                </div>
                
                {/* Academy Info Badges */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">🎓</div>
                    <div className="text-sm text-gray-600">설립년도</div>
                    <div className="font-bold text-gray-900">{academy.founded}년</div>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">⭐</div>
                    <div className="text-sm text-gray-600">평점</div>
                    <div className="font-bold text-gray-900">{academy.rating}점</div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">📍</div>
                    <div className="text-sm text-gray-600">위치</div>
                    <div className="font-bold text-gray-900">{academy.address.split(' ')[0]} {academy.address.split(' ')[1]}</div>
                  </div>
                </div>

                {/* Reviews and Achievements Section */}
                <Card className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Reviews Summary */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <Star className="text-amber-400 mr-2" size={20} />
                        학부모 리뷰
                      </h3>
                      {/* academyReviews.length > 0 ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Rating value={averageRating} size="sm" />
                            <span className="text-sm text-gray-600">({academyReviews.length}개 리뷰)</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">교육품질:</span>
                              <Rating value={avgTeachingQuality} size="sm" showValue={false} />
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">시설:</span>
                              <Rating value={avgFacilities} size="sm" showValue={false} />
                            </div>
                          </div>
                          {academyReviews[0] && (
                            <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                              <p className="text-gray-700 line-clamp-2">"{academyReviews[0].content}"</p>
                              <p className="text-gray-500 mt-1">- {academyReviews[0].userName}</p>
                            </div>
                          )}
                        </div>
                      ) : ( */}
                        <p className="text-sm text-gray-500">아직 등록된 리뷰가 없습니다.</p>
                      {/* ) */}
                    </div>

                    {/* Achievements */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                          <Award className="text-yellow-500 mr-2" size={20} />
                          주요 성과
                        </h3>
                        {(user?.userType === 'admin' || academy.ownerId === user?.id) && !isEditingAchievements && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setIsEditingAchievements(true)}
                            className="text-blue-600 border-blue-300 hover:bg-blue-50"
                          >
                            <Edit size={14} className="mr-1" />
                            수정
                          </Button>
                        )}
                      </div>
                      
                      {isEditingAchievements ? (
                        <>
                          <textarea
                            value={editedAchievements}
                            onChange={(e) => setEditedAchievements(e.target.value)}
                            className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 text-sm"
                            rows={4}
                            placeholder="주요 성과를 입력하세요. 예:&#10;• 2023년 전국 미술대회 대상 수상&#10;• 서울대 미대 합격률 85%&#10;• 개인전 개최 학생 50명 이상"
                          />
                          <div className="flex justify-end gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setIsEditingAchievements(false);
                                setEditedAchievements(academy.achievements || '');
                              }}
                            >
                              <X size={14} className="mr-1" />
                              취소
                            </Button>
                            <Button
                              size="sm"
                              onClick={handleSaveAchievements}
                              className="bg-blue-500 hover:bg-blue-600"
                            >
                              <Save size={14} className="mr-1" />
                              저장
                            </Button>
                          </div>
                        </>
                      ) : (
                        <>
                          {academy.achievements ? (
                            <div className="text-sm text-gray-700 space-y-1">
                              {academy.achievements.split('\n').slice(0, 3).map((achievement, index) => (
                                <div key={index} className="flex items-start">
                                  <Award size={12} className="text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                                  <span>{achievement.replace(/^[•\-\*]\s*/, '')}</span>
                                </div>
                              ))}
                              {academy.achievements.split('\n').length > 3 && (
                                <p className="text-xs text-gray-500 mt-2">
                                  +{academy.achievements.split('\n').length - 3}개 더
                                </p>
                              )}
                            </div>
                          ) : (
                            <div className="text-sm text-gray-500">
                              {(user?.userType === 'admin' || academy.ownerId === user?.id) ? (
                                <p>주요 성과를 추가해보세요.</p>
                              ) : (
                                <p>등록된 성과가 없습니다.</p>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </Card>
                
                {/* 학원요약 정보 */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">학원요약 정보</h3>
                    {canEdit && !isEditingSummary && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditingSummary(true)}
                        className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Edit size={16} className="mr-1" />
                        수정
                      </Button>
                    )}
                    {canEdit && isEditingSummary && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleSaveSummary}
                          className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                        >
                          <Save size={16} className="mr-1" />
                          저장
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancelEdit}
                          className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <X size={16} className="mr-1" />
                          취소
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-3 border-b border-gray-200 min-h-[3rem]">
                        <span className="text-gray-600 font-medium">수강 인원</span>
                        {isEditingSummary ? (
                          <input
                            type="text"
                            value={summaryData.studentCapacity}
                            onChange={(e) => setSummaryData(prev => ({ ...prev, studentCapacity: e.target.value }))}
                            className="px-3 py-1 border border-gray-300 rounded-md focus:border-blue-300 focus:ring-2 focus:ring-blue-200 text-right"
                            placeholder="반당 최대 8명"
                          />
                        ) : (
                          <span className="font-medium text-gray-900">{summaryData.studentCapacity}</span>
                        )}
                      </div>
                      <div className="flex justify-between items-center py-3 border-b border-gray-200 min-h-[3rem]">
                        <span className="text-gray-600 font-medium">수강 연령층</span>
                        {isEditingSummary ? (
                          <input
                            type="text"
                            value={summaryData.ageGroup}
                            onChange={(e) => setSummaryData(prev => ({ ...prev, ageGroup: e.target.value }))}
                            className="px-3 py-1 border border-gray-300 rounded-md focus:border-blue-300 focus:ring-2 focus:ring-blue-200 text-right"
                            placeholder="초등학생 ~ 고등학생"
                          />
                        ) : (
                          <span className="font-medium text-gray-900">{summaryData.ageGroup}</span>
                        )}
                      </div>
                      <div className="flex justify-between items-center py-3 border-b border-gray-200 min-h-[3rem]">
                        <span className="text-gray-600 font-medium">수강 기간</span>
                        {isEditingSummary ? (
                          <input
                            type="text"
                            value={summaryData.courseDuration}
                            onChange={(e) => setSummaryData(prev => ({ ...prev, courseDuration: e.target.value }))}
                            className="px-3 py-1 border border-gray-300 rounded-md focus:border-blue-300 focus:ring-2 focus:ring-blue-200 text-right"
                            placeholder="3개월 ~ 12개월"
                          />
                        ) : (
                          <span className="font-medium text-gray-900">{summaryData.courseDuration}</span>
                        )}
                      </div>
                      <div className="flex justify-between items-center py-3 border-b border-gray-200 min-h-[3rem]">
                        <span className="text-gray-600 font-medium">수강 과목</span>
                        {isEditingSummary ? (
                          <input
                            type="text"
                            value={summaryData.subjects}
                            onChange={(e) => setSummaryData(prev => ({ ...prev, subjects: e.target.value }))}
                            className="px-3 py-1 border border-gray-300 rounded-md focus:border-blue-300 focus:ring-2 focus:ring-blue-200 text-right"
                            placeholder="미술, 음악, 과학"
                          />
                        ) : (
                          <span className="font-medium text-gray-900">{summaryData.subjects}</span>
                        )}
                      </div>
                      <div className="flex justify-between items-center py-3 min-h-[3rem]">
                        <span className="text-gray-600 font-medium">수강 목적</span>
                        {isEditingSummary ? (
                          <input
                            type="text"
                            value={summaryData.purpose}
                            onChange={(e) => setSummaryData(prev => ({ ...prev, purpose: e.target.value }))}
                            className="px-3 py-1 border border-gray-300 rounded-md focus:border-blue-300 focus:ring-2 focus:ring-blue-200 text-right"
                            placeholder="실력 향상 및 진학 준비"
                          />
                        ) : (
                          <span className="font-medium text-gray-900">{summaryData.purpose}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 위치 */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">위치</h3>
                    {canEdit && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingLocation(!editingLocation)}
                        className="text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        {editingLocation ? '취소' : '수정'}
                      </Button>
                    )}
                  </div>
                  
                  {editingLocation ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">주소</label>
                        <input
                          type="text"
                          value={editedAcademy?.address || ''}
                          onChange={(e) => setEditedAcademy(prev => prev ? { ...prev, address: e.target.value } : null)}
                          className="w-full p-3 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
                          placeholder="학원 주소를 입력하세요"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleSave('location')}
                          className="bg-green-500 hover:bg-green-600"
                        >
                          저장
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setEditingLocation(false);
                            setEditedAcademy(academy);
                          }}
                          className="text-red-600 border-red-300 hover:bg-red-50"
                        >
                          취소
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center text-gray-700">
                      <MapPin size={20} className="mr-3 text-gray-500" />
                      <span>{academy.address}</span>
                    </div>
                  )}
                </div>

                {/* 시설 및 편의사항 */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">시설 및 편의사항</h3>
                    {canEdit && !isEditingFacilities && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditingFacilities(true)}
                        className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Edit size={16} className="mr-1" />
                        수정
                      </Button>
                    )}
                    {canEdit && isEditingFacilities && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleSaveFacilities}
                          className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                        >
                          <Save size={16} className="mr-1" />
                          저장
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancelFacilities}
                          className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <X size={16} className="mr-1" />
                          취소
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6">
                    {isEditingFacilities ? (
                      <div className="space-y-4">
                        <div className="flex gap-2 mb-3">
                          <input
                            type="text"
                            value={newFacility}
                            onChange={(e) => setNewFacility(e.target.value)}
                            className="flex-1 p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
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
                                facilitiesData.includes(facility)
                                  ? 'bg-blue-100 border-blue-300 text-blue-700 cursor-not-allowed'
                                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                              }`}
                              disabled={facilitiesData.includes(facility)}
                            >
                              {facility}
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {facilitiesData.map((facility) => (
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
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {facilitiesData.map((facility, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 text-sm">🏢</span>
                            </div>
                            <span className="text-gray-700">{facility}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 학원 수업 정보 */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">학원 수업 정보</h3>
                    {canEdit && !isEditingClassInfo && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditingClassInfo(true)}
                        className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Edit size={16} className="mr-1" />
                        수정
                      </Button>
                    )}
                    {canEdit && isEditingClassInfo && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleSaveClassInfo}
                          className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                        >
                          <Save size={16} className="mr-1" />
                          저장
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancelClassInfo}
                          className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <X size={16} className="mr-1" />
                          취소
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="bg-green-50 rounded-lg p-6">
                    {isEditingClassInfo ? (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">운영 시간</label>
                            <input
                              type="text"
                              value={classInfoData.operatingHours}
                              onChange={(e) => setClassInfoData(prev => ({ ...prev, operatingHours: e.target.value }))}
                              className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                              placeholder="평일 09:00-22:00"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">휴무일</label>
                            <input
                              type="text"
                              value={classInfoData.closedDays}
                              onChange={(e) => setClassInfoData(prev => ({ ...prev, closedDays: e.target.value }))}
                              className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                              placeholder="일요일"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">반당 최대 학생 수</label>
                            <input
                              type="number"
                              min="1"
                              max="30"
                              value={classInfoData.maxStudents}
                              onChange={(e) => setClassInfoData(prev => ({ ...prev, maxStudents: parseInt(e.target.value) || 8 }))}
                              className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">수업 시간대</label>
                            <input
                              type="text"
                              value={classInfoData.timeSlots}
                              onChange={(e) => setClassInfoData(prev => ({ ...prev, timeSlots: e.target.value }))}
                              className="w-full p-3 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                              placeholder="오전, 오후, 저녁반"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-900 mb-4">수업료 정보</h4>
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white rounded-lg border border-green-200">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">기초 과정 (월)</label>
                                <input
                                  type="number"
                                  value={classInfoData.basicPrice}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, basicPrice: parseInt(e.target.value) || 150000 }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">수업 횟수</label>
                                <input
                                  type="text"
                                  value={classInfoData.basicSessions}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, basicSessions: e.target.value }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">수업 시간</label>
                                <input
                                  type="text"
                                  value={classInfoData.basicDuration}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, basicDuration: e.target.value }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white rounded-lg border border-green-200">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">중급 과정 (월)</label>
                                <input
                                  type="number"
                                  value={classInfoData.intermediatePrice}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, intermediatePrice: parseInt(e.target.value) || 200000 }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">수업 횟수</label>
                                <input
                                  type="text"
                                  value={classInfoData.intermediateSessions}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, intermediateSessions: e.target.value }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">수업 시간</label>
                                <input
                                  type="text"
                                  value={classInfoData.intermediateDuration}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, intermediateDuration: e.target.value }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white rounded-lg border border-green-200">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">고급 과정 (월)</label>
                                <input
                                  type="number"
                                  value={classInfoData.advancedPrice}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, advancedPrice: parseInt(e.target.value) || 300000 }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">수업 횟수</label>
                                <input
                                  type="text"
                                  value={classInfoData.advancedSessions}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, advancedSessions: e.target.value }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">수업 시간</label>
                                <input
                                  type="text"
                                  value={classInfoData.advancedDuration}
                                  onChange={(e) => setClassInfoData(prev => ({ ...prev, advancedDuration: e.target.value }))}
                                  className="w-full p-2 rounded-md border border-gray-300 focus:border-green-300 focus:ring-2 focus:ring-green-200"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">수업 운영</h4>
                          <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                                <span className="text-green-600 text-xs">👥</span>
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">소규모 반 운영</div>
                                <div className="text-sm text-gray-600">반당 최대 {classInfoData.maxStudents}명까지</div>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                                <span className="text-green-600 text-xs">⏰</span>
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">운영 시간</div>
                                <div className="text-sm text-gray-600">{classInfoData.operatingHours}</div>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                                <span className="text-green-600 text-xs">📝</span>
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">수업 시간대</div>
                                <div className="text-sm text-gray-600">{classInfoData.timeSlots}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">수업료 정보</h4>
                          <div className="space-y-3">
                            <div className="bg-white rounded-lg p-4 border border-green-200">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-gray-900">기초 과정</span>
                                <span className="text-green-600 font-bold">월 {classInfoData.basicPrice.toLocaleString()}원</span>
                              </div>
                              <div className="text-sm text-gray-600">{classInfoData.basicSessions}, {classInfoData.basicDuration} 수업</div>
                            </div>
                            <div className="bg-white rounded-lg p-4 border border-green-200">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-gray-900">중급 과정</span>
                                <span className="text-green-600 font-bold">월 {classInfoData.intermediatePrice.toLocaleString()}원</span>
                              </div>
                              <div className="text-sm text-gray-600">{classInfoData.intermediateSessions}, {classInfoData.intermediateDuration} 수업</div>
                            </div>
                            <div className="bg-white rounded-lg p-4 border border-green-200">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-gray-900">고급 과정</span>
                                <span className="text-green-600 font-bold">월 {classInfoData.advancedPrice.toLocaleString()}원</span>
                              </div>
                              <div className="text-sm text-gray-600">{classInfoData.advancedSessions}, {classInfoData.advancedDuration} 수업</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 학원 사진 갤러리 */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">학원 사진</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="aspect-w-16 aspect-h-12 bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <img 
                        src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2" 
                        alt="강의실 전경"
                        className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-w-16 aspect-h-12 bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <img 
                        src="https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2" 
                        alt="실습실"
                        className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-w-16 aspect-h-12 bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <img 
                        src="https://images.pexels.com/photos/5212701/pexels-photo-5212701.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2" 
                        alt="휴게 공간"
                        className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-w-16 aspect-h-12 bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <img 
                        src="https://images.pexels.com/photos/5212702/pexels-photo-5212702.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2" 
                        alt="도서관"
                        className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-w-16 aspect-h-12 bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <img 
                        src="https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2" 
                        alt="상담실"
                        className="w-full h-48 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="aspect-w-16 aspect-h-12 bg-gray-200 rounded-lg overflow-hidden border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors duration-300">
                      <div className="flex flex-col items-center justify-center h-48 cursor-pointer hover:bg-gray-100 transition-colors duration-300">
                        <div className="text-4xl text-gray-400 mb-2">+</div>
                        <p className="text-gray-500 text-sm">사진 추가</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">교육 분야</h3>
                    {canEdit && !isEditingCategories && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditingCategories(true)}
                        className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Edit size={16} className="mr-1" />
                        수정
                      </Button>
                    )}
                    {canEdit && isEditingCategories && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleSaveCategories}
                          className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                        >
                          <Save size={16} className="mr-1" />
                          저장
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancelCategories}
                          className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <X size={16} className="mr-1" />
                          취소
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  {isEditingCategories ? (
                    <div className="space-y-4">
                      <div className="flex gap-2 mb-3">
                        <input
                          type="text"
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          className="flex-1 p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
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
                              categoriesData.includes(category)
                                ? 'bg-blue-100 border-blue-300 text-blue-700 cursor-not-allowed'
                                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                            disabled={categoriesData.includes(category)}
                          >
                            {category}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {categoriesData.map((category) => (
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
                  ) : (
                    <div className="flex flex-wrap gap-3">
                      {academy.categories.map((category, index) => (
                        <div key={index} className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getCategoryStyle(category)}`}>
                          {category}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">주요 특징</h3>
                    {canEdit && !isEditingFeatures && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditingFeatures(true)}
                        className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Edit size={16} className="mr-1" />
                        수정
                      </Button>
                    )}
                    {canEdit && isEditingFeatures && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleSaveFeatures}
                          className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                        >
                          <Save size={16} className="mr-1" />
                          저장
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancelFeatures}
                          className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <X size={16} className="mr-1" />
                          취소
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  {isEditingFeatures ? (
                    <div className="space-y-4">
                      <div className="flex gap-2 mb-3">
                        <input
                          type="text"
                          value={newFeature}
                          onChange={(e) => setNewFeature(e.target.value)}
                          className="flex-1 p-2 rounded-md border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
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
                              featuresData.includes(feature)
                                ? 'bg-amber-100 border-amber-300 text-amber-700 cursor-not-allowed'
                                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                            disabled={featuresData.includes(feature)}
                          >
                            {feature}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {featuresData.map((feature) => (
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
                  ) : (
                    <div className="flex flex-wrap gap-3">
                      {academy.features.map((feature, index) => (
                        <div key={index} className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-amber-100 text-amber-800 border border-amber-200">
                          {feature}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            )}

            {activeTab === 'curriculum' && (
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">커리큘럼</h2>
                
                {/* Course Levels */}
                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                      <span className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-lg font-bold mr-4">1</span>
                      기초 과정
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          수업 내용
                        </h4>
                        <ul className="text-gray-700 space-y-2">
                          <li>• 기본 개념 이해 및 학습</li>
                          <li>• 기초 실습 및 연습</li>
                          <li>• 개인별 수준 진단</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          수업 정보
                        </h4>
                        <div className="text-gray-700 space-y-2">
                          <p><span className="font-medium">기간:</span> 3개월</p>
                          <p><span className="font-medium">주당 수업:</span> 2회</p>
                          <p><span className="font-medium">수업 시간:</span> 90분</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                      <span className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-lg font-bold mr-4">2</span>
                      중급 과정
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          수업 내용
                        </h4>
                        <ul className="text-gray-700 space-y-2">
                          <li>• 심화 이론 학습</li>
                          <li>• 실전 문제 해결</li>
                          <li>• 프로젝트 기반 학습</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          수업 정보
                        </h4>
                        <div className="text-gray-700 space-y-2">
                          <p><span className="font-medium">기간:</span> 6개월</p>
                          <p><span className="font-medium">주당 수업:</span> 3회</p>
                          <p><span className="font-medium">수업 시간:</span> 120분</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                      <span className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-lg font-bold mr-4">3</span>
                      고급 과정
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          수업 내용
                        </h4>
                        <ul className="text-gray-700 space-y-2">
                          <li>• 전문가 수준 교육</li>
                          <li>• 포트폴리오 제작</li>
                          <li>• 진로 상담 및 지도</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          수업 정보
                        </h4>
                        <div className="text-gray-700 space-y-2">
                          <p><span className="font-medium">기간:</span> 12개월</p>
                          <p><span className="font-medium">주당 수업:</span> 4회</p>
                          <p><span className="font-medium">수업 시간:</span> 150분</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Special Programs */}
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">특별 프로그램</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200 hover:shadow-lg transition-shadow duration-300">
                      <h4 className="font-semibold text-gray-900 mb-3">집중 특강</h4>
                      <p className="text-gray-700">시험 대비 및 특별 주제 집중 교육</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow duration-300">
                      <h4 className="font-semibold text-gray-900 mb-3">그룹 스터디</h4>
                      <p className="text-gray-700">동료들과 함께하는 협력 학습</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200 hover:shadow-lg transition-shadow duration-300">
                      <h4 className="font-semibold text-gray-900 mb-3">경시대회 준비</h4>
                      <p className="text-gray-700">각종 대회 및 공모전 대비 과정</p>
                    </div>
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200 hover:shadow-lg transition-shadow duration-300">
                      <h4 className="font-semibold text-gray-900 mb-3">창의 워크샵</h4>
                      <p className="text-gray-700">창의성 개발을 위한 특별 활동</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Reviews Section */}
            <ReviewSection academyId={academy.id} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Contact Info */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">연락처 정보</h3>
                  {canEdit && !isEditingContact && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditingContact(true)}
                      className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                    >
                      <Edit size={16} className="mr-1" />
                      수정
                    </Button>
                  )}
                  {canEdit && isEditingContact && (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSaveContact}
                        className="flex items-center text-green-600 border-green-300 hover:bg-green-50"
                      >
                        <Save size={16} className="mr-1" />
                        저장
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancelContact}
                        className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                      >
                        <X size={16} className="mr-1" />
                        취소
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone size={18} className="text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-500">전화번호</p>
                      {isEditingContact ? (
                        <input
                          type="tel"
                          value={contactData.phone}
                          onChange={(e) => setContactData(prev => ({ ...prev, phone: e.target.value }))}
                          className="font-medium text-gray-900 bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                          placeholder="전화번호"
                        />
                      ) : (
                        <p className="font-medium text-gray-900">{academy.phone}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Mail size={18} className="text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-500">이메일</p>
                      {isEditingContact ? (
                        <input
                          type="email"
                          value={contactData.email}
                          onChange={(e) => setContactData(prev => ({ ...prev, email: e.target.value }))}
                          className="font-medium text-gray-900 bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                          placeholder="이메일"
                        />
                      ) : (
                        <p className="font-medium text-gray-900">{academy.email}</p>
                      )}
                    </div>
                  </div>
                  
                  {academy.website && (
                    <div className="flex items-center">
                      <Globe size={18} className="text-gray-500 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">웹사이트</p>
                        {isEditingContact ? (
                          <input
                            type="url"
                            value={contactData.website}
                            onChange={(e) => setContactData(prev => ({ ...prev, website: e.target.value }))}
                            className="font-medium text-primary-600 bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                            placeholder="웹사이트 URL"
                          />
                        ) : (
                          <a 
                            href={academy.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="font-medium text-primary-600 hover:text-primary-700 flex items-center"
                          >
                            방문하기
                            <ExternalLink size={14} className="ml-1" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center">
                    <Calendar size={18} className="text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-500">설립년도</p>
                      <p className="font-medium text-gray-900">{academy.founded}년</p>
                    </div>
                  </div>
                </div>

                {/* Location as part of Contact Info */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin size={16} className="mr-2" />
                    <span className="font-medium">위치:</span>
                  </div>
                  {isEditingContact ? (
                    <input
                      type="text"
                      value={editedAcademy?.address || ''}
                      onChange={(e) => setEditedAcademy(prev => prev ? { ...prev, address: e.target.value } : null)}
                      className="w-full p-2 border-b border-gray-300 focus:border-blue-500 outline-none bg-transparent"
                      placeholder="학원 주소를 입력하세요"
                    />
                  ) : (
                    <p className="text-gray-700 ml-6">{academy.address}</p>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Button 
                    fullWidth 
                    className="bg-primary-500 hover:bg-primary-600"
                    onClick={() => window.open(`tel:${academy.phone}`, '_self')}
                  >
                    전화 문의하기
                  </Button>
                </div>
              </Card>

              {/* Location */}
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">위치</h3>
                <div className="flex items-start">
                  <MapPin size={18} className="text-gray-500 mr-3 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900 mb-2">{academy.name}</p>
                    <p className="text-gray-600">{academy.address}</p>
                  </div>
                </div>
                
                <div className="mt-4 h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">지도 영역</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademyDetail;