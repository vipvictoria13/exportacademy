import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import HomePage from './pages/HomePage';
import AcademiesPage from './pages/AcademiesPage';
import AcademyDetailPage from './pages/AcademyDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AcademyRegistrationPage from './pages/AcademyRegistrationPage';
import AcademyManagementPage from './pages/AcademyManagementPage';
import ProfilePage from './pages/ProfilePage';
import UserManagementPage from './pages/UserManagementPage';
import FavoritesPage from './pages/FavoritesPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/academies" element={<AcademiesPage />} />
              <Route path="/academies/:id" element={<AcademyDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/register-academy" element={<AcademyRegistrationPage />} />
              <Route path="/manage-academy" element={<AcademyManagementPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/manage-users" element={<UserManagementPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;