import React, { useState, useEffect } from 'react';
import { MapPin, Users, Clock, Award, BookOpen, Palette, Music, FlaskRound as Flask, Languages, ChefHat, Dumbbell, Code, Pen, Drama, GraduationCap, Trophy, Globe, School, Building2, DollarSign, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../ui/Card';
import Rating from '../ui/Rating';
import { Academy } from '../../types';
import { supabase } from '../../config/supabase';
import { useAuth } from '../auth/AuthContext';

interface AcademyCardProps {
  academy: Academy;
  variant?: 'rectangle' | 'square';
  hidePremiumBadge?: boolean;
  hideFeatures?: boolean;
}

const AcademyCard: React.FC<AcademyCardProps> = ({ academy, variant = 'square', hidePremiumBadge = false, hideFeatures = false }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoadingFavorite, setIsLoadingFavorite] = useState(false);

  const officialCategories = [
    '미술', '음악', '과학', '언어', '요리', '스포츠', '수학', '영어',
    '코딩', '디자인', '공연예술', '입시', 'SAT/ACT', '아이비리그',
    '해외진학', '국제학교', '특목고', '자사고'
  ];

  const educationCategories = academy.categories.filter(category =>
    officialCategories.includes(category)
  );

  const getCategoryIcon = (category: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      '미술': <Palette size={12} className="text-blue-600" />,
      '음악': <Music size={12} className="text-purple-600" />,
      '과학': <Flask size={12} className="text-green-600" />,
      '언어': <Languages size={12} className="text-yellow-600" />,
      '요리': <ChefHat size={12} className="text-red-600" />,
      '스포츠': <Dumbbell size={12} className="text-indigo-600" />,
      '수학': <BookOpen size={12} className="text-cyan-600" />,
      '영어': <Globe size={12} className="text-emerald-600" />,
      '코딩': <Code size={12} className="text-slate-600" />,
      '디자인': <Pen size={12} className="text-pink-600" />,
      '공연예술': <Drama size={12} className="text-violet-600" />,
      '입시': <GraduationCap size={12} className="text-orange-600" />,
      'SAT/ACT': <Trophy size={12} className="text-teal-600" />,
      '아이비리그': <Award size={12} className="text-amber-600" />,
      '해외진학': <Globe size={12} className="text-lime-600" />,
      '국제학교': <School size={12} className="text-sky-600" />,
      '특목고': <Building2 size={12} className="text-rose-600" />,
      '자사고': <GraduationCap size={12} className="text-fuchsia-600" />
    };

    return iconMap[category] || <BookOpen size={12} className="text-gray-600" />;
  };

  const getFeatureIcon = (feature: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      '전문 강사진': <Award size={12} />,
      '소규모 강의': <Users size={12} />,
      '최신 시설': <Building2 size={12} />,
      '포트폴리오 지원': <BookOpen size={12} />,
      '1:1 레슨': <Users size={12} />,
      '정기 공연': <Drama size={12} />,
      '최신 악기': <Music size={12} />,
      '오디션 준비': <Trophy size={12} />,
      '실험 위주의 학습': <Flask size={12} />,
      '국제 대회 참가': <Globe size={12} />,
      '연구 프로젝트': <BookOpen size={12} />,
      '대학 연계 프로그램': <School size={12} />,
      '원어민 강사': <Languages size={12} />,
      '문화 교류 프로그램': <Globe size={12} />,
      '시험 대비 과정': <GraduationCap size={12} />,
      '취업 연계': <Building2 size={12} />,
      '개인별 맞춤 프로그램': <Users size={12} />,
      '대회 준비 지원': <Trophy size={12} />,
      '해외 교환 프로그램': <Globe size={12} />,
      '장학금 지원': <Award size={12} />
    };

    return iconMap[feature] || <BookOpen size={12} />;
  };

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

  useEffect(() => {
    const checkFavoriteStatus = async () => {
      if (!user) {
        setIsFavorite(false);
        return;
      }

      const { data, error } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', user.id)
        .eq('academy_id', academy.id)
        .maybeSingle();

      if (!error && data) {
        setIsFavorite(true);
      }
    };

    checkFavoriteStatus();
  }, [user, academy.id]);

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!user) {
      alert('로그인이 필요합니다.');
      return;
    }

    setIsLoadingFavorite(true);

    if (isFavorite) {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('academy_id', academy.id);

      if (!error) {
        setIsFavorite(false);
      }
    } else {
      const { error } = await supabase
        .from('favorites')
        .insert({
          user_id: user.id,
          academy_id: academy.id
        });

      if (!error) {
        setIsFavorite(true);
      }
    }

    setIsLoadingFavorite(false);
  };

  const handleClick = () => {
    navigate(`/academies/${academy.id}`);
  };

  const isRectangle = variant === 'rectangle';

  const getPriceLevel = (academy: Academy) => {
    if (academy.tuitionInfo) {
      const avgPrice = (academy.tuitionInfo.basic.price + academy.tuitionInfo.intermediate.price + academy.tuitionInfo.advanced.price) / 3;
      if (avgPrice < 300000) return 1;
      if (avgPrice < 500000) return 2;
      if (avgPrice < 700000) return 3;
      return 4;
    }
    return 2;
  };

  const priceLevel = getPriceLevel(academy);

  return (
    <Card className={`w-full flex ${isRectangle ? 'flex-row h-56' : 'flex-col h-full'} transition-all duration-300 hover:shadow-lg cursor-pointer overflow-hidden`} onClick={handleClick}>
      <div className={`relative flex-shrink-0 ${isRectangle ? 'w-64 h-full' : 'h-40'}`}>
        <img
          src={academy.imageUrl}
          alt={academy.name}
          className={`w-full h-full object-cover ${isRectangle ? 'rounded-l-xl' : 'rounded-t-xl'}`}
        />
        <div className="absolute top-2 right-2 flex gap-1">
          {educationCategories.slice(0, 2).map((category, index) => (
            <div key={index} className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-white shadow-sm border border-gray-200">
              {category}
            </div>
          ))}
        </div>
        <button
          onClick={handleFavoriteToggle}
          disabled={isLoadingFavorite}
          className="absolute top-2 left-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50"
        >
          <Heart
            size={18}
            className={`transition-colors duration-200 ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
            }`}
          />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col bg-white min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-base font-bold text-gray-900 line-clamp-1 flex-1">{academy.name}</h3>
          <Rating value={academy.rating} size="sm" />
        </div>

        <div className="flex items-center text-gray-600 text-xs mb-3">
          <MapPin size={14} className="mr-1 flex-shrink-0" />
          <span className="truncate">{academy.address}</span>
        </div>

        {isRectangle && (
          <>
            <div className="mb-2">
              <div className="text-[10px] text-gray-500 font-medium mb-1">주요특징</div>
              <div className="flex flex-wrap gap-1">
                {academy.features.slice(0, 3).map((feature, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-700 border border-gray-200"
                  >
                    {getFeatureIcon(feature)}
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex items-center gap-3 text-[11px] text-gray-500 mt-auto">
          <div className="flex items-center gap-1">
            <Clock size={12} className="text-gray-400" />
            <span>{academy.founded}년 설립</span>
          </div>
          {isRectangle && (
            <div className="flex items-center gap-0">
              {[...Array(4)].map((_, index) => (
                <DollarSign
                  key={index}
                  size={12}
                  className={index < priceLevel ? 'text-green-600' : 'text-gray-300'}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default AcademyCard;
