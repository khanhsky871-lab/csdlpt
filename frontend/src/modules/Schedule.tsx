import React, { useState, useEffect } from 'react';

interface ScheduleProps {
  user: { msv: string; role: 'Student' | 'Lecturer' };
}

const DAYS_OF_WEEK = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

export default function Schedule({ user }: ScheduleProps) {
  const [rawData, setRawData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const endpoint = user.role === 'Student'
        ? `http://localhost:8080/api/student/da-dang-ky/${user.msv}`
        : `http://localhost:8080/api/lecturer/lich-day/${user.msv}`;

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error('Không thể đồng bộ dữ liệu lịch trình từ máy chủ phân mảnh!');
        return res.json();
      })
      .then((data) => {
        setRawData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Lỗi hệ thống đường truyền cục bộ!');
        setLoading(false);
      });
  }, [user.msv, user.role]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-3">
        <div className="w-10 h-10 border-4 border-red-700 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-xs animate-pulse">Đang nạp dữ liệu phân lịch học trực tuyến...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-xs text-red-800 font-bold">
        ⚠️ Lỗi tải lịch trình: {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {user.role === 'Student' ? 'Lịch học học phần cá nhân' : 'Lịch trình điều phối giảng dạy'}
        </h2>
        <p className="text-xs text-gray-400 mt-0.5 uppercase tracking-wider font-semibold">Thời khóa biểu đồng bộ thời gian thực</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {DAYS_OF_WEEK.map((day, index) => {
          const subjectsForDay = rawData.filter((item: any) => item.LichHoc && item.LichHoc.includes(day));

          return (
            <div key={index} className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all">
              <div className="bg-slate-50 md:w-28 p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-200 font-bold text-xs text-gray-700 uppercase tracking-wider">
                {day}
              </div>
              
              <div className="flex-1 p-4">
                {subjectsForDay.length > 0 ? (
                  <div className="space-y-3">
                    {subjectsForDay.map((sub, i) => (
                      <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 border border-gray-100 p-3 rounded-lg text-xs">
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-bold text-red-700 bg-red-50 border border-red-100 px-2 py-1 rounded-md whitespace-nowrap font-mono">
                            ⏱ {sub.LichHoc.replace(day, '').trim() || 'Toàn thời gian'}
                          </span>
                          <div>
                            <p className="font-bold text-gray-800 text-sm uppercase tracking-tight">{sub.TenHP}</p>
                            <p className="text-gray-400 text-[11px] mt-0.5">
                              🚪 Địa điểm: <strong className="text-gray-600 font-mono">{sub.TenPhong || sub.MaPhong}</strong> | 🆔 Lớp: <strong className="text-gray-600 font-mono">{sub.MaLHP}</strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex items-center text-gray-400 text-xs italic">Không ghi nhận lịch trình nghiệp vụ phát sinh.</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}