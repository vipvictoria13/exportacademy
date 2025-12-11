import React, { useState, useEffect } from 'react';
import { Edit, Trash2, Eye, Search, Plus, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { getAcademies, saveAcademies } from '../data/mockData';
import { Academy } from '../types';
import AcademyEditModal from '../components/academies/AcademyEditModal';
import { useAuth } from '../components/auth/AuthContext';

const AcademyManagementPage: React.FC = () => {
  const { user } = useAuth();
  const [academies, setAcademies] = useState<Academy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingAcademy, setEditingAcademy] = useState<Academy | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    loadAcademies();
  }, []);

  const loadAcademies = () => {
    const allAcademies = getAcademies();
    
    // Filter academies based on user type
    if (user?.userType === 'admin') {
      // Admin can see all academies
      setAcademies(allAcademies);
    } else if (user?.userType === 'academy') {
      // Academy users can only see their own academies
      const userAcademies = allAcademies.filter(academy => academy.ownerId === user.id);
      setAcademies(userAcademies);
    } else {
      // Other users see no academies
      setAcademies([]);
    }
  };

  const filteredAcademies = academies.filter(academy =>
    academy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    academy.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (academy: Academy) => {
    // Check if user can edit this academy
    if (user?.userType === 'admin' || academy.ownerId === user?.id) {
      setEditingAcademy(academy);
      setIsEditModalOpen(true);
    } else {
      alert('이 학원을 수정할 권한이 없습니다.');
    }
  };

  const handleSaveEdit = (updatedAcademy: Academy) => {
    const updatedAcademies = academies.map(academy =>
      academy.id === updatedAcademy.id ? updatedAcademy : academy
    );
    setAcademies(updatedAcademies);
    saveAcademies(updatedAcademies);
    
    // Trigger update event
    window.dispatchEvent(new CustomEvent('academiesUpdated'));
    
    setIsEditModalOpen(false);
    setEditingAcademy(null);
  };

  const handleDelete = (academyId: string) => {
    const academy = academies.find(a => a.id === academyId);

    // Check if user can delete this academy
    if (user?.userType !== 'admin' && academy?.ownerId !== user?.id) {
      alert('이 학원을 삭제할 권한이 없습니다.');
      return;
    }

    if (window.confirm('정말로 이 학원을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      const updatedAcademies = academies.filter(academy => academy.id !== academyId);
      setAcademies(updatedAcademies);
      saveAcademies(updatedAcademies);

      // Trigger update event
      window.dispatchEvent(new CustomEvent('academiesUpdated'));
    }
  };

  const handleImageChange = (academyId: string) => {
    const academy = academies.find(a => a.id === academyId);

    if (!academy) return;

    if (user?.userType !== 'admin' && academy.ownerId !== user?.id) {
      alert('이 학원의 이미지를 변경할 권한이 없습니다.');
      return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const imageUrl = URL.createObjectURL(file);
        const updatedAcademies = academies.map(a =>
          a.id === academyId ? { ...a, imageUrl } : a
        );
        setAcademies(updatedAcademies);
        saveAcademies(updatedAcademies);
        window.dispatchEvent(new CustomEvent('academiesUpdated'));
      }
    };
    input.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">학원 관리</h1>
            <p className="text-xl opacity-90">
              등록된 학원 정보를 관리하고 수정할 수 있습니다.
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Search and Actions */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="학원명 또는 주소로 검색..."
              className="w-full py-3 pl-10 pr-4 rounded-full border border-gray-300 focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
            />
            <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
          
          <Link to="/register-academy">
            <Button className="bg-green-500 hover:bg-green-600 flex items-center">
              <Plus size={18} className="mr-2" />
              새 학원 등록
            </Button>
          </Link>
        </div>

        {/* Academy List */}
        <div className="mb-6">
          <p className="text-gray-600">
            {user?.userType === 'admin' 
              ? `총 ${academies.length}개의 학원이 등록되어 있습니다.`
              : `내가 등록한 학원: ${academies.length}개`
            }
            {filteredAcademies.length !== academies.length && (
              <span> (검색 결과: {filteredAcademies.length}개)</span>
            )}
          </p>
        </div>

        {filteredAcademies.length === 0 ? (
          <Card className="p-8 text-center">
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              {academies.length === 0 ? '등록된 학원이 없습니다' : '검색 결과가 없습니다'}
            </h3>
            <p className="text-gray-600 mb-4">
              {academies.length === 0 
                ? '첫 번째 학원을 등록해 보세요!' 
                : '다른 검색어를 사용해 보세요.'
              }
            </p>
            {academies.length === 0 && (
              <Link to="/register-academy">
                <Button className="bg-green-500 hover:bg-green-600">
                  학원 등록하기
                </Button>
              </Link>
            )}
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredAcademies.map(academy => (
              <Card key={academy.id} className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <img 
                        src={academy.imageUrl} 
                        alt={academy.name}
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{academy.name}</h3>
                        <p className="text-sm text-gray-500 mb-2">{academy.address}</p>
                        <div className="flex flex-wrap gap-1">
                          {academy.categories.slice(0, 3).map((category, index) => (
                            <Badge key={index} color="primary" size="sm">
                              {category}
                            </Badge>
                          ))}
                          {academy.categories.length > 3 && (
                            <Badge color="neutral" size="sm">+{academy.categories.length - 3}</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Link to={`/academies/${academy.id}`}>
                      <Button variant="outline" size="sm" className="flex items-center">
                        <Eye size={16} className="mr-1" />
                        보기 / 수정
                      </Button>
                    </Link>
                    {(user?.userType === 'admin' || academy.ownerId === user?.id) && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleImageChange(academy.id)}
                          className="flex items-center text-blue-600 border-blue-300 hover:bg-blue-50"
                        >
                          <ImageIcon size={16} className="mr-1" />
                          이미지 변경
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(academy.id)}
                          className="flex items-center text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <Trash2 size={16} className="mr-1" />
                          삭제
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && editingAcademy && (
        <AcademyEditModal
          academy={editingAcademy}
          onSave={handleSaveEdit}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingAcademy(null);
          }}
        />
      )}
    </div>
  );
};

export default AcademyManagementPage;