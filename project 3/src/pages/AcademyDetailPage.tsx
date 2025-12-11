import React, { useEffect } from 'react';
import AcademyDetail from '../components/academies/AcademyDetail';

const AcademyDetailPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <AcademyDetail />
    </div>
  );
};

export default AcademyDetailPage;