import React, { useState } from 'react';

export default function Login({ onLogin }: { onLogin: (msv: string, role: any) => void }) {
  const [msv, setMsv] = useState('B23DCCN424');
  const [role, setRole] = useState<'Student' | 'Lecturer'>('Student');

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Đăng Nhập</h1>
        <p className="text-center text-gray-500 mb-8 tracking-tight">Hệ thống quản lý đào tạo trực tuyến</p>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-600 block mb-1">Mã số (MSV/MGV)</label>
            <input 
              type="text" value={msv} onChange={e => setMsv(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gray-800 outline-none transition-all bg-gray-50"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-600 block mb-1">Mật khẩu</label>
            <input 
              type="password" defaultValue="123456"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gray-800 outline-none transition-all bg-gray-50"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-600 block mb-1">Vai trò</label>
            <div className="flex gap-2">
              <button 
                onClick={() => setRole('Student')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${role === 'Student' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200'}`}
              >Sinh viên</button>
              <button 
                onClick={() => setRole('Lecturer')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${role === 'Lecturer' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200'}`}
              >Giảng viên</button>
            </div>
          </div>
          <button 
            onClick={() => onLogin(msv, role)}
            className="w-full bg-gray-800 text-white py-3 rounded-xl font-bold hover:bg-gray-900 transition-all mt-4 shadow-lg shadow-gray-200"
          >
            ĐĂNG NHẬP
          </button>
        </div>
      </div>
    </div>
  );
}