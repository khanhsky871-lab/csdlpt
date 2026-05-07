import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Login from './modules/Login';
import Home from './modules/Home';

// Import các file module mới tạo
import StudentInfo from './modules/StudentInfo';
import CourseRegistration from './modules/CourseRegistration';
import Schedule from './modules/Schedule';
import ClassManagement from './modules/ClassManagement';

export default function App() {
  const [user, setUser] = useState<{ msv: string; role: 'Student' | 'Lecturer' } | null>(null);
  const [activeModule, setActiveModule] = useState('home');

  const handleLogin = (msv: string, role: 'Student' | 'Lecturer') => {
    setUser({ msv, role });
    setActiveModule('home'); // Luôn vào trang Home trước
  };

  if (!user) return <Login onLogin={handleLogin} />;

  // Chỉ giữ lại một hàm renderContent hoàn chỉnh
  const renderContent = () => {
    switch (activeModule) {
      case 'home': return <Home />;
      case 'info': return <StudentInfo />;
      case 'reg': return <CourseRegistration />;
      case 'schedule': return <Schedule />;
      case 'classes': return <ClassManagement />;
      default: return <Home />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar 
        role={user.role} 
        activeModule={activeModule} 
        setActiveModule={setActiveModule} 
      />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex justify-between items-center px-8">
          <div className="text-sm font-medium text-gray-500">
            Học kỳ II - Năm học 2023-2024
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-800">{user.msv}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-tighter">{user.role}</p>
            </div>
            <button 
              onClick={() => setUser(null)}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 text-gray-600 transition-colors"
              title="Đăng xuất"
            >
              🚪
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}