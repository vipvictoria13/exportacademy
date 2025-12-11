import React, { useState, useEffect } from 'react';
import { Heart, Loader } from 'lucide-react';
import { useAuth } from '../components/auth/AuthContext';
import { supabase } from '../config/supabase';
import { Academy } from '../types';
import { academies } from '../data/mockData';
import AcademyCard from '../components/academies/AcademyCard';

const FavoritesPage: React.FC = () => {
  const { user } = useAuth();
  const [favoriteAcademies, setFavoriteAcademies] = useState<Academy[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      if (!user) {
        setFavoriteAcademies([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      const { data, error } = await supabase
        .from('favorites')
        .select('academy_id')
        .eq('user_id', user.id);

      if (!error && data) {
        const favoriteIds = data.map(fav => fav.academy_id);
        const filteredAcademies = academies.filter(academy =>
          favoriteIds.includes(academy.id)
        );
        setFavoriteAcademies(filteredAcademies);
      }

      setIsLoading(false);
    };

    loadFavorites();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">로그인이 필요합니다</h2>
            <p className="text-gray-600">
              찜한 학원을 보려면 로그인해주세요.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <Loader size={48} className="mx-auto text-primary-600 animate-spin mb-4" />
            <p className="text-gray-600">찜한 학원을 불러오는 중...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">찜한 학원</h1>
          <p className="text-gray-600">
            {favoriteAcademies.length > 0
              ? `총 ${favoriteAcademies.length}개의 학원을 저장했습니다`
              : '아직 찜한 학원이 없습니다'}
          </p>
        </div>

        {favoriteAcademies.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              찜한 학원이 없습니다
            </h2>
            <p className="text-gray-600 mb-6">
              마음에 드는 학원을 찾아 하트 버튼을 눌러보세요
            </p>
            <a
              href="/academies"
              className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
            >
              학원 둘러보기
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteAcademies.map((academy) => (
              <AcademyCard key={academy.id} academy={academy} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
