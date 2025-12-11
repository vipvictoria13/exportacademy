import React, { useState } from 'react';
import { X, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Button from '../ui/Button';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
  onSwitchToRegister: () => void;
  onSwitchToFindId: () => void;
  onSwitchToResetPassword: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  onSwitchToRegister,
  onSwitchToFindId,
  onSwitchToResetPassword
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
      setEmail('');
      setPassword('');
    }, 1000);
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
          <h2 className="text-2xl font-bold text-gray-900">로그인</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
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

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              비밀번호
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pl-10 pr-10 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                placeholder="비밀번호를 입력하세요"
              />
              <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={onSwitchToFindId}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              이메일 찾기
            </button>
            <button
              type="button"
              onClick={onSwitchToResetPassword}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              비밀번호 찾기
            </button>
          </div>

          <Button
            type="submit"
            fullWidth
            disabled={isLoading}
            className="mb-4"
          >
            {isLoading ? '로그인 중...' : '로그인'}
          </Button>

          <div className="text-center">
            <p className="text-gray-600 text-sm">
              계정이 없으신가요?{' '}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                회원가입
              </button>
            </p>
          </div>
        </form>

        <div className="px-6 pb-6">
          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              데모 계정:<br/>
              학부모: demo@example.com / password123<br/>
              학원: academy@example.com / password123<br/>
              관리자: admin@koreaedu.kr / masteradmin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;