import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

interface Child {
  id: string;
  name: string;
  birthYear: string;
  school: string;
  grade: string;
}

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (name: string, email: string, password: string, userType: 'parent' | 'academy', children?: Child[]) => void;
  onSwitchToLogin: () => void;
}

const RegisterModal: React.FC<RegisterModalProps> = ({
  isOpen,
  onClose,
  onRegister,
  onSwitchToLogin
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState<'parent' | 'academy'>('parent');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [children, setChildren] = useState<Child[]>([]);

  if (!isOpen) return null;

  const validatePassword = (password: string): { isValid: boolean; message: string } => {
    if (password.length < 8) {
      return { isValid: false, message: '비밀번호는 최소 8자 이상이어야 합니다.' };
    }

    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

    if (!hasLowerCase) {
      return { isValid: false, message: '비밀번호에 소문자를 포함해야 합니다.' };
    }
    if (!hasNumber) {
      return { isValid: false, message: '비밀번호에 숫자를 포함해야 합니다.' };
    }
    if (!hasSpecialChar) {
      return { isValid: false, message: '비밀번호에 특수문자를 포함해야 합니다.' };
    }

    return { isValid: true, message: '' };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check all required fields
    if (!name.trim()) {
      alert('이름을 입력해주세요.');
      return;
    }

    if (!email.trim()) {
      alert('이메일을 입력해주세요.');
      return;
    }

    if (!password.trim()) {
      alert('비밀번호를 입력해주세요.');
      return;
    }

    if (!confirmPassword.trim()) {
      alert('비밀번호 확인을 입력해주세요.');
      return;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      alert(passwordValidation.message);
      return;
    }

    if (password !== confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    setIsLoading(true);

    // Simulate registration process
    setTimeout(() => {
      onRegister(name, email, password, userType, children);
      setIsLoading(false);
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setChildren([]);
    }, 1000);
  };


  const addChild = () => {
    const newChild: Child = {
      id: Date.now().toString(),
      name: '',
      birthYear: '',
      school: '',
      grade: ''
    };
    setChildren([...children, newChild]);
  };

  const removeChild = (id: string) => {
    setChildren(children.filter(child => child.id !== id));
  };

  const updateChild = (id: string, field: keyof Child, value: string) => {
    setChildren(children.map(child =>
      child.id === id ? { ...child, [field]: value } : child
    ));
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
          <h2 className="text-2xl font-bold text-gray-900">회원가입</h2>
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
              회원 유형
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setUserType('parent')}
                className={`p-3 rounded-md border text-sm font-medium transition-all duration-200 ${
                  userType === 'parent'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                학부모/학생
              </button>
              <button
                type="button"
                onClick={() => setUserType('academy')}
                className={`p-3 rounded-md border text-sm font-medium transition-all duration-200 ${
                  userType === 'academy'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                학원 관계자
              </button>
            </div>
          </div>

          <div className="mb-4">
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
                placeholder="이름을 입력하세요"
              />
              <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
            </div>
          </div>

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

          <div className="mb-4">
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
                minLength={8}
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
            <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-xs font-medium text-blue-900 mb-2">비밀번호 요구사항:</p>
              <ul className="text-xs space-y-1">
                <li className={`flex items-center ${password && password.length >= 8 ? 'text-green-600' : 'text-gray-600'}`}>
                  <span className="mr-1">{password && password.length >= 8 ? '✓' : '○'}</span>
                  최소 8자 이상
                </li>
                <li className={`flex items-center ${password && /[a-z]/.test(password) ? 'text-green-600' : 'text-gray-600'}`}>
                  <span className="mr-1">{password && /[a-z]/.test(password) ? '✓' : '○'}</span>
                  소문자 포함 (a-z)
                </li>
                <li className={`flex items-center ${password && /[0-9]/.test(password) ? 'text-green-600' : 'text-gray-600'}`}>
                  <span className="mr-1">{password && /[0-9]/.test(password) ? '✓' : '○'}</span>
                  숫자 포함 (0-9)
                </li>
                <li className={`flex items-center ${password && /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? 'text-green-600' : 'text-gray-600'}`}>
                  <span className="mr-1">{password && /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? '✓' : '○'}</span>
                  특수문자 포함 (!@#$%^&* 등)
                </li>
              </ul>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              비밀번호 확인
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-3 pl-10 pr-10 rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
                placeholder="비밀번호를 다시 입력하세요"
                minLength={8}
              />
              <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {userType === 'parent' && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  자녀 정보 (선택사항)
                </label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addChild}
                  className="flex items-center gap-1"
                >
                  <Plus size={16} />
                  자녀 추가
                </Button>
              </div>

              {children.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">
                  자녀 정보를 추가하면 맞춤형 학원 추천을 받을 수 있습니다.
                </p>
              )}

              {children.map((child, index) => (
                <div key={child.id} className="mb-4 p-3 bg-white rounded-md border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">자녀 {index + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeChild(child.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <input
                        type="text"
                        value={child.name}
                        onChange={(e) => updateChild(child.id, 'name', e.target.value)}
                        className="w-full p-2 text-sm rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="자녀 이름"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={child.birthYear}
                        onChange={(e) => updateChild(child.id, 'birthYear', e.target.value)}
                        className="w-full p-2 text-sm rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="출생년도 (예: 2010)"
                        maxLength={4}
                      />
                      <input
                        type="text"
                        value={child.grade}
                        onChange={(e) => updateChild(child.id, 'grade', e.target.value)}
                        className="w-full p-2 text-sm rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="학년 (예: 중2)"
                      />
                    </div>

                    <div>
                      <input
                        type="text"
                        value={child.school}
                        onChange={(e) => updateChild(child.id, 'school', e.target.value)}
                        className="w-full p-2 text-sm rounded-md border border-gray-300 focus:border-primary-300 focus:ring-2 focus:ring-primary-200"
                        placeholder="학교명"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={
              isLoading ||
              !name.trim() ||
              !email.trim() ||
              !password.trim() ||
              !confirmPassword.trim() ||
              !validatePassword(password).isValid ||
              password !== confirmPassword
            }
            className="mb-4"
          >
            {isLoading ? '가입 중...' : '회원가입'}
          </Button>

          <div className="text-center">
            <p className="text-gray-600 text-sm">
              이미 계정이 있으신가요?{' '}
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                로그인
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;