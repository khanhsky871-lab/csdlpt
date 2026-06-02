import React, { useState, useEffect } from 'react';

interface CourseRegistrationProps {
  maSV: string;
}

export default function CourseRegistration({ maSV }: CourseRegistrationProps) {
  const [availableCourses, setAvailableCourses] = useState<any[]>([]);
  const [registeredCourses, setRegisteredCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetch('http://localhost:8080/api/student/lop-hoc-phan').then(res => res.json()),
      fetch(`http://localhost:8080/api/student/da-dang-ky/${maSV}`).then(res => res.json())
    ])
      .then(([openClasses, myClasses]) => {
        setAvailableCourses(openClasses);
        setRegisteredCourses(myClasses);
        setLoading(false);
      })
      .catch(() => {
        setError('Lỗi đồng bộ danh sách lớp học phần phân tán chi nhánh!');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, [maSV]);

  const handleRegister = (maLHP: string) => {
    setActionMessage(null);
    fetch('http://localhost:8080/api/student/dang-ky', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ maSV, maLHP })
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Đăng ký thất bại!');
        return data;
      })
      .then(data => {
        setActionMessage({ type: 'success', text: data.message });
        fetchData();
      })
      .catch(err => {
        setActionMessage({ type: 'error', text: err.message });
      });
  };

  const handleCancelRegister = (maLHP: string) => {
    if (!window.confirm(`Xác nhận thực hiện hủy đăng ký lớp học phần ${maLHP}?`)) return;
    setActionMessage(null);
    fetch(`http://localhost:8080/api/student/huy-dang-ky?maSV=${maSV}&maLHP=${maLHP}`, {
      method: 'DELETE'
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Hủy đăng ký thất bại!');
        return data;
      })
      .then(data => {
        setActionMessage({ type: 'success', text: data.message });
        fetchData();
      })
      .catch(err => {
        setActionMessage({ type: 'error', text: err.message });
      });
  };

  if (loading) return <div className="p-12 text-center text-xs text-gray-400 animate-pulse">⏳ Đang nạp danh sách dữ liệu lớp tín chỉ mở trực tuyến...</div>;
  if (error) return <div className="p-6 text-center text-red-600 font-semibold bg-red-50 border rounded-xl text-xs">⚠️ {error}</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Cổng đăng ký tín chỉ trực tuyến</h2>
        <p className="text-xs text-gray-500 font-mono">Mã số sinh viên thực thi: {maSV}</p>
      </div>

      {actionMessage && (
        <div className={`p-4 rounded-xl text-xs font-bold border ${actionMessage.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
          {actionMessage.type === 'success' ? '✓' : '✗'} {actionMessage.text}
        </div>
      )}

      <div className="space-y-2">
        <h3 className="font-bold text-gray-700 text-xs uppercase tracking-wider">📌 Lớp học phần đang mở đăng ký</h3>
        <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50 border-b font-bold text-gray-500 uppercase">
                <th className="p-3">Mã LHP</th>
                <th className="p-3">Tên học phần</th>
                <th className="p-3 text-center">Số TC</th>
                <th className="p-3">Thời khóa biểu</th>
                <th className="p-3 text-center">Sĩ số</th>
                <th className="p-3 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {availableCourses.map((course) => {
                const isFull = course.SiSoHienTai >= course.SiSoToiDa;
                const isPicked = registeredCourses.some(rc => rc.MaLHP === course.MaLHP);
                return (
                  <tr key={course.MaLHP} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-3 font-mono font-bold text-blue-600">{course.MaLHP}</td>
                    <td className="p-3 font-semibold text-gray-800">{course.TenHP}</td>
                    <td className="p-3 text-center text-gray-600">{course.SoTC}</td>
                    <td className="p-3 text-gray-500">{course.LichHoc}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${isFull ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {course.SiSoHienTai} / {course.SiSoToiDa}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      {isPicked ? (
                        <span className="text-blue-600 font-bold"> Đã chọn</span>
                      ) : (
                        <button 
                          onClick={() => handleRegister(course.MaLHP)} 
                          disabled={isFull}
                          className="px-3 py-1 bg-slate-800 text-white text-[11px] rounded font-bold hover:bg-slate-950 disabled:bg-gray-200 disabled:text-gray-400"
                        >
                          {isFull ? 'Hết chỗ' : 'Đăng ký'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-bold text-gray-700 text-xs uppercase tracking-wider">🛒 Kết quả đăng ký học phần hiện hành</h3>
        {registeredCourses.length > 0 ? (
          <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b font-bold text-gray-500 uppercase">
                  <th className="p-3">Mã LHP</th>
                  <th className="p-3">Tên môn học</th>
                  <th className="p-3 text-center">Số TC</th>
                  <th className="p-3">Địa điểm lớp học</th>
                  <th className="p-3 text-center">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {registeredCourses.map((rc) => (
                  <tr key={rc.MaLHP} className="border-b border-gray-100 hover:bg-red-50/20">
                    <td className="p-3 font-mono text-gray-600">{rc.MaLHP}</td>
                    <td className="p-3 font-bold text-gray-800">{rc.TenHP}</td>
                    <td className="p-3 text-center text-gray-600">{rc.SoTC}</td>
                    <td className="p-3 text-gray-500">🚪 {rc.TenPhong || rc.MaPhong}</td>
                    <td className="p-3 text-center">
                      <button onClick={() => handleCancelRegister(rc.MaLHP)} className="px-2 py-0.5 bg-red-50 hover:bg-red-100 text-red-700 text-[11px] border border-red-200 rounded font-bold transition-all">
                        Hủy lớp
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4 border-2 border-dashed rounded-xl text-center text-gray-400 text-xs italic">Chưa ghi nhận lịch sử dữ liệu đăng ký học phần.</div>
        )}
      </div>
    </div>
  );
}