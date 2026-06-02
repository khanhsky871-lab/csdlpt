import React, { useState } from 'react';

interface LoginProps {
  onLogin: (msv: string, role: 'Student' | 'Lecturer') => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [code, setCode] = useState('N21DCCN001');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError('Mã định danh không được bỏ trống!');
      return;
    }
    setLoading(true);
    setError(null);

    fetch('http://localhost:8080/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: code.trim() })
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Mã xác thực không hợp lệ cục bộ!');
        return data;
      })
      .then(data => {
        const mappedRole = data.role === 'STUDENT' ? 'Student' : 'Lecturer';
        onLogin(code.trim(), mappedRole);
      })
      .catch(err => {
        setError(err.message || 'Lỗi kết nối máy chủ điều phối phân mảnh!');
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      <form onSubmit={handleSubmit} className="max-w-md w-full bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Học viện Công nghệ Bưu chính Viễn thông</h1>
          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Hệ thống Đăng ký học phần phân tán</p>
        </div>
        
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl">
            ⚠️ {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase block mb-1 tracking-wider">Mã số sinh viên / Giảng viên</label>
            <input 
              type="text" 
              value={code} 
              onChange={e => setCode(e.target.value)}
              placeholder="Nhập mã xác thực"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 outline-none transition-all bg-gray-50 font-mono font-bold text-gray-700"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500 uppercase block mb-1 tracking-wider">Mật khẩu truy cập</label>
            <input 
              type="password" 
              defaultValue="******" 
              disabled 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-red-700 text-white font-bold rounded-xl hover:bg-red-800 transition-colors shadow-lg shadow-red-700/20 disabled:bg-gray-300 disabled:cursor-not-allowed text-xs uppercase tracking-widest"
          >
            {loading ? 'Đang xác thực dữ liệu trạm...' : 'Đăng nhập hệ thống'}
          </button>
        </div>
      </form>
    </div>
  );
}