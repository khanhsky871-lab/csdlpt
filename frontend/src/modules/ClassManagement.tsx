import React, { useState, useEffect } from 'react';

interface ClassManagementProps {
  maGV: string;
}

export default function ClassManagement({ maGV }: ClassManagementProps) {
  const [classes, setClasses] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [loadingClasses, setLoadingClasses] = useState<boolean>(true);
  const [loadingStudents, setLoadingStudents] = useState<boolean>(false);

  useEffect(() => {
    fetch(`http://localhost:8080/api/lecturer/lich-day/${maGV}`)
      .then(res => res.json())
      .then(data => {
        setClasses(data);
        setLoadingClasses(false);
      })
      .catch(() => setLoadingClasses(false));
  }, [maGV]);

  const handleSelectClass = (maLHP: string) => {
    setSelectedClass(maLHP);
    setLoadingStudents(true);
    fetch(`http://localhost:8080/api/lecturer/danh-sach-lop/${maLHP}`)
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setLoadingStudents(false);
      })
      .catch(() => setLoadingStudents(false));
  };

  if (loadingClasses) return <div className="p-8 text-center text-xs text-gray-400">⏳ Đang đọc thông tin điều phối quản lý lớp học phần từ phân mảnh chi nhánh...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Quản lý lớp học phần phụ trách</h2>
        <p className="text-xs text-gray-500 font-mono">Mã số giảng viên công tác: {maGV}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {classes.map((cls) => (
          <div 
            key={cls.MaLHP} 
            className={`p-4 bg-white border rounded-xl shadow-sm cursor-pointer transition-all flex flex-col justify-between ${selectedClass === cls.MaLHP ? 'border-red-600 ring-2 ring-red-600/10' : 'hover:border-gray-400'}`}
            onClick={() => handleSelectClass(cls.MaLHP)}
          >
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-[10px] font-bold font-mono bg-red-50 text-red-700 px-2 py-0.5 border border-red-100 rounded">
                  {cls.MaLHP}
                </span>
              </div>
              <h4 className="font-bold text-gray-800 text-xs uppercase tracking-tight">{cls.TenHP}</h4>
              <p className="text-[10px] text-gray-400 mt-1">⏱ Lịch học: {cls.LichHoc} | 🚪 Phòng: {cls.TenPhong || cls.MaPhong}</p>
            </div>
            <div className="text-[11px] text-gray-500 mt-3 pt-2 border-t flex justify-between items-center">
              <span>Sĩ số hiện hành:</span>
              <strong className="font-mono text-gray-800">{cls.SiSoHienTai} / {cls.SiSoToiDa} SV</strong>
            </div>
          </div>
        ))}
      </div>

      {selectedClass && (
        <div className="space-y-2 pt-4 border-t">
          <h3 className="font-bold text-gray-700 text-xs uppercase tracking-wider">👥 Danh sách sinh viên đăng ký chính thức: <span className="font-mono text-red-700">{selectedClass}</span></h3>
          {loadingStudents ? (
            <div className="text-center text-xs text-gray-400 p-4">Đang truy vết hồ sơ dữ liệu phân mảnh...</div>
          ) : students.length > 0 ? (
            <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b font-bold text-gray-500 uppercase">
                    <th className="p-3">STT</th>
                    <th className="p-3">Mã số SV</th>
                    <th className="p-3">Họ và tên</th>
                    <th className="p-3">Lớp danh nghĩa</th>
                    <th className="p-3">Thời điểm đăng ký</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((st, index) => (
                    <tr key={st.MaSV} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-3 text-gray-400 font-mono">{index + 1}</td>
                      <td className="p-3 font-mono font-bold text-gray-700">{st.MaSV}</td>
                      <td className="p-3 font-semibold text-gray-800">{st.HoTen}</td>
                      <td className="p-3 text-gray-600 font-medium">{st.MaLopCN}</td>
                      <td className="p-3 text-gray-400 font-mono">{new Date(st.NgayDangKy).toLocaleString('vi-VN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-6 border-2 border-dashed rounded-xl text-center text-xs text-gray-400 italic">Chưa ghi nhận dữ liệu sinh viên ghi danh lớp học phần này.</div>
          )}
        </div>
      )}
    </div>
  );
}