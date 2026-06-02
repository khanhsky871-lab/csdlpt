import React, { useState, useEffect } from 'react';

export default function AdminManagement() {
  const [currentTab, setCurrentTab] = useState<'student' | 'lecturer' | 'class'>('student');
  const [dataList, setDataList] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Khai báo các State Form biểu mẫu cho cả 3 đối tượng danh mục
  const [studentForm, setStudentForm] = useState({ maSV: '', hoTen: '', maLopCN: '', ngaySinh: '', phai: 'Nam', diaChi: '' });
  const [lecturerForm, setLecturerForm] = useState({ maGV: '', hoTen: '', maKhoa: '', hocVi: '' });
  const [classForm, setClassForm] = useState({ maLHP: '', maHP: '', maGV: '', maPhong: '', lichHoc: '', siSoToiDa: '40' });

  const fetchCurrentData = () => {
    setLoading(true);
    setMessage(null);
    let endpoint = 'http://localhost:8080/api/admin/sinh-vien';
    if (currentTab === 'lecturer') endpoint = 'http://localhost:8080/api/admin/giang-vien';
    if (currentTab === 'class') endpoint = 'http://localhost:8080/api/admin/lop-hoc-phan';

    fetch(endpoint)
      .then(res => res.json())
      .then(data => {
        setDataList(data);
        setLoading(false);
      })
      .catch(() => {
        setMessage({ type: 'error', text: 'Lỗi nạp cơ sở dữ liệu danh mục!' });
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCurrentData();
    resetForm();
  }, [currentTab]);

  const resetForm = () => {
    setStudentForm({ maSV: '', hoTen: '', maLopCN: '', ngaySinh: '', phai: 'Nam', diaChi: '' });
    setLecturerForm({ maGV: '', hoTen: '', maKhoa: 'CNTT', hocVi: 'Thạc sĩ' });
    setClassForm({ maLHP: '', maHP: '', maGV: '', maPhong: '', lichHoc: '', siSoToiDa: '40' });
    setIsEditing(false);
  };

  // 1. Thao tác Sinh viên
  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const method = isEditing ? 'PUT' : 'POST';
    fetch('http://localhost:8080/api/admin/sinh-vien', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentForm)
    })
      .then(res => res.json())
      .then(data => {
        setMessage({ type: 'success', text: data.message });
        resetForm(); fetchCurrentData();
      })
      .catch(() => setMessage({ type: 'error', text: 'Lỗi thao tác dữ liệu sinh viên!' }));
  };

  // 2. Thao tác Giảng viên (Mới bổ sung)
  const handleSaveLecturer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lecturerForm.maGV || !lecturerForm.hoTen) {
      setMessage({ type: 'error', text: 'Mã giảng viên và Họ tên không được để trống!' });
      return;
    }
    const method = isEditing ? 'PUT' : 'POST';
    fetch('http://localhost:8080/api/admin/giang-vien', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lecturerForm)
    })
      .then(res => res.json())
      .then(data => {
        setMessage({ type: 'success', text: data.message });
        resetForm(); fetchCurrentData();
      })
      .catch(() => setMessage({ type: 'error', text: 'Lỗi ghi nhận dữ liệu giảng viên!' }));
  };

  // 3. Thao tác Lớp học phần
  const handleSaveClass = (e: React.FormEvent) => {
    e.preventDefault();
    const method = isEditing ? 'PUT' : 'POST';
    fetch('http://localhost:8080/api/admin/lop-hoc-phan', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(classForm)
    })
      .then(res => res.json())
      .then(data => {
        setMessage({ type: 'success', text: data.message });
        resetForm(); fetchCurrentData();
      })
      .catch(() => setMessage({ type: 'error', text: 'Lỗi điều phối lớp học phần!' }));
  };

  // Xử lý Xóa chung cho cả 3 Tab thực thể danh mục
  const handleDelete = (id: string) => {
    if (!window.confirm(`Xác nhận xóa bản ghi định danh: ${id}?`)) return;
    let path = 'sinh-vien?maSV=';
    if (currentTab === 'lecturer') path = 'giang-vien?maGV=';
    if (currentTab === 'class') path = 'lop-hoc-phan?maLHP=';

    fetch(`http://localhost:8080/api/admin/${path}${id}`, { method: 'DELETE' })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Lỗi ràng buộc!');
        return data;
      })
      .then(data => {
        setMessage({ type: 'success', text: data.message });
        fetchCurrentData();
      })
      .catch(err => setMessage({ type: 'error', text: err.message }));
  };

  const handleEditSelect = (item: any) => {
    setIsEditing(true);
    if (currentTab === 'student') {
      setStudentForm({ maSV: item.MaSV || '', hoTen: item.HoTen || '', maLopCN: item.MaLopCN || '', ngaySinh: item.NgaySinh ? item.NgaySinh.substring(0,10) : '', phai: item.Phai || 'Nam', diaChi: item.DiaChi || '' });
    } else if (currentTab === 'lecturer') {
      setLecturerForm({ maGV: item.MaGV || '', hoTen: item.HoTen || '', maKhoa: item.MaKhoa || 'CNTT', hocVi: item.HocVi || 'Thạc sĩ' });
    } else if (currentTab === 'class') {
      setClassForm({ maLHP: item.MaLHP || '', maHP: item.MaHP || '', maGV: item.MaGV || '', maPhong: item.MaPhong || '', lichHoc: item.LichHoc || '', siSoToiDa: item.SiSoToiDa?.toString() || '40' });
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Hệ thống Cập nhật Danh mục Thực thể</h2>
        <p className="text-xs text-gray-400">Phân hệ quản trị thực hiện trọn vẹn các thao tác dữ liệu cốt lõi (CRUD)</p>
      </div>

      <div className="flex gap-2 border-b">
        <button onClick={() => setCurrentTab('student')} className={`px-4 py-2 text-xs font-bold border-b-2 ${currentTab === 'student' ? 'border-red-700 text-red-700' : 'border-transparent text-gray-500'}`}>🎓 Quản lý Sinh viên</button>
        <button onClick={() => setCurrentTab('lecturer')} className={`px-4 py-2 text-xs font-bold border-b-2 ${currentTab === 'lecturer' ? 'border-red-700 text-red-700' : 'border-transparent text-gray-500'}`}>👨‍🏫 Quản lý Giảng viên</button>
        <button onClick={() => setCurrentTab('class')} className={`px-4 py-2 text-xs font-bold border-b-2 ${currentTab === 'class' ? 'border-red-700 text-red-700' : 'border-transparent text-gray-500'}`}>🗂️ Quản lý Lớp học phần</button>
      </div>

      {message && (
        <div className={`p-3 text-xs rounded-xl font-bold border ${message.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>{message.text}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border rounded-xl p-5 shadow-sm h-fit">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">{isEditing ? 'Chế độ cập nhật dữ liệu' : 'Thêm bản ghi mới'}</h3>
          
          {currentTab === 'student' && (
            <form onSubmit={handleSaveStudent} className="space-y-3 text-xs">
              <div><label className="block font-bold text-gray-500 mb-1">Mã Số Sinh Viên</label><input type="text" disabled={isEditing} value={studentForm.maSV} onChange={e => setStudentForm({...studentForm, maSV: e.target.value})} className="w-full p-2 border rounded bg-gray-50 font-mono font-bold" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Họ và Tên</label><input type="text" value={studentForm.hoTen} onChange={e => setStudentForm({...studentForm, hoTen: e.target.value})} className="w-full p-2 border rounded" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Lớp Danh Nghĩa</label><input type="text" value={studentForm.maLopCN} onChange={e => setStudentForm({...studentForm, maLopCN: e.target.value})} className="w-full p-2 border rounded font-mono" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Địa Chỉ</label><input type="text" value={studentForm.diaChi} onChange={e => setStudentForm({...studentForm, diaChi: e.target.value})} className="w-full p-2 border rounded" /></div>
              <button type="submit" className="w-full py-2 bg-slate-800 text-white font-bold rounded mt-2 hover:bg-slate-900">{isEditing ? 'Cập nhật' : 'Lưu dữ liệu'}</button>
            </form>
          )}

          {currentTab === 'lecturer' && (
            <form onSubmit={handleSaveLecturer} className="space-y-3 text-xs">
              <div><label className="block font-bold text-gray-500 mb-1">Mã Giảng Viên (MaGV)</label><input type="text" disabled={isEditing} value={lecturerForm.maGV} onChange={e => setLecturerForm({...lecturerForm, maGV: e.target.value})} className="w-full p-2 border rounded bg-gray-50 font-mono font-bold" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Họ và Tên Giảng Viên</label><input type="text" value={lecturerForm.hoTen} onChange={e => setLecturerForm({...lecturerForm, hoTen: e.target.value})} className="w-full p-2 border rounded" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Mã Khoa Quản Lý</label><input type="text" value={lecturerForm.maKhoa} onChange={e => setLecturerForm({...lecturerForm, maKhoa: e.target.value})} className="w-full p-2 border rounded font-mono" placeholder="Ví dụ: CNTT" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Học Vị / Chức Danh</label><input type="text" value={lecturerForm.hocVi} onChange={e => setLecturerForm({...lecturerForm, hocVi: e.target.value})} className="w-full p-2 border rounded" placeholder="Ví dụ: Tiến sĩ, Thạc sĩ" /></div>
              <button type="submit" className="w-full py-2 bg-emerald-600 text-white font-bold rounded mt-2 hover:bg-emerald-700">{isEditing ? 'Cập nhật thông tin' : 'Thêm Giảng viên'}</button>
            </form>
          )}

          {currentTab === 'class' && (
            <form onSubmit={handleSaveClass} className="space-y-3 text-xs">
              <div><label className="block font-bold text-gray-500 mb-1">Mã Lớp Học Phần (MaLHP)</label><input type="text" disabled={isEditing} value={classForm.maLHP} onChange={e => setClassForm({...classForm, maLHP: e.target.value})} className="w-full p-2 border rounded bg-gray-50 font-mono font-bold" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Mã Môn Học (MaHP)</label><input type="text" value={classForm.maHP} onChange={e => setClassForm({...classForm, maHP: e.target.value})} className="w-full p-2 border rounded font-mono" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Mã Giảng Viên Phụ Trách</label><input type="text" value={classForm.maGV} onChange={e => setClassForm({...classForm, maGV: e.target.value})} className="w-full p-2 border rounded font-mono" /></div>
              <div><label className="block font-bold text-gray-500 mb-1">Phòng Học / Lịch Học</label><input type="text" value={classForm.lichHoc} onChange={e => setClassForm({...classForm, lichHoc: e.target.value})} className="w-full p-2 border rounded" /></div>
              <button type="submit" className="w-full py-2 bg-blue-600 text-white font-bold rounded mt-2 hover:bg-blue-700">{isEditing ? 'Cập nhật lớp' : 'Khởi tạo lớp'}</button>
            </form>
          )}
          {isEditing && <button type="button" onClick={resetForm} className="w-full py-2 bg-gray-100 text-gray-600 rounded mt-1 text-xs font-bold">Hủy bỏ sửa đổi</button>}
        </div>

        <div className="lg:col-span-2 bg-white border rounded-xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-10 text-center text-xs text-gray-400 animate-pulse">⏳ Đang đọc dữ liệu...</div>
          ) : dataList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b font-bold text-gray-500 uppercase">
                    {Object.keys(dataList[0]).slice(0, 5).map(key => <th key={key} className="p-3">{key}</th>)}
                    <th className="p-3 text-center">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {dataList.map((item, idx) => {
                    const values = Object.values(item);
                    const primaryId = values[0] as string;
                    return (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 font-medium text-gray-700">
                        {values.slice(0, 5).map((val: any, i) => (
                          <td key={i} className="p-3 font-sans">
                            {val?.toString().includes('00:00') ? new Date(val).toLocaleDateString('vi-VN') : val?.toString()}
                          </td>
                        ))}
                        <td className="p-3 text-center space-x-3 whitespace-nowrap">
                          <button onClick={() => handleEditSelect(item)} className="text-blue-600 font-bold hover:underline">Sửa</button>
                          <button onClick={() => handleDelete(primaryId)} className="text-red-600 font-bold hover:underline">Xóa</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-10 text-center text-gray-400 italic text-xs">Không tìm thấy bản ghi dữ liệu hợp lệ.</div>
          )}
        </div>
      </div>
    </div>
  );
}