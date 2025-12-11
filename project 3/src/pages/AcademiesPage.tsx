import React, { useEffect } from 'react';
import AcademyList from '../components/academies/AcademyList';

const AcademiesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <AcademyList />
    </div>
  );
};

export default AcademiesPage;