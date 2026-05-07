import React, { useState } from 'react';

const availableCourses = [
  { id: 'INT1306', name: 'Lập trình Web', credits: 3, teacher: 'Trần Văn B', slots: '45/60' },
  { id: 'INT1408', name: 'Trí tuệ nhân tạo', credits: 3, teacher: 'Lê Thị C', slots: '50/50' },
  { id: 'INT1340', name: 'An toàn bảo mật hệ thống thông tin', credits: 3, teacher: 'Phạm Văn D', slots: '20/60' },
];

export default function CourseRegistration() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Đăng ký học phần</h2>
          <p className="text-gray-500 text-sm">Học kỳ II - Năm học 2023-2024</p>
        </div>
        <button 
          className="bg-gray-800 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors disabled:bg-gray-300"
          disabled={selected.length === 0}
        >
          Lưu đăng ký ({selected.length})
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
              <th className="p-4 w-12 text-center">Chọn</th>
              <th className="p-4">Mã HP</th>
              <th className="p-4">Tên học phần</th>
              <th className="p-4 text-center">Tín chỉ</th>
              <th className="p-4">Giảng viên</th>
              <th className="p-4 text-center">Sĩ số</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {availableCourses.map(course => {
              const isFull = course.slots.split('/')[0] === course.slots.split('/')[1];
              return (
                <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-center">
                    <input 
                      type="checkbox" 
                      disabled={isFull}
                      checked={selected.includes(course.id)}
                      onChange={() => toggleSelect(course.id)}
                      className="w-4 h-4 accent-gray-800 cursor-pointer"
                    />
                  </td>
                  <td className="p-4 font-medium text-gray-800">{course.id}</td>
                  <td className="p-4 text-gray-700">{course.name}</td>
                  <td className="p-4 text-center text-gray-600">{course.credits}</td>
                  <td className="p-4 text-gray-600">{course.teacher}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${isFull ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
                      {course.slots}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}