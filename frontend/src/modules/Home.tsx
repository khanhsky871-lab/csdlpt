import React from 'react';

const announcements = [
  { id: 1, date: '20/05/2024', title: 'Thông báo về việc đăng ký học kỳ hè 2024', category: 'Đào tạo' },
  { id: 2, date: '18/05/2024', title: 'Kế hoạch thi cuối kỳ học kỳ 2 năm học 2023-2024', category: 'Khảo thí' },
  { id: 3, date: '15/05/2024', title: 'Thông báo nộp học phí bổ sung đợt 2', category: 'Tài chính' },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Bản tin thông báo</h2>
        <p className="text-gray-500 text-sm">Cập nhật những thông tin mới nhất từ Nhà trường</p>
      </div>
      
      <div className="grid gap-4">
        {announcements.map((item) => (
          <div key={item.id} className="p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-400 transition-colors cursor-pointer flex justify-between items-center shadow-sm">
            <div className="flex gap-4 items-center">
              <span className="px-2 py-1 bg-gray-100 text-xs font-semibold text-gray-600 rounded uppercase tracking-wider">
                {item.category}
              </span>
              <h3 className="font-medium text-gray-800 hover:text-blue-600">{item.title}</h3>
            </div>
            <span className="text-sm text-gray-400">{item.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}