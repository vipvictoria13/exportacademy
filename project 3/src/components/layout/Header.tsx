import React, { useState, useEffect } from 'react';
import { Menu, X, Search as SearchIcon, User, LogOut, Heart } from 'lucide-react';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import LoginModal from '../auth/LoginModal';
import RegisterModal from '../auth/RegisterModal';
import FindIdModal from '../auth/FindIdModal';
import ResetPasswordModal from '../auth/ResetPasswordModal';

const Header: React.FC = () => {
  const { user, login, register, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showFindIdModal, setShowFindIdModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    const checkHomePage = () => {
      setIsHomePage(window.location.pathname === '/');
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('popstate', checkHomePage);
    checkHomePage(); // Check on initial load
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  const handleLogin = async (email: string, password: string) => {
    try {
      const success = await login(email, password);
      if (success) {
        setShowLoginModal(false);
        alert('로그인 성공!');
      } else {
        alert('로그인 실패. 이메일과 비밀번호를 확인해주세요.\n\n브라우저 콘솔(F12)에서 자세한 오류를 확인할 수 있습니다.');
      }
    } catch (error) {
      console.error('Login error in header:', error);
      alert('로그인 중 오류가 발생했습니다.');
    }
  };

  const handleRegister = async (name: string, email: string, password: string, userType: 'parent' | 'academy', children?: any[]) => {
    const success = await register(name, email, password, userType, children);
    if (success) {
      setShowRegisterModal(false);
      if (children && children.length > 0) {
        alert(`회원가입 성공! 자녀 ${children.length}명이 등록되었습니다. 자동으로 로그인되었습니다.`);
      } else {
        alert('회원가입 성공! 자동으로 로그인되었습니다.');
      }
    } else {
      alert('회원가입 실패. 이미 존재하는 이메일일 수 있습니다.');
    }
  };

  const handleLogout = async () => {
    await logout();
    setShowUserMenu(false);
    alert('로그아웃되었습니다.');
  };

  // Use transparent header only on homepage when not scrolled
  const headerClasses = `fixed top-0 left-0 right-0 w-full z-[9999] transition-all duration-300 ${
    isScrolled || !isHomePage 
      ? 'bg-white shadow-md' 
      : 'bg-white/95 backdrop-blur-sm shadow-sm'
  }`;

  return (
    <header className={`${headerClasses} py-3`} style={{ position: 'fixed !important', zIndex: 50000 }}>
      <div className="container-custom">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary-800">한국교육연맹</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-base font-medium transition-colors duration-200 text-gray-700 hover:text-primary-600">
              홈
            </Link>
            <Link to="/academies" className="text-base font-medium transition-colors duration-200 text-gray-700 hover:text-primary-600">
              학원 찾기
            </Link>
            <Link to="/about" className="text-base font-medium transition-colors duration-200 text-gray-700 hover:text-primary-600">
              소개
            </Link>
            <Link to="/contact" className="text-base font-medium transition-colors duration-200 text-gray-700 hover:text-primary-600">
              문의
            </Link>
            {(user?.userType === 'academy' || user?.userType === 'admin') && (
              <>
                <Link to="/register-academy" className="text-base font-medium transition-colors duration-200 text-green-600 hover:text-green-700 font-semibold">
                  무료 학원 등록
                </Link>
                <Link to="/manage-academy" className="text-base font-medium transition-colors duration-200 text-blue-600 hover:text-blue-700 font-semibold">
                  {user?.userType === 'admin' ? '전체 학원 관리' : '학원 관리'}
                </Link>
                {user?.userType === 'admin' && (
                  <Link to="/manage-users" className="text-base font-medium transition-colors duration-200 text-purple-600 hover:text-purple-700 font-semibold">
                    회원 관리
                  </Link>
                )}
              </>
            )}
            
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors duration-200"
                >
                  <User size={20} />
                  <span className="font-medium">{user.name}</span>
                </button>
                
                {showUserMenu && (
                  <>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <div className="px-4 py-2 text-sm text-gray-500 border-b">
                      {user.userType === 'parent' ? '학부모/학생' :
                       user.userType === 'academy' ? '학원 관계자' : '마스터 관리자'}
                    </div>
                    <Link
                      to="/profile"
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <User size={16} className="mr-2" />
                      내 프로필
                    </Link>
                    <Link
                      to="/favorites"
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Heart size={16} className="mr-2" />
                      찜한 학원
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut size={16} className="mr-2" />
                      로그아웃
                    </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowRegisterModal(true)}
                >
                  회원가입
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowLoginModal(true)}
                >
                  로그인
                </Button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md focus:outline-none"
            onClick={toggleMenu}
            aria-label="메뉴 열기"
          >
            {isMenuOpen ? (
              <X className="text-gray-900" />
            ) : (
              <Menu className="text-gray-900" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-full left-0 right-0 animate-fade-in">
          <nav className="container-custom py-4 flex flex-col space-y-4">
            <Link to="/" className="text-gray-700 hover:text-primary-600 py-2 text-lg">
              홈
            </Link>
            <Link to="/academies" className="text-gray-700 hover:text-primary-600 py-2 text-lg">
              학원 찾기
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 py-2 text-lg">
              소개
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary-600 py-2 text-lg">
              문의
            </Link>
            {(user?.userType === 'academy' || user?.userType === 'admin') && (
              <>
                <Link to="/register-academy" className="text-green-600 hover:text-green-700 py-2 text-lg font-semibold">
                  무료 학원 등록
                </Link>
                <Link to="/manage-academy" className="text-blue-600 hover:text-blue-700 py-2 text-lg font-semibold">
                  {user?.userType === 'admin' ? '전체 학원 관리' : '학원 관리'}
                </Link>
                {user?.userType === 'admin' && (
                  <Link to="/manage-users" className="text-purple-600 hover:text-purple-700 py-2 text-lg font-semibold">
                    회원 관리
                  </Link>
                )}
              </>
            )}
            
            {user ? (
              <div className="space-y-4">
                <div className="text-center py-2">
                  <p className="text-gray-700 font-medium">{user.name}</p>
                  <p className="text-sm text-gray-500">
                    {user.userType === 'parent' ? '학부모/학생' :
                     user.userType === 'academy' ? '학원 관계자' : '마스터 관리자'}
                  </p>
                </div>
                <Button variant="outline" fullWidth onClick={handleLogout}>
                  로그아웃
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <Button variant="primary" fullWidth onClick={() => setShowLoginModal(true)}>
                  로그인
                </Button>
                <Button variant="outline" fullWidth onClick={() => setShowRegisterModal(true)}>
                  회원가입
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
        onSwitchToRegister={() => {
          setShowLoginModal(false);
          setShowRegisterModal(true);
        }}
        onSwitchToFindId={() => {
          setShowLoginModal(false);
          setShowFindIdModal(true);
        }}
        onSwitchToResetPassword={() => {
          setShowLoginModal(false);
          setShowResetPasswordModal(true);
        }}
      />

      {/* Register Modal */}
      <RegisterModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onRegister={handleRegister}
        onSwitchToLogin={() => {
          setShowRegisterModal(false);
          setShowLoginModal(true);
        }}
      />

      {/* Find ID Modal */}
      <FindIdModal
        isOpen={showFindIdModal}
        onClose={() => setShowFindIdModal(false)}
      />

      {/* Reset Password Modal */}
      <ResetPasswordModal
        isOpen={showResetPasswordModal}
        onClose={() => setShowResetPasswordModal(false)}
      />
    </header>
  );
};

export default Header;