import React, { useState } from 'react';
import { User, Edit, Save, X, Mail, Phone, MapPin, Building, Calendar, Users } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { useAuth } from '../components/auth/AuthContext';

interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  bio?: string;
  interests?: string[];
  children?: {
    name: string;
    age: number;
    grade: string;
    interests: string[];
  }[];
  academyInfo?: {
    academyName: string;
    position: string;
    experience: string;
    specializations: string[];
  };
}

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(() => {
    // Load profile from localStorage or use defaults
    const savedProfile = localStorage.getItem(`profile_${user?.id}`);
    if (savedProfile) {
      return JSON.parse(savedProfile);
    }
    
    return {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      address: '',
      bio: '',
      interests: [],
      children: user?.userType === 'parent' ? [{ name: '', age: 0, grade: '', interests: [] }] : undefined,
      academyInfo: user?.userType === 'academy' ? {
        academyName: '',
        position: '',
        experience: '',
        specializations: []
      } : undefined
    };
  });

  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const [newInterest, setNewInterest] = useState('');
  const [newSpecialization, setNewSpecialization] = useState('');

  const availableInterests = [
    '미술', '음악', '과학', '언어', '요리', '스포츠', '수학', '영어', 
    '코딩', '디자인', '공연예술', '입시', 'SAT/ACT', '아이비리그', 
    '해외진학', '국제학교', '특목고', '자사고', '독서', '영화', '여행'
  ];

  const handleSave = () => {
    setProfile(editedProfile);
    localStorage.setItem(`profile_${user?.id}`, JSON.stringify(editedProfile));
    setIsEditing(false);
    alert('프로필이 저장되었습니다!');
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const addInterest = (interest: string) => {
    if (interest && !editedProfile.interests?.includes(interest)) {
      setEditedProfile(prev => ({
        ...prev,
        interests: [...(prev.interests || []), interest]
      }));
    }
    setNewInterest('');
  };

  const removeInterest = (interest: string) => {
    setEditedProfile(prev => ({
      ...prev,
      interests: prev.interests?.filter(i => i !== interest) || []
    }));
  };

  const addSpecialization = (spec: string) => {
    if (spec && !editedProfile.academyInfo?.specializations?.includes(spec)) {
      setEditedProfile(prev => ({
        ...prev,
        academyInfo: prev.academyInfo ? {
          ...prev.academyInfo,
          specializations: [...prev.academyInfo.specializations, spec]
        } : undefined
      }));
    }
    setNewSpecialization('');
  };

  const removeSpecialization = (spec: string) => {
    setEditedProfile(prev => ({
      ...prev,
      academyInfo: prev.academyInfo ? {
        ...prev.academyInfo,
        specializations: prev.academyInfo.specializations.filter(s => s !== spec)
      } : undefined
    }));
  };

  const addChild = () => {
    setEditedProfile(prev => ({
      ...prev,
      children: [...(prev.children || []), { name: '', age: 0, grade: '', interests: [] }]
    }));
  };

  const removeChild = (index: number) => {
    setEditedProfile(prev => ({
      ...prev,
      children: prev.children?.filter((_, i) => i !== index)
    }));
  };

  const updateChild = (index: number, field: string, value: any) => {
    setEditedProfile(prev => ({
      ...prev,
      children: prev.children?.map((child, i) => 
        i === index ? { ...child, [field]: value } : child
      )
    }));
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">로그인이 필요합니다</h2>
          <p className="text-gray-600">프로필을 보려면 먼저 로그인해 주세요.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="container-custom">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">내 프로필</h1>
              <p className="text-xl opacity-90">
                {user.userType === 'parent' ? '학부모' : 
                 user.userType === 'academy' ? '학원 관계자' : '관리자'} 프로필
              </p>
            </div>
            <div className="text-right">
              {!isEditing ? (
                <Button 
                  onClick={() => setIsEditing(true)}
                  className="bg-primary-600 text-white hover:bg-primary-700"
                >
                  <Edit size={18} className="mr-2" />
                  프로필 수정
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button 
                    onClick={handleSave}
                    className="bg-green-500 hover:bg-green-600"
                  >
                    <Save size={18} className="mr-2" />
                    저장
                  </Button>
                  <Button 
                    onClick={handleCancel}
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-primary-600"
                  >
                    <X size={18} className="mr-2" />
                    취소
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Basic Information */}
          <div className="lg:col-span-2">
            <Card className="p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">기본 정보</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    이름
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.name}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                    />
                  ) : (
                    <p className="text-gray-900 p-3 bg-gray-50 rounded-md">{profile.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    이메일
                  </label>
                  <p className="text-gray-900 p-3 bg-gray-100 rounded-md">{profile.email}</p>
                  <p className="text-xs text-gray-500 mt-1">이메일은 변경할 수 없습니다</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    전화번호
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedProfile.phone || ''}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                      placeholder="010-1234-5678"
                    />
                  ) : (
                    <p className="text-gray-900 p-3 bg-gray-50 rounded-md">{profile.phone || '등록되지 않음'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    주소
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.address || ''}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                      placeholder="서울시 강남구..."
                    />
                  ) : (
                    <p className="text-gray-900 p-3 bg-gray-50 rounded-md">{profile.address || '등록되지 않음'}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    자기소개
                  </label>
                  {isEditing ? (
                    <textarea
                      rows={4}
                      value={editedProfile.bio || ''}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, bio: e.target.value }))}
                      className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                      placeholder="자기소개를 입력하세요..."
                    />
                  ) : (
                    <p className="text-gray-900 p-3 bg-gray-50 rounded-md min-h-[100px]">{profile.bio || '자기소개가 없습니다'}</p>
                  )}
                </div>
              </div>
            </Card>

            {/* Interests */}
            <Card className="p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">관심 분야</h2>
              
              {isEditing && (
                <div className="mb-4">
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      className="flex-1 p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                      placeholder="새 관심 분야 입력"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest(newInterest))}
                    />
                    <Button onClick={() => addInterest(newInterest)} disabled={!newInterest}>
                      추가
                    </Button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {availableInterests.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => addInterest(interest)}
                        className={`px-3 py-1 rounded-full text-sm border transition-colors duration-200 ${
                          editedProfile.interests?.includes(interest)
                            ? 'bg-primary-100 border-primary-300 text-primary-700 cursor-not-allowed'
                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                        disabled={editedProfile.interests?.includes(interest)}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {(isEditing ? editedProfile.interests : profile.interests)?.map((interest) => (
                  <Badge key={interest} color="primary" className="flex items-center">
                    {interest}
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => removeInterest(interest)}
                        className="ml-2 hover:text-red-600"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </Badge>
                )) || <p className="text-gray-500">등록된 관심 분야가 없습니다</p>}
              </div>
            </Card>

            {/* Academy Information (for academy users) */}
            {user.userType === 'academy' && (
              <Card className="p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">학원 정보</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      학원명
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.academyInfo?.academyName || ''}
                        onChange={(e) => setEditedProfile(prev => ({
                          ...prev,
                          academyInfo: prev.academyInfo ? { ...prev.academyInfo, academyName: e.target.value } : undefined
                        }))}
                        className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="학원명을 입력하세요"
                      />
                    ) : (
                      <p className="text-gray-900 p-3 bg-gray-50 rounded-md">{profile.academyInfo?.academyName || '등록되지 않음'}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      직책
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.academyInfo?.position || ''}
                        onChange={(e) => setEditedProfile(prev => ({
                          ...prev,
                          academyInfo: prev.academyInfo ? { ...prev.academyInfo, position: e.target.value } : undefined
                        }))}
                        className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="원장, 부원장, 강사 등"
                      />
                    ) : (
                      <p className="text-gray-900 p-3 bg-gray-50 rounded-md">{profile.academyInfo?.position || '등록되지 않음'}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      경력
                    </label>
                    {isEditing ? (
                      <textarea
                        rows={3}
                        value={editedProfile.academyInfo?.experience || ''}
                        onChange={(e) => setEditedProfile(prev => ({
                          ...prev,
                          academyInfo: prev.academyInfo ? { ...prev.academyInfo, experience: e.target.value } : undefined
                        }))}
                        className="w-full p-3 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="교육 경력을 입력하세요..."
                      />
                    ) : (
                      <p className="text-gray-900 p-3 bg-gray-50 rounded-md min-h-[80px]">{profile.academyInfo?.experience || '등록되지 않음'}</p>
                    )}
                  </div>
                </div>

                {/* Specializations */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    전문 분야
                  </label>
                  
                  {isEditing && (
                    <div className="mb-4">
                      <div className="flex gap-2 mb-3">
                        <input
                          type="text"
                          value={newSpecialization}
                          onChange={(e) => setNewSpecialization(e.target.value)}
                          className="flex-1 p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                          placeholder="새 전문 분야 입력"
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialization(newSpecialization))}
                        />
                        <Button onClick={() => addSpecialization(newSpecialization)} disabled={!newSpecialization}>
                          추가
                        </Button>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {availableInterests.map((spec) => (
                          <button
                            key={spec}
                            type="button"
                            onClick={() => addSpecialization(spec)}
                            className={`px-3 py-1 rounded-full text-sm border transition-colors duration-200 ${
                              editedProfile.academyInfo?.specializations?.includes(spec)
                                ? 'bg-secondary-100 border-secondary-300 text-secondary-700 cursor-not-allowed'
                                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                            disabled={editedProfile.academyInfo?.specializations?.includes(spec)}
                          >
                            {spec}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {(isEditing ? editedProfile.academyInfo?.specializations : profile.academyInfo?.specializations)?.map((spec) => (
                      <Badge key={spec} color="secondary" className="flex items-center">
                        {spec}
                        {isEditing && (
                          <button
                            type="button"
                            onClick={() => removeSpecialization(spec)}
                            className="ml-2 hover:text-red-600"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </Badge>
                    )) || <p className="text-gray-500">등록된 전문 분야가 없습니다</p>}
                  </div>
                </div>
              </Card>
            )}

            {/* Children Information (for parent users) */}
            {user.userType === 'parent' && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">자녀 정보</h2>
                  {isEditing && (
                    <Button onClick={addChild} size="sm">
                      자녀 추가
                    </Button>
                  )}
                </div>
                
                {(isEditing ? editedProfile.children : profile.children)?.map((child, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">자녀 {index + 1}</h3>
                      {isEditing && (
                        <Button 
                          onClick={() => removeChild(index)} 
                          variant="outline" 
                          size="sm"
                          className="text-red-600 border-red-300 hover:bg-red-50"
                        >
                          삭제
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          이름
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={child.name}
                            onChange={(e) => updateChild(index, 'name', e.target.value)}
                            className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                            placeholder="자녀 이름"
                          />
                        ) : (
                          <p className="text-gray-900 p-2 bg-gray-50 rounded-md">{child.name || '등록되지 않음'}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          나이
                        </label>
                        {isEditing ? (
                          <input
                            type="number"
                            value={child.age || ''}
                            onChange={(e) => updateChild(index, 'age', parseInt(e.target.value) || 0)}
                            className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                            placeholder="나이"
                            min="0"
                            max="30"
                          />
                        ) : (
                          <p className="text-gray-900 p-2 bg-gray-50 rounded-md">{child.age || '등록되지 않음'}세</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          학년
                        </label>
                        {isEditing ? (
                          <select
                            value={child.grade}
                            onChange={(e) => updateChild(index, 'grade', e.target.value)}
                            className="w-full p-2 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                          >
                            <option value="">학년 선택</option>
                            <option value="유치원">유치원</option>
                            <option value="초1">초등 1학년</option>
                            <option value="초2">초등 2학년</option>
                            <option value="초3">초등 3학년</option>
                            <option value="초4">초등 4학년</option>
                            <option value="초5">초등 5학년</option>
                            <option value="초6">초등 6학년</option>
                            <option value="중1">중학 1학년</option>
                            <option value="중2">중학 2학년</option>
                            <option value="중3">중학 3학년</option>
                            <option value="고1">고등 1학년</option>
                            <option value="고2">고등 2학년</option>
                            <option value="고3">고등 3학년</option>
                            <option value="대학생">대학생</option>
                          </select>
                        ) : (
                          <p className="text-gray-900 p-2 bg-gray-50 rounded-md">{child.grade || '등록되지 않음'}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )) || <p className="text-gray-500">등록된 자녀 정보가 없습니다</p>}
              </Card>
            )}
          </div>

          {/* Profile Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User size={48} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{profile.name}</h3>
                <p className="text-gray-600">
                  {user.userType === 'parent' ? '학부모' : 
                   user.userType === 'academy' ? '학원 관계자' : '관리자'}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-gray-600">
                  <Mail size={16} className="mr-2" />
                    className="bg-white text-primary-600 border border-primary-600 hover:bg-primary-50"
                </div>
                
                {profile.phone && (
                  <div className="flex items-center text-gray-600">
                    <Phone size={16} className="mr-2" />
                    <span className="text-sm">{profile.phone}</span>
                  </div>
                )}
                
                {profile.address && (
                  <div className="flex items-center text-gray-600">
                    <MapPin size={16} className="mr-2" />
                    <span className="text-sm">{profile.address}</span>
                  </div>
                )}

                {user.userType === 'academy' && profile.academyInfo?.academyName && (
                  <div className="flex items-center text-gray-600">
                    <Building size={16} className="mr-2" />
                    <span className="text-sm">{profile.academyInfo.academyName}</span>
                  </div>
                )}

                {user.userType === 'parent' && profile.children && profile.children.length > 0 && (
                  <div className="flex items-center text-gray-600">
                    <Users size={16} className="mr-2" />
                    <span className="text-sm">자녀 {profile.children.length}명</span>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-2">가입일</h4>
                <div className="flex items-center text-gray-600">
                  <Calendar size={16} className="mr-2" />
                  <span className="text-sm">2024년 1월</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;