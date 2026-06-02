import React, { useState, useEffect } from 'react';

export default function AdminManagement() {
  const [currentTab, setCurrentTab] = useState<'student' | 'lecturer' | 'class'>('student');
  const [dataList, setDataList] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Khai báo các State Form biểu mẫu nhập liệu
  const [studentForm, setStudentForm] = useState({ maSV: '', hoTen: '', maLopCN: '', ngaySinh: '', phai: '', diaChi: '' });
  const [isEditing, setIsEditing] = useState<boolean>(false);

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
        setMessage({ type: 'error', text: 'Lỗi nạp cơ sở dữ liệu danh mục cục bộ!' });
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCurrentData();
    resetForm();
  }, [currentTab]);

  const resetForm = () => {
    setStudentForm({ maSV: '', hoTen: '', maLopCN: '', ngaySinh: '', phai: 'Nam', diaChi: '' });
    setIsEditing(false);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentForm.maSV || !studentForm.hoTen) {
      setMessage({ type: 'error', text: 'Mã số và Họ tên không được bỏ trống!' });
      return;
    }

    const method = isEditing ? 'PUT' : 'POST';
    fetch('http://localhost:8080/api/admin/sinh-vien', {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentForm)
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Thao tác dữ liệu thất bại!');
        return data;
      })
      .then((data) => {
        setMessage({ type: 'success', text: data.message });
        resetForm();
        fetchCurrentData();
      })
      .catch(err => setMessage({ type: 'error', text: err.message }));
  };

  const handleDelete = (id: string) => {
    if (!window.confirm(`Xác nhận xóa bản ghi có mã định danh: ${id}?`)) return;
    
    let url = `http://localhost:8080/api/admin/sinh-vien?maSV=${id}`;
    fetch(url, { method: 'DELETE' })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Không thể xóa bản ghi do ràng buộc toàn vẹn!');
        return data;
      })
      .then((data) => {
        setMessage({ type: 'success', text: data.message });
        fetchCurrentData();
      })
      .catch(err => setMessage({ type: 'error', text: err.message }));
  };

  const handleEditSelect = (item: any) => {
    setIsEditing(true);
    setStudentForm({
      maSV: item.MaSV || '',
      hoTen: item.HoTen || '',
      maLopCN: item.MaLopCN || '',
      ngaySinh: item.NgaySinh ? item.NgaySinh.substring(0, 10) : '',
      phai: item.Phai || 'Nam',
      diaChi: item.DiaChi || ''
    });
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Hệ thống Cập nhật Danh mục Thực thể</h2>
        <p className="text-xs text-gray-400">Phân hệ bổ sung thực hiện các thao tác dữ liệu cốt lõi (CRUD)</p>
      </div>

      {/* Điều hướng Tab thực thể */}
      <div className="flex gap-2 border-b">
        <button onClick={() => setCurrentTab('student')} className={`px-4 py-2 text-xs font-bold border-b-2 ${currentTab === 'student' ? 'border-red-700 text-red-700' : 'border-transparent text-gray-500'}`}>
          🎓 Quản lý Sinh viên
        </button>
        <button onClick={() => setCurrentTab('lecturer')} className={`px-4 py-2 text-xs font-bold border-b-2 ${currentTab === 'lecturer' ? 'border-red-700 text-red-700' : 'border-transparent text-gray-500'}`}>
          👨‍🏫 Danh sách Giảng viên
        </button>
        <button onClick={() => setCurrentTab('class')} className={`px-4 py-2 text-xs font-bold border-b-2 ${currentTab === 'class' ? 'border-red-700 text-red-700' : 'border-transparent text-gray-500'}`}>
          🗂️ Danh sách Lớp học phần
        </button>
      </div>

      {message && (
        <div className={`p-3 text-xs rounded-xl font-bold border ${message.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Biểu mẫu Thêm/Sửa (Chỉ minh họa đầy đủ cho Sinh Viên theo nghiệp vụ CRUD mẫu) */}
        <div className="bg-white border rounded-xl p-5 shadow-sm h-fit">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
            {currentTab !== 'student' ? 'Biểu mẫu thông tin danh mục' : isEditing ? 'Cập nhật Sinh viên' : 'Thêm Sinh viên mới'}
          </h3>
          
          {currentTab === 'student' ? (
            <form onSubmit={handleSaveStudent} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-500 mb-1">Mã Số Sinh Viên</label>
                <input type="text" disabled={isEditing} value={studentForm.maSV} onChange={e => setStudentForm({...studentForm, maSV: e.target.value})} className="w-full p-2 border rounded bg-gray-50 font-mono font-bold" />
              </div>
              <div>
                <label className="block font-bold text-gray-500 mb-1">Họ và Tên</label>
                <input type="text" value={studentForm.hoTen} onChange={e => setStudentForm({...studentForm, hoTen: e.target.value})} className="w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block font-bold text-gray-500 mb-1">Lớp Chuyên Ngành</label>
                <input type="text" value={studentForm.maLopCN} onChange={e => setStudentForm({...studentForm, maLopCN: e.target.value})} className="w-full p-2 border rounded font-mono" />
              </div>
              <div>
                <label className="block font-bold text-gray-500 mb-1">Địa Chỉ</label>
                <input type="text" value={studentForm.diaChi} onChange={e => setStudentForm({...studentForm, diaChi: e.target.value})} className="w-full p-2 border rounded" />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-1 py-2 bg-slate-800 text-white font-bold rounded hover:bg-slate-900">
                  {isEditing ? 'Cập nhật' : 'Lưu lại'}
                </button>
                {isEditing && (
                  <button type="button" onClick={resetForm} className="px-3 py-2 bg-gray-100 text-gray-600 rounded hover:bg-gray-200">
                    Hủy
                  </button>
                )}
              </div>
            </form>
          ) : (
            <p className="text-xs text-gray-400 italic">Dữ liệu thực thể mang tính chất danh mục dùng chung từ tiến trình nhân bản (Replication). Chức năng thêm sửa xóa thực hiện tại Site Trung Tâm.</p>
          )}
        </div>

        {/* Bảng dữ liệu hiển thị hiện tại */}
        <div className="lg:col-span-2 bg-white border rounded-xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-10 text-center text-xs text-gray-400 animate-pulse">⏳ Đang đọc sơ đồ cấu trúc dữ liệu...</div>
          ) : dataList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b font-bold text-gray-500 uppercase">
                    {Object.keys(dataList[0]).slice(0, 4).map(key => <th key={key} className="p-3">{key}</th>)}
                    {currentTab === 'student' && <th className="p-3 text-center">Thao tác</th>}
                  </tr>
                </thead>
                <tbody>
                  {dataList.map((item, idx) => {
                    const values = Object.values(item);
                    const primaryId = values[0] as string;
                    return (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 font-medium text-gray-700">
                        {values.slice(0, 4).map((val: any, i) => (
                          <td key={i} className="p-3 font-sans">
                            {val?.toString().includes('00:00') ? new Date(val).toLocaleDateString('vi-VN') : val?.toString()}
                          </td>
                        ))}
                        {currentTab === 'student' && (
                          <td className="p-3 text-center space-x-2">
                            <button onClick={() => handleEditSelect(item)} className="text-blue-600 font-bold hover:underline">Sửa</button>
                            <button onClick={() => handleDelete(primaryId)} className="text-red-600 font-bold hover:underline">Xóa</button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-10 text-center text-gray-400 italic text-xs">Không tìm thấy bản ghi dữ liệu hợp lệ tại phân mảnh.</div>
          )}
        </div>
      </div>
    </div>
  );
}