import React from 'react';

interface SidebarProps {
  role: 'Student' | 'Lecturer';
  activeModule: string;
  setActiveModule: (id: string) => void;
}

export default function Sidebar({ role, activeModule, setActiveModule }: SidebarProps) {
  const studentLinks = [
    { id: 'home', title: 'Trang chủ', icon: '🏠' },
    { id: 'info', title: 'Xem thông tin', icon: '👤' },
    { id: 'reg', title: 'Đăng ký học phần', icon: '📚' },
    { id: 'schedule', title: 'Xem lịch học', icon: '📅' },
  ];

  const lecturerLinks = [
    { id: 'home', title: 'Trang chủ', icon: '🏠' },
    { id: 'classes', title: 'Xem lớp học phần', icon: '🏫' },
    { id: 'schedule', title: 'Xem lịch dạy', icon: '📆' },
    { id: 'info', title: 'Xem thông tin', icon: 'ℹ️' },
  ];

  const links = role === 'Student' ? studentLinks : lecturerLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      <div className="p-6 border-b border-gray-100 font-bold text-gray-800 text-lg">
        QL ĐÀO TẠO
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveModule(link.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
              activeModule === link.id
                ? 'bg-gray-800 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            <span className="text-lg">{link.icon}</span>
            {link.title}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-100 text-[10px] text-gray-400 text-center">
        © 2024 University Portal System
      </div>
    </aside>
  );
}