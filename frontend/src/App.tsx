import React, { useState } from 'react';
import Login from './modules/Login';
import Home from './modules/Home';
import StudentInfo from './modules/StudentInfo';
import CourseRegistration from './modules/CourseRegistration';
import Schedule from './modules/Schedule';
import ClassManagement from './modules/ClassManagement';
import AdminManagement from './modules/AdminManagement';

export default function App() {
  // [CƠ CHẾ GIỮ ĐĂNG NHẬP]: Khởi tạo State đọc trực tiếp từ bộ nhớ trình duyệt
  const [user, setUser] = useState<{ msv: string; role: 'Student' | 'Lecturer' } | null>(() => {
    const savedUser = localStorage.getItem('qldt_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [activeModule, setActiveModule] = useState('home');

  const handleLogin = (msv: string, role: 'Student' | 'Lecturer') => {
    const userData = { msv, role };
    setUser(userData);
    // Lưu vào localStorage để khi F5 không bị mất dữ liệu
    localStorage.setItem('qldt_user', JSON.stringify(userData));
    setActiveModule('home');
  };

  const handleLogout = () => {
    setUser(null);
    // Xóa sạch dấu vết phiên đăng nhập khi bấm nút🚪
    localStorage.removeItem('qldt_user');
  };

  if (!user) return <Login onLogin={handleLogin} />;

  const isCentralAdmin = user.msv.toUpperCase().startsWith('ADMIN') || user.msv.toUpperCase() === 'GV00';

  const renderContent = () => {
    switch (activeModule) {
      case 'home': return <Home user={user} />;
      case 'info': return <StudentInfo user={user} />;
      case 'reg': return <CourseRegistration maSV={user.msv} />;
      case 'schedule': return <Schedule user={user} />;
      case 'classes': return <ClassManagement maGV={user.msv} />;
      case 'crud': return <AdminManagement />;
      default: return <Home user={user} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar thanh điều hướng tác vụ */}
      <div className="w-64 bg-slate-900 text-white flex flex-col justify-between p-4 border-r border-slate-800">
        <div className="space-y-6">
          <div className="p-2 border-b border-slate-800">
            <h1 className="font-bold text-sm tracking-tight text-red-500 uppercase">PTIT Phân Tán Portal</h1>
          </div>
          <nav className="space-y-1 flex flex-col text-xs font-bold text-slate-400">
            <button onClick={() => setActiveModule('home')} className={`p-3 text-left rounded-xl transition-all ${activeModule === 'home' ? 'bg-red-700 text-white' : 'hover:bg-slate-800'}`}>📢 Trang chủ điều hành</button>
            <button onClick={() => setActiveModule('info')} className={`p-3 text-left rounded-xl transition-all ${activeModule === 'info' ? 'bg-red-700 text-white' : 'hover:bg-slate-800'}`}>👤 Thông tin cá nhân</button>
            {user.role === 'Student' && (
              <>
                <button onClick={() => setActiveModule('reg')} className={`p-3 text-left rounded-xl transition-all ${activeModule === 'reg' ? 'bg-red-700 text-white' : 'hover:bg-slate-800'}`}>📝 Đăng ký học phần</button>
                <button onClick={() => setActiveModule('schedule')} className={`p-3 text-left rounded-xl transition-all ${activeModule === 'schedule' ? 'bg-red-700 text-white' : 'hover:bg-slate-800'}`}>⏱ Thời khóa biểu tuần</button>
              </>
            )}
            {user.role === 'Lecturer' && (
              <button onClick={() => setActiveModule('classes')} className={`p-3 text-left rounded-xl transition-all ${activeModule === 'classes' ? 'bg-red-700 text-white' : 'hover:bg-slate-800'}`}>👨‍🏫 Quản lý lịch giảng dạy</button>
            )}
            {isCentralAdmin && (
              <button onClick={() => setActiveModule('crud')} className={`p-3 text-left rounded-xl border border-dashed border-red-900/50 transition-all ${activeModule === 'crud' ? 'bg-red-700 text-white' : 'text-yellow-400 hover:bg-slate-800'}`}>⚙ Cập nhật Danh mục (CRUD)</button>
            )}
          </nav>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b flex justify-between items-center px-8 shadow-sm">
          <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Học kỳ II - Năm học 2025-2026</div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-mono font-bold text-gray-800">{user.msv}</p>
              <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest">{user.role === 'Student' ? 'Sinh viên' : 'Giảng viên Hội đồng'}</p>
            </div>
            <button onClick={handleLogout} className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center hover:bg-red-50 text-gray-500 hover:text-red-600 transition-all border">🚪</button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
}