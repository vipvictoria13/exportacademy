import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Star, Users, Clock, Palette, Music, FlaskRound as Flask, Languages, ChefHat, Dumbbell, Code, Pen, Drama, GraduationCap, Trophy, Globe, School, Building2, BookOpen, Award, ExternalLink } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const Advertisement: React.FC = () => {
  const navigate = useNavigate();
  const premiumAcademies = [
    {
      id: 1,
      name: "하버드 프렙 아카데미",
      description: "아이비리그 진학률 85%를 자랑하는 국내 최고의 미국 명문대 준비 전문 아카데미입니다. 개인 맞춤형 커리큘럼과 1:1 멘토링으로 학생들의 꿈을 현실로 만들어드립니다.",
      imageUrl: "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      rating: 4.9,
      address: "서울시 강남구 역삼동 123-45",
      phone: "02-555-0001",
      email: "info@harvard-prep.kr",
      website: "https://harvard-prep.kr",
      founded: 2010,
      categories: ["입시", "아이비리그", "해외진학", "영어"],
      features: ["1:1 멘토링", "개인 맞춤형 커리큘럼", "아이비리그 전문", "SAT 1500+ 보장"],
      coordinates: { lat: 37.5665, lng: 126.9780 },
      classInfo: { maxStudents: 6, timeSlots: ["오전", "오후", "저녁"], individualGuidance: true },
      pricing: "$$$$$"
    },
    {
      id: 2,
      name: "옥스포드 엘리트 아카데미",
      description: "영국 옥스브리지 진학 전문 아카데미로, 케임브리지 대학교 진학률 78%를 기록하고 있습니다. 영국식 교육 시스템과 개인별 튜터링으로 최고의 결과를 보장합니다.",
      imageUrl: "https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      rating: 4.8,
      address: "서울시 서초구 반포동 567-89",
      phone: "02-555-0002",
      email: "info@oxford-elite.kr",
      website: "https://oxford-elite.kr",
      founded: 2008,
      categories: ["입시", "해외진학", "영어", "국제학교"],
      features: ["영국식 교육", "개인별 튜터링", "A-Level 완벽 대비", "옥스브리지 전문"],
      coordinates: { lat: 37.5048, lng: 127.0048 },
      classInfo: { maxStudents: 8, timeSlots: ["오전", "오후"], individualGuidance: true },
      pricing: "$$$$"
    },
    {
      id: 3,
      name: "MIT 사이언스 아카데미",
      description: "MIT 출신 교수진이 직접 지도하는 과학 영재 교육 전문 아카데미입니다. 국제 과학 올림피아드 금메달리스트를 다수 배출한 명문 교육기관입니다.",
      imageUrl: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      rating: 4.9,
      address: "경기도 성남시 분당구 정자동 321-12",
      phone: "031-555-0003",
      email: "info@mit-science.kr",
      website: "https://mit-science.kr",
      founded: 2012,
      categories: ["과학", "수학", "코딩", "입시"],
      features: ["MIT 교수진", "실험 위주 학습", "국제 대회 참가", "과학 올림피아드"],
      coordinates: { lat: 37.3595, lng: 127.1052 },
      classInfo: { maxStudents: 10, timeSlots: ["오후", "저녁"], individualGuidance: true },
      pricing: "$$$$$"
    },
    {
      id: 4,
      name: "줄리어드 뮤직 아카데미",
      description: "줄리어드 음대 출신 교수진의 전문적인 음악 교육으로 세계적인 음악가를 양성합니다. 국제 콩쿠르 입상자를 다수 배출한 최고의 음악 교육기관입니다.",
      imageUrl: "https://images.pexels.com/photos/8412414/pexels-photo-8412414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      rating: 4.8,
      address: "서울시 송파구 잠실동 789-01",
      phone: "02-555-0004",
      email: "info@juilliard-music.kr",
      website: "https://juilliard-music.kr",
      founded: 2005,
      categories: ["음악", "공연예술"],
      features: ["줄리어드 교수진", "1:1 레슨", "정기 공연", "콩쿠르 대비"],
      coordinates: { lat: 37.5133, lng: 127.1028 },
      classInfo: { maxStudents: 4, timeSlots: ["오전", "오후", "저녁"], individualGuidance: true },
      pricing: "$$$$"
    },
    {
      id: 5,
      name: "스탠포드 AI 아카데미",
      description: "인공지능과 머신러닝 분야의 최첨단 교육을 제공하는 아카데미입니다. 실리콘밸리 출신 전문가들이 직접 지도하며 글로벌 IT 기업 취업을 목표로 합니다.",
      imageUrl: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      rating: 4.7,
      address: "경기도 성남시 분당구 판교역로 235",
      phone: "031-555-0005",
      email: "info@stanford-ai.kr",
      website: "https://stanford-ai.kr",
      founded: 2018,
      categories: ["코딩", "과학", "수학"],
      features: ["실리콘밸리 멘토", "AI/ML 전문", "취업 연계", "개인별 맞춤 프로그램"],
      coordinates: { lat: 37.3951, lng: 127.1116 },
      classInfo: { maxStudents: 12, timeSlots: ["오후", "저녁"], individualGuidance: true },
      pricing: "$$$"
    },
    {
      id: 6,
      name: "파슨스 아트 아카데미",
      description: "세계적인 디자인 스쿨 파슨스 출신 교수진이 운영하는 아트 & 디자인 전문 아카데미입니다. 포트폴리오 제작부터 해외 미대 진학까지 완벽 지원합니다.",
      imageUrl: "https://images.pexels.com/photos/1153213/pexels-photo-1153213.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      rating: 4.6,
      address: "서울시 마포구 홍익로 94",
      phone: "02-555-0006",
      email: "info@parsons-art.kr",
      website: "https://parsons-art.kr",
      founded: 2015,
      categories: ["미술", "디자인"],
      features: ["파슨스 교수진", "포트폴리오 지원", "해외 미대 진학", "개인별 맞춤 프로그램"],
      coordinates: { lat: 37.5502, lng: 126.9221 },
      classInfo: { maxStudents: 6, timeSlots: ["오전", "오후", "저녁"], individualGuidance: true },
      pricing: "$$$$"
    }
  ];
  
  // Official education categories that should be displayed
  const officialCategories = [
    '미술', '음악', '과학', '언어', '요리', '스포츠', '수학', '영어', 
    '코딩', '디자인', '공연예술', '입시', 'SAT/ACT', '아이비리그', 
    '해외진학', '국제학교', '특목고', '자사고'
  ];
  
  // Function to get category icon
  const getCategoryIcon = (category: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      '미술': <Palette size={14} className="text-blue-600" />,
      '음악': <Music size={14} className="text-purple-600" />,
      '과학': <Flask size={14} className="text-green-600" />,
      '언어': <Languages size={14} className="text-yellow-600" />,
      '요리': <ChefHat size={14} className="text-red-600" />,
      '스포츠': <Dumbbell size={14} className="text-indigo-600" />,
      '수학': <BookOpen size={14} className="text-cyan-600" />,
      '영어': <Globe size={14} className="text-emerald-600" />,
      '코딩': <Code size={14} className="text-slate-600" />,
      '디자인': <Pen size={14} className="text-pink-600" />,
      '공연예술': <Drama size={14} className="text-violet-600" />,
      '입시': <GraduationCap size={14} className="text-orange-600" />,
      'SAT/ACT': <Trophy size={14} className="text-teal-600" />,
      '아이비리그': <Award size={14} className="text-amber-600" />,
      '해외진학': <Globe size={14} className="text-lime-600" />,
      '국제학교': <School size={14} className="text-sky-600" />,
      '특목고': <Building2 size={14} className="text-rose-600" />,
      '자사고': <GraduationCap size={14} className="text-fuchsia-600" />
    };
    
    return iconMap[category] || <BookOpen size={14} className="text-gray-600" />;
  };
  
  // Function to get feature icon
  const getFeatureIcon = (feature: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      '전문 강사진': <Award size={14} className="text-blue-600" />,
      '소규모 강의': <Users size={14} className="text-green-600" />,
      '최신 시설': <Building2 size={14} className="text-purple-600" />,
      '포트폴리오 지원': <BookOpen size={14} className="text-orange-600" />,
      '1:1 레슨': <Users size={14} className="text-red-600" />,
      '정기 공연': <Drama size={14} className="text-pink-600" />,
      '최신 악기': <Music size={14} className="text-indigo-600" />,
      '오디션 준비': <Trophy size={14} className="text-yellow-600" />,
      '실험 위주의 학습': <Flask size={14} className="text-green-600" />,
      '국제 대회 참가': <Globe size={14} className="text-blue-600" />,
      '연구 프로젝트': <BookOpen size={14} className="text-purple-600" />,
      '대학 연계 프로그램': <School size={14} className="text-teal-600" />,
      '원어민 강사': <Languages size={14} className="text-emerald-600" />,
      '문화 교류 프로그램': <Globe size={14} className="text-cyan-600" />,
      '시험 대비 과정': <GraduationCap size={14} className="text-orange-600" />,
      '취업 연계': <Building2 size={14} className="text-slate-600" />,
      '개인별 맞춤 프로그램': <Users size={14} className="text-rose-600" />,
      '대회 준비 지원': <Trophy size={14} className="text-amber-600" />,
      '해외 교환 프로그램': <Globe size={14} className="text-lime-600" />,
      '장학금 지원': <Award size={14} className="text-violet-600" />,
      '1:1 멘토링': <Users size={14} className="text-blue-600" />,
      '개인 맞춤형 커리큘럼': <BookOpen size={14} className="text-green-600" />,
      '아이비리그 전문': <Award size={14} className="text-amber-600" />,
      'SAT 1500+ 보장': <Trophy size={14} className="text-teal-600" />,
      '영국식 교육': <School size={14} className="text-blue-600" />,
      '개인별 튜터링': <Users size={14} className="text-purple-600" />,
      'A-Level 완벽 대비': <GraduationCap size={14} className="text-orange-600" />,
      'MIT 교수진': <Award size={14} className="text-green-600" />,
      '과학 올림피아드': <Trophy size={14} className="text-yellow-600" />,
      '줄리어드 교수진': <Music size={14} className="text-purple-600" />,
      '콩쿠르 대비': <Trophy size={14} className="text-pink-600" />,
      '실리콘밸리 멘토': <Code size={14} className="text-slate-600" />,
      'AI/ML 전문': <Code size={14} className="text-blue-600" />,
      '파슨스 교수진': <Palette size={14} className="text-pink-600" />,
      '해외 미대 진학': <Globe size={14} className="text-lime-600" />
    };
    
    return iconMap[feature] || <BookOpen size={14} className="text-gray-600" />;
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

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Trending Academy</h2>
          <p className="text-lg text-gray-600">
            수많은 학생들의 선택을 받은 최고의 교육 기관
          </p>
        </div>

        {/* First Row - 2 Rectangular Academies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {premiumAcademies.slice(0, 2).map((academy) => (
            <Card
              key={academy.id}
              className="h-72 flex flex-row transition-all duration-300 hover:translate-y-[-5px] bg-white shadow-lg hover:shadow-xl cursor-pointer"
              onClick={() => navigate('/academies')}
            >
              <div className="relative w-1/2 flex-shrink-0">
                <img
                  src={academy.imageUrl}
                  alt={academy.name}
                  className="w-full h-full object-cover rounded-l-xl"
                />
                <div className="absolute top-1.5 right-1.5 flex gap-1">
                  {academy.categories.filter(cat => officialCategories.includes(cat)).slice(0, 2).map((category, index) => (
                    <div key={index} className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-white bg-opacity-90 ${getCategoryStyle(category).split(' ').slice(1).join(' ')}`}>
                      {category}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-2 flex-1 flex flex-col">
                <div className="flex justify-between mb-0.5">
                  <h3 className="text-xs font-bold text-gray-900">{academy.name}</h3>
                  <div className="flex items-center">
                    <Star className="text-amber-400 fill-amber-400" size={10} />
                    <span className="text-[10px] font-medium text-gray-700 ml-0.5">{academy.rating}</span>
                  </div>
                </div>

                <div className="flex items-center text-gray-500 text-[10px] mb-1">
                  <MapPin size={10} className="mr-0.5 flex-shrink-0" />
                  <span className="truncate">{academy.address}</span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Quick Info Icons */}
                  <div className="flex items-center gap-1.5 mb-1 text-[9px] text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock size={8} className="text-gray-500" />
                      <span>{academy.founded}년 설립</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={8} className="text-gray-500" />
                      <span>반당 {academy.classInfo?.maxStudents || '8'}명</span>
                    </div>
                    <div className="flex items-center gap-1 ml-auto">
                      <span className="text-green-600 font-bold text-xs">{academy.pricing}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 mb-1 overflow-hidden">
                    <span className="text-[9px] font-medium text-gray-500">교육분야:</span>
                    <div className="flex items-center gap-1 flex-nowrap overflow-hidden">
                      {academy.categories.filter(cat => officialCategories.includes(cat)).slice(0, 3).map((category, index) => (
                        <div key={index} className={`inline-flex items-center gap-0.5 px-1 py-0.5 rounded-full text-[9px] font-medium whitespace-nowrap ${getCategoryStyle(category)}`}>
                          {getCategoryIcon(category)}
                          {category}
                        </div>
                      ))}
                      {academy.categories.filter(cat => officialCategories.includes(cat)).length > 3 && (
                        <div className="inline-flex items-center px-1 py-0.5 rounded-full text-[9px] font-medium bg-gray-100 text-gray-800 border border-gray-200 whitespace-nowrap">
                          +{academy.categories.filter(cat => officialCategories.includes(cat)).length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 overflow-hidden mb-1.5">
                    <span className="text-[9px] font-medium text-gray-500">주요특징:</span>
                    <div className="flex items-center gap-1 flex-nowrap overflow-hidden">
                      {academy.features.slice(0, 2).map((feature, index) => (
                        <div key={index} className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded-full text-[9px] font-medium bg-gray-100 text-gray-800 border border-gray-200 whitespace-nowrap">
                          {getFeatureIcon(feature)}
                          {feature}
                        </div>
                      ))}
                      {academy.features.length > 2 && (
                        <div className="inline-flex items-center px-1 py-0.5 rounded-full text-[9px] font-medium bg-gray-100 text-gray-800 border border-gray-200 whitespace-nowrap">
                          +{academy.features.length - 2}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <Button
                  variant="text"
                  className="text-primary-600 hover:text-primary-700 p-0 flex items-center text-[10px] w-full justify-center"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/academies');
                  }}
                >
                  자세히 보기 <ArrowRight className="ml-0.5" size={8} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Second Row - 3 Square Academies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {premiumAcademies.slice(2, 5).map((academy) => (
            <Card
              key={academy.id}
              className="h-full flex flex-col transition-all duration-300 hover:translate-y-[-5px] bg-white shadow-lg hover:shadow-xl cursor-pointer"
              onClick={() => navigate('/academies')}
            >
              <div className="relative">
                <img
                  src={academy.imageUrl}
                  alt={academy.name}
                  className="w-full h-52 object-cover rounded-t-xl"
                />
                <div className="absolute top-1.5 right-1.5 flex gap-1">
                  {academy.categories.filter(cat => officialCategories.includes(cat)).slice(0, 2).map((category, index) => (
                    <div key={index} className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-white bg-opacity-90 ${getCategoryStyle(category).split(' ').slice(1).join(' ')}`}>
                      {category}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between mb-2">
                  <h3 className="text-base font-bold text-gray-900">{academy.name}</h3>
                  <div className="flex items-center">
                    <Star className="text-amber-400 fill-amber-400" size={16} />
                    <span className="text-sm font-medium text-gray-700 ml-1">{academy.rating}</span>
                  </div>
                </div>

                <div className="flex items-center text-gray-500 text-xs mb-3">
                  <MapPin size={14} className="mr-1.5 flex-shrink-0" />
                  <span className="truncate">{academy.address}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3 text-xs text-gray-600 pb-3 border-b border-gray-200">
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} className="text-gray-400" />
                      <span>{academy.founded}년 설립</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={12} className="text-gray-400" />
                      <span>반당 {academy.classInfo?.maxStudents || '8'}명</span>
                    </div>
                    <div className="flex items-center gap-1 ml-auto">
                      <span className="text-green-600 font-bold">{academy.pricing}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 mb-3">
                    <span className="text-xs font-semibold text-gray-700 whitespace-nowrap mt-1">교육분야:</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {academy.categories.filter(cat => officialCategories.includes(cat)).slice(0, 3).map((category, index) => (
                        <div key={index} className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getCategoryStyle(category)}`}>
                          {getCategoryIcon(category)}
                          {category}
                        </div>
                      ))}
                      {academy.categories.filter(cat => officialCategories.includes(cat)).length > 3 && (
                        <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200 whitespace-nowrap">
                          +{academy.categories.filter(cat => officialCategories.includes(cat)).length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-2 mb-4">
                    <span className="text-xs font-semibold text-gray-700 whitespace-nowrap mt-1">주요특징:</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {academy.features.slice(0, 2).map((feature, index) => (
                        <div key={index} className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200 whitespace-nowrap">
                          {getFeatureIcon(feature)}
                          {feature}
                        </div>
                      ))}
                      {academy.features.length > 2 && (
                        <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200 whitespace-nowrap">
                          +{academy.features.length - 2}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-3 border-t border-gray-200">
                  <button
                    className="text-primary-600 hover:text-primary-700 flex items-center text-sm font-semibold w-full justify-center group"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/academies');
                    }}
                  >
                    <span>자세히 보기</span>
                    <span className="ml-1.5 group-hover:translate-x-1 transition-transform text-base">›</span>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Partner Logos */}
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-700 mb-6">신뢰받는 교육 파트너들</h3>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow duration-200">
              <img 
                src="https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=2" 
                alt="파트너 로고 1"
                className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-200"
              />
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow duration-200">
              <img 
                src="https://images.pexels.com/photos/5212701/pexels-photo-5212701.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=2" 
                alt="파트너 로고 2"
                className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-200"
              />
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow duration-200">
              <img 
                src="https://images.pexels.com/photos/5212702/pexels-photo-5212702.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=2" 
                alt="파트너 로고 3"
                className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-200"
              />
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow duration-200">
              <img 
                src="https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=2" 
                alt="파트너 로고 4"
                className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-200"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advertisement;