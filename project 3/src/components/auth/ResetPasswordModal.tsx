import React, { useState } from 'react';
import { X, Mail, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';
import { supabase } from '../../config/supabase';

interface ResetPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResetPasswordModal: React.FC<ResetPasswordModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const redirectUrl = import.meta.env.DEV
        ? 'http://localhost:5173/reset-password'
        : `${window.location.origin}/reset-password`;

      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

      if (resetError) {
        console.error('Password reset error:', resetError);
        setError('비밀번호 재설정 이메일 전송에 실패했습니다.');
      } else {
        setIsSuccess(true);
      }
    } catch (err) {
      console.error('Reset password error:', err);
      setError('오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setEmail('');
    setIsSuccess(false);
    setError(null);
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
          <h2 className="text-2xl font-bold text-gray-900">비밀번호 재설정</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {!isSuccess ? (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-4">
                  가입하신 이메일 주소를 입력하시면 비밀번호 재설정 링크를 보내드립니다.
                </p>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  이메일
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 pl-10 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                    placeholder="이메일을 입력하세요"
                  />
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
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
                {isLoading ? '전송 중...' : '재설정 링크 보내기'}
              </Button>
            </form>
          ) : (
            <div className="text-center">
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
                <CheckCircle className="mx-auto mb-3 text-green-600" size={48} />
                <p className="text-sm text-gray-600 mb-2">이메일이 전송되었습니다</p>
                <p className="text-lg font-semibold text-gray-900 mb-2">{email}</p>
                <p className="text-sm text-gray-500">
                  해당 이메일이 등록되어 있다면 비밀번호 재설정 링크를 받으실 수 있습니다. 이메일을 확인해주세요.
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleReset}
                  fullWidth
                  variant="outline"
                >
                  다른 이메일로 시도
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

export default ResetPasswordModal;
