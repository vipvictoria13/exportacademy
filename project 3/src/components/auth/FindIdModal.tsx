import React, { useState } from 'react';
import { X, Mail, User } from 'lucide-react';
import Button from '../ui/Button';
import { supabase } from '../../config/supabase';

interface FindIdModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FindIdModal: React.FC<FindIdModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [foundEmail, setFoundEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setFoundEmail(null);

    try {
      const { data, error: queryError } = await supabase
        .from('user_profiles')
        .select('email')
        .eq('name', name)
        .maybeSingle();

      if (queryError) {
        setError('조회 중 오류가 발생했습니다.');
        setIsLoading(false);
        return;
      }

      if (data) {
        setFoundEmail(data.email);
      } else {
        setError('등록된 사용자를 찾을 수 없습니다.');
      }
    } catch (err) {
      setError('조회 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setName('');
    setFoundEmail(null);
    setError(null);
  };

  const maskEmail = (email: string) => {
    const [localPart, domain] = email.split('@');
    const visibleLength = Math.min(3, localPart.length);
    const masked = localPart.substring(0, visibleLength) + '*'.repeat(localPart.length - visibleLength);
    return `${masked}@${domain}`;
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 p-4"
      style={{
        zIndex: 2147483647,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        minWidth: '100vw'
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-md"
        style={{
          zIndex: 2147483647,
          maxHeight: '90vh',
          overflowY: 'auto',
          margin: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">이메일 찾기</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {!foundEmail ? (
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  이름
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 pl-10 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                    placeholder="등록된 이름을 입력하세요"
                  />
                  <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                fullWidth
                disabled={isLoading}
              >
                {isLoading ? '조회 중...' : '이메일 찾기'}
              </Button>
            </form>
          ) : (
            <div className="text-center">
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
                <Mail className="mx-auto mb-3 text-green-600" size={48} />
                <p className="text-sm text-gray-600 mb-2">등록된 이메일</p>
                <p className="text-lg font-semibold text-gray-900">{maskEmail(foundEmail)}</p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleReset}
                  fullWidth
                  variant="outline"
                >
                  다시 찾기
                </Button>
                <Button
                  onClick={onClose}
                  fullWidth
                >
                  확인
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindIdModal;
