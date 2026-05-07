import React from 'react';

const teachingClasses = [
  { id: 'INT1306-01', name: 'Lập trình Web', students: 58, schedule: 'Thứ 2 (Ca 1)' },
  { id: 'INT1306-02', name: 'Lập trình Web', students: 60, schedule: 'Thứ 3 (Ca 2)' },
  { id: 'INT1408-01', name: 'Trí tuệ nhân tạo', students: 45, schedule: 'Thứ 4 (Ca 1)' },
];

export default function ClassManagement() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Lớp học phần giảng dạy</h2>
        <p className="text-gray-500 text-sm">Quản lý danh sách lớp và sinh viên</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachingClasses.map((cls) => (
          <div key={cls.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:border-gray-300 transition-all">
            <div className="flex justify-between items-start mb-4">
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded">
                {cls.id}
              </span>
              <button className="text-gray-400 hover:text-gray-800">⋮</button>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-800 mb-1">{cls.name}</h3>
            <p className="text-sm text-gray-500 mb-4">Lịch: {cls.schedule}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="text-sm text-gray-600">
                Sĩ số: <span className="font-medium text-gray-800">{cls.students}</span>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                Xem DS
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}