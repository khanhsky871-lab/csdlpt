import React, { useState, useEffect } from 'react';

interface StudentInfoProps {
  user: { msv: string; role: 'Student' | 'Lecturer' };
}

export default function StudentInfo({ user }: StudentInfoProps) {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch('http://localhost:8080/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: user.msv }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Không thể đồng bộ hồ sơ lưu trữ gốc!');
        return res.json();
      })
      .then((data) => {
        setProfile(data.info);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Lỗi truy xuất dữ liệu phân mảnh!');
        setLoading(false);
      });
  }, [user.msv]);

  if (loading) return <div className="p-12 text-center text-xs text-gray-400 animate-pulse">⏳ Đang đọc thông tin hồ sơ lý lịch cá nhân...</div>;
  if (error) return <div className="p-6 text-center text-red-600 font-semibold bg-red-50 border rounded-xl text-xs">⚠️ {error}</div>;

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {user.role === 'Student' ? 'Hồ sơ lý lịch sinh viên' : 'Thông tin nhân sự giảng viên'}
        </h2>
        <p className="text-gray-400 text-xs uppercase tracking-wider mt-0.5 font-semibold">Trích xuất trực tiếp từ cơ sở dữ liệu chi nhánh</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col md:flex-row gap-8 shadow-sm">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-24 h-24 bg-gray-50 border rounded-full flex items-center justify-center text-3xl shadow-inner">
            {user.role === 'Student' ? '🎓' : '👨‍🏫'}
          </div>
          <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded-full ${user.role === 'Student' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>
            {user.role === 'Student' ? (profile?.TrangThaiHocTap || 'Chính quy') : 'Biên chế'}
          </span>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Họ và tên</p>
            <p className="font-bold text-gray-800 text-base mt-0.5">{profile?.HoTen || 'Chưa cập nhật'}</p>
          </div>

          <div>
            <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Mã số định danh</p>
            <p className="font-mono font-bold text-red-700 bg-red-50/50 border border-red-100 px-2 py-0.5 rounded inline-block mt-0.5">
              {user.role === 'Student' ? profile?.MaSV : profile?.MaGV}
            </p>
          </div>

          {user.role === 'Student' && (
            <>
              <div>
                <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Ngày sinh</p>
                <p className="font-bold text-gray-700 mt-0.5">{profile?.NgaySinh ? new Date(profile.NgaySinh).toLocaleDateString('vi-VN') : 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Giới tính</p>
                <p className="font-bold text-gray-700 mt-0.5">{profile?.Phai || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Lớp chuyên ngành</p>
                <p className="font-bold text-gray-700 font-mono mt-0.5">{profile?.MaLopCN || 'N/A'}</p>
              </div>
            </>
          )}

          {user.role === 'Lecturer' && (
            <>
              <div>
                <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Học vị công tác</p>
                <p className="font-bold text-gray-700 mt-0.5">{profile?.HocVi || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Mã khoa quản lý</p>
                <p className="font-bold text-gray-700 font-mono mt-0.5">{profile?.MaKhoa || 'N/A'}</p>
              </div>
            </>
          )}

          <div className="md:col-span-2">
            <p className="text-gray-400 font-semibold uppercase tracking-wider text-[10px]">Địa chỉ cư trú</p>
            <p className="font-bold text-gray-700 mt-0.5">{profile?.DiaChi || 'Dữ liệu nội bộ hệ thống chi nhánh'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}