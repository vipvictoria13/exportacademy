import React, { useState, useEffect } from 'react';
import { Edit, Trash2, Eye, Search, Users, Building, Shield, UserCheck, UserX, ChevronDown, ChevronUp, Crown } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { useAuth } from '../components/auth/AuthContext';
import { getAcademies } from '../data/mockData';
import { Link } from 'react-router-dom';
import { supabase } from '../config/supabase';

interface User {
  id: string;
  name: string;
  email: string;
  userType: 'parent' | 'academy' | 'admin';
  createdAt: string;
  lastLogin?: string;
  status: 'active' | 'suspended';
  academyCount?: number;
  childrenCount?: number;
}

const UserManagementPage: React.FC = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [academies, setAcademies] = useState<any[]>([]);
  const [allReviews, setAllReviews] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'parent' | 'academy' | 'admin'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'suspended'>('all');
  const [expandedUsers, setExpandedUsers] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadUsers();
    loadReviewsFromSupabase();
    setAcademies(getAcademies());

    const handleReviewsUpdate = () => {
      loadReviewsFromSupabase();
    };

    window.addEventListener('reviewsUpdated', handleReviewsUpdate);

    return () => {
      window.removeEventListener('reviewsUpdated', handleReviewsUpdate);
    };
  }, []);

  const loadReviewsFromSupabase = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        user_profiles (
          name
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading reviews:', error);
      return;
    }

    if (data) {
      const formattedReviews = data.map((review: any) => ({
        id: review.id,
        academyId: review.academy_id,
        userId: review.user_id,
        userName: review.user_profiles?.name || 'Unknown',
        rating: review.rating,
        content: review.content,
        pros: review.pros || [],
        cons: review.cons || [],
        teachingQuality: review.teaching_quality,
        facilities: review.facilities,
        curriculum: review.curriculum,
        communication: review.communication,
        verified: review.verified,
        createdAt: review.created_at,
        updatedAt: review.updated_at
      }));
      setAllReviews(formattedReviews);
    }
  };

  const loadUsers = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        console.error('No session found');
        return;
      }

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-all-users`;
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error loading users:', errorData);
        return;
      }

      const { data: profiles } = await response.json();

      if (profiles) {
        const allAcademies = getAcademies();
        const allUsers: User[] = profiles.map((profile: any) => ({
          id: profile.id,
          name: profile.name,
          email: profile.email,
          userType: profile.user_type as 'parent' | 'academy' | 'admin',
          createdAt: profile.created_at,
          lastLogin: profile.last_login || undefined,
          status: profile.status as 'active' | 'suspended',
          academyCount: profile.user_type === 'academy' ? allAcademies.filter((a: any) => a.ownerId === profile.id).length : undefined,
          childrenCount: profile.user_type === 'parent' ? profile.children_count || 0 : undefined
        }));

        setUsers(allUsers);
      }
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const toggleUserExpansion = (userId: string) => {
    const newExpanded = new Set(expandedUsers);
    if (newExpanded.has(userId)) {
      newExpanded.delete(userId);
    } else {
      newExpanded.add(userId);
    }
    setExpandedUsers(newExpanded);
  };

  const getUserAcademies = (userId: string) => {
    return academies.filter(academy => academy.ownerId === userId);
  };

  const getUserReviews = (userId: string) => {
    return allReviews.filter(review => review.userId === userId);
  };

  const getAcademyName = (academyId: string) => {
    const academy = academies.find(a => a.id === academyId);
    return academy ? academy.name : '알 수 없는 학원';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || user.userType === filterType;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handlePromoteToAdmin = async (userId: string) => {
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

    if (targetUser.userType === 'admin') {
      alert('이 사용자는 이미 관리자입니다.');
      return;
    }

    if (window.confirm(`${targetUser.name}님을 관리자로 승격하시겠습니까?`)) {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
          alert('세션이 만료되었습니다. 다시 로그인해주세요.');
          return;
        }

        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/promote-to-admin`;
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error('Error promoting user to admin:', errorData);
          alert('관리자 승격에 실패했습니다.');
          return;
        }

        await loadUsers();
        alert('사용자가 관리자로 승격되었습니다.');
      } catch (error) {
        console.error('Error promoting user to admin:', error);
        alert('관리자 승격에 실패했습니다.');
      }
    }
  };

  const handleSuspendUser = async (userId: string) => {
    if (userId === user?.id) {
      alert('자신의 계정은 정지할 수 없습니다.');
      return;
    }

    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

    const newStatus = targetUser.status === 'active' ? 'suspended' : 'active';
    const action = newStatus === 'suspended' ? '정지' : '활성화';

    if (window.confirm(`정말로 이 사용자를 ${action}하시겠습니까?`)) {
      const { error } = await supabase
        .from('user_profiles')
        .update({ status: newStatus })
        .eq('id', userId);

      if (error) {
        console.error('Error updating user status:', error);
        alert('사용자 상태 변경에 실패했습니다.');
        return;
      }

      setUsers(prev => prev.map(u =>
        u.id === userId ? { ...u, status: newStatus } : u
      ));
      alert('사용자 상태가 변경되었습니다.');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (userId === user?.id) {
      alert('자신의 계정은 삭제할 수 없습니다.');
      return;
    }

    if (window.confirm('정말로 이 사용자를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      const { error: authError } = await supabase.auth.admin.deleteUser(userId);

      if (authError) {
        console.error('Error deleting user from auth:', authError);
        alert('사용자 삭제에 실패했습니다. 관리자 권한을 확인해주세요.');
        return;
      }

      setUsers(prev => prev.filter(u => u.id !== userId));

      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const updatedRegisteredUsers = registeredUsers.filter((u: any) => u.id !== userId);
      localStorage.setItem('registeredUsers', JSON.stringify(updatedRegisteredUsers));

      alert('사용자가 삭제되었습니다.');
    }
  };

  const getUserTypeIcon = (userType: string) => {
    switch (userType) {
      case 'parent':
        return <Users size={16} className="text-blue-500" />;
      case 'academy':
        return <Building size={16} className="text-green-500" />;
      case 'admin':
        return <Shield size={16} className="text-purple-500" />;
      default:
        return <Users size={16} className="text-gray-500" />;
    }
  };

  const getUserTypeName = (userType: string) => {
    switch (userType) {
      case 'parent':
        return '학부모';
      case 'academy':
        return '학원 관계자';
      case 'admin':
        return '관리자';
      default:
        return '알 수 없음';
    }
  };

  // Check if user is admin
  if (user?.userType !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">접근 권한이 없습니다</h2>
          <p className="text-gray-600">이 페이지는 마스터 관리자만 접근할 수 있습니다.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <div className="bg-purple-600 text-white py-8">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-2xl md:text-3xl font-bold mb-4">회원 관리</h1>
            <p className="text-base opacity-90">
              모든 사용자 계정을 관리하고 모니터링할 수 있습니다.
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card 
            className="p-6 text-center cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={() => setFilterType(filterType === 'parent' ? 'all' : 'parent')}
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="text-blue-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{users.filter(u => u.userType === 'parent').length}</h3>
            <p className={`${filterType === 'parent' ? 'text-blue-600 font-semibold' : 'text-gray-600'}`}>학부모</p>
          </Card>
          
          <Card 
            className="p-6 text-center cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={() => setFilterType(filterType === 'academy' ? 'all' : 'academy')}
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Building className="text-green-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{users.filter(u => u.userType === 'academy').length}</h3>
            <p className={`${filterType === 'academy' ? 'text-green-600 font-semibold' : 'text-gray-600'}`}>학원 관계자</p>
          </Card>
          
          <Card 
            className="p-6 text-center cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={() => setFilterType(filterType === 'admin' ? 'all' : 'admin')}
          >
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="text-purple-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{users.filter(u => u.userType === 'admin').length}</h3>
            <p className={`${filterType === 'admin' ? 'text-purple-600 font-semibold' : 'text-gray-600'}`}>관리자</p>
          </Card>
          
          <Card 
            className="p-6 text-center cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={() => setFilterStatus(filterStatus === 'suspended' ? 'all' : 'suspended')}
          >
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <UserX className="text-red-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{users.filter(u => u.status === 'suspended').length}</h3>
            <p className={`${filterStatus === 'suspended' ? 'text-red-600 font-semibold' : 'text-gray-600'}`}>정지된 계정</p>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="이름 또는 이메일로 검색..."
                className="w-full py-3 pl-10 pr-4 rounded-full border border-gray-300 focus:border-purple-300 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
              />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="py-3 px-4 rounded-full border border-gray-300 focus:border-purple-300 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
            >
              <option value="all">모든 유형</option>
              <option value="parent">학부모</option>
              <option value="academy">학원 관계자</option>
              <option value="admin">관리자</option>
            </select>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="py-3 px-4 rounded-full border border-gray-300 focus:border-purple-300 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
            >
              <option value="all">모든 상태</option>
              <option value="active">활성</option>
              <option value="suspended">정지</option>
            </select>
          </div>
        </Card>

        {/* Users List */}
        <div className="mb-6">
          <p className="text-gray-600">
            총 {users.length}명의 사용자가 등록되어 있습니다.
            {filteredUsers.length !== users.length && (
              <span> (필터 적용: {filteredUsers.length}명 표시)</span>
            )}
          </p>
        </div>

        {filteredUsers.length === 0 ? (
          <Card className="p-8 text-center">
            <h3 className="text-xl font-medium text-gray-900 mb-2">검색 결과가 없습니다</h3>
            <p className="text-gray-600">다른 검색어나 필터 조건을 사용해 보세요.</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredUsers.map(userData => (
              <Card key={userData.id} className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        {getUserTypeIcon(userData.userType)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{userData.name}</h3>
                          <Badge 
                            color={userData.userType === 'admin' ? 'accent' : userData.userType === 'academy' ? 'success' : 'primary'}
                            size="sm"
                          >
                            {getUserTypeName(userData.userType)}
                          </Badge>
                          <Badge 
                            color={userData.status === 'active' ? 'success' : 'error'}
                            size="sm"
                          >
                            {userData.status === 'active' ? '활성' : '정지'}
                          </Badge>
                        </div>
                        <p className="text-gray-600 mb-2">{userData.email}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <span>가입일: {formatDate(userData.createdAt)}</span>
                          {userData.lastLogin && (
                            <span>최근 로그인: {formatDate(userData.lastLogin)}</span>
                          )}
                          {userData.academyCount !== undefined && (
                            <span>등록 학원: {userData.academyCount}개</span>
                          )}
                          {userData.childrenCount !== undefined && (
                            <span>자녀: {userData.childrenCount}명</span>
                          )}
                        </div>
                      </div>
                    </div>
                   
                   {/* Show activity history for parent users */}
                   {userData.userType === 'parent' && (
                     <div className="mt-4 pt-4 border-t border-gray-200">
                       <button
                         onClick={() => toggleUserExpansion(userData.id)}
                         className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                       >
                         {expandedUsers.has(userData.id) ? (
                           <ChevronUp size={16} className="mr-1" />
                         ) : (
                           <ChevronDown size={16} className="mr-1" />
                         )}
                         활동 내역 {expandedUsers.has(userData.id) ? '숨기기' : '보기'}
                       </button>
                       
                       {expandedUsers.has(userData.id) && (
                         <div className="mt-3 space-y-3">
                           {(() => {
                             const userReviews = getUserReviews(userData.id);
                             
                             if (userReviews.length === 0) {
                               return (
                                 <div className="bg-gray-50 rounded-lg p-4 text-center">
                                   <p className="text-gray-500 text-sm">아직 작성한 리뷰가 없습니다.</p>
                                 </div>
                               );
                             }
                             
                             return (
                               <div className="space-y-3">
                                 <h4 className="text-sm font-medium text-gray-700 mb-2">
                                   작성한 리뷰 ({userReviews.length}개)
                                 </h4>
                                 {userReviews.map((review) => (
                                   <div key={review.id} className="bg-gray-50 rounded-lg p-4">
                                     <div className="flex items-start justify-between mb-2">
                                       <div className="flex-1">
                                         <div className="flex items-center gap-2 mb-1">
                                           <h5 className="font-medium text-gray-900">
                                             {getAcademyName(review.academyId)}
                                           </h5>
                                           <div className="flex items-center">
                                             {[1, 2, 3, 4, 5].map((star) => (
                                               <span
                                                 key={star}
                                                 className={`text-xs ${
                                                   star <= review.rating
                                                     ? 'text-amber-400'
                                                     : 'text-gray-300'
                                                 }`}
                                               >
                                                 ★
                                               </span>
                                             ))}
                                             <span className="text-xs text-gray-600 ml-1">
                                               {review.rating}점
                                             </span>
                                           </div>
                                         </div>
                                         <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                           {review.content}
                                         </p>
                                         <div className="flex items-center justify-between">
                                           <span className="text-xs text-gray-500">
                                             {formatDate(review.createdAt)}
                                           </span>
                                           <div className="flex items-center gap-4 text-xs text-gray-500">
                                             <span>교육품질: {review.teachingQuality}점</span>
                                             <span>시설: {review.facilities}점</span>
                                             <span>커리큘럼: {review.curriculum}점</span>
                                             <span>소통: {review.communication}점</span>
                                           </div>
                                         </div>
                                         {(review.pros.length > 0 || review.cons.length > 0) && (
                                           <div className="mt-2 pt-2 border-t border-gray-200">
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                                               {review.pros.length > 0 && (
                                                 <div>
                                                   <span className="text-green-600 font-medium">장점:</span>
                                                   <span className="text-gray-600 ml-1">
                                                     {review.pros.join(', ')}
                                                   </span>
                                                 </div>
                                               )}
                                               {review.cons.length > 0 && (
                                                 <div>
                                                   <span className="text-red-600 font-medium">단점:</span>
                                                   <span className="text-gray-600 ml-1">
                                                     {review.cons.join(', ')}
                                                   </span>
                                                 </div>
                                               )}
                                             </div>
                                           </div>
                                         )}
                                       </div>
                                       <div className="flex flex-col gap-1 ml-4">
                                         <Link to={`/academies/${review.academyId}`}>
                                           <Button variant="outline" size="sm" className="flex items-center text-xs">
                                             <Eye size={12} className="mr-1" />
                                             학원보기
                                           </Button>
                                         </Link>
                                       </div>
                                     </div>
                                   </div>
                                 ))}
                               </div>
                             );
                           })()}
                         </div>
                       )}
                     </div>
                   )}

                   {/* Show academies for academy users */}
                   {userData.userType === 'academy' && userData.academyCount && userData.academyCount > 0 && (
                     <div className="mt-4 pt-4 border-t border-gray-200">
                       <button
                         onClick={() => toggleUserExpansion(userData.id)}
                         className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                       >
                         {expandedUsers.has(userData.id) ? (
                           <ChevronUp size={16} className="mr-1" />
                         ) : (
                           <ChevronDown size={16} className="mr-1" />
                         )}
                         등록된 학원 {userData.academyCount}개 {expandedUsers.has(userData.id) ? '숨기기' : '보기'}
                       </button>
                       
                       {expandedUsers.has(userData.id) && (
                         <div className="mt-3 space-y-3">
                           {getUserAcademies(userData.id).map((academy) => (
                             <div key={academy.id} className="bg-gray-50 rounded-lg p-4">
                               <div className="flex items-start justify-between">
                                 <div className="flex-1">
                                   <div className="flex items-center gap-2 mb-2">
                                     <img 
                                       src={academy.imageUrl} 
                                       alt={academy.name}
                                       className="w-12 h-12 object-cover rounded-lg"
                                     />
                                     <div>
                                       <h4 className="font-medium text-gray-900">{academy.name}</h4>
                                       <div className="flex items-center gap-2">
                                         <span className="text-sm text-gray-500">평점: {academy.rating}</span>
                                         <span className="text-sm text-gray-500">•</span>
                                         <span className="text-sm text-gray-500">{academy.founded}년 설립</span>
                                       </div>
                                     </div>
                                   </div>
                                   <p className="text-sm text-gray-500 mb-2">{academy.address}</p>
                                   <div className="flex flex-wrap gap-1">
                                     {academy.categories.slice(0, 3).map((category: string, index: number) => (
                                       <Badge key={index} color="primary" size="sm">
                                         {category}
                                       </Badge>
                                     ))}
                                     {academy.categories.length > 3 && (
                                       <Badge color="neutral" size="sm">+{academy.categories.length - 3}</Badge>
                                     )}
                                   </div>
                                 </div>
                                 <div className="flex flex-col gap-2 ml-4">
                                   <Link to={`/academies/${academy.id}`}>
                                     <Button variant="outline" size="sm" className="flex items-center">
                                       <Eye size={14} className="mr-1" />
                                       보기
                                     </Button>
                                   </Link>
                                   <Link to="/manage-academy">
                                     <Button variant="outline" size="sm" className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50">
                                       <Edit size={14} className="mr-1" />
                                       수정
                                     </Button>
                                   </Link>
                                 </div>
                               </div>
                             </div>
                           ))}
                         </div>
                       )}
                     </div>
                   )}
                  </div>

                  <div className="flex items-center gap-2">
                    {userData.userType !== 'admin' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePromoteToAdmin(userData.id)}
                        className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Crown size={16} className="mr-1" />
                        관리자 승격
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSuspendUser(userData.id)}
                      className={`flex items-center ${
                        userData.status === 'active'
                          ? 'text-orange-600 border-orange-300 hover:bg-orange-50'
                          : 'text-green-600 border-green-300 hover:bg-green-50'
                      }`}
                      disabled={userData.id === user?.id}
                    >
                      {userData.status === 'active' ? (
                        <>
                          <UserX size={16} className="mr-1" />
                          정지
                        </>
                      ) : (
                        <>
                          <UserCheck size={16} className="mr-1" />
                          활성화
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteUser(userData.id)}
                      className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                      disabled={userData.id === user?.id}
                    >
                      <Trash2 size={16} className="mr-1" />
                      삭제
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagementPage;