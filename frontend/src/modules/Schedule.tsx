import React from 'react';

const scheduleData = [
  { day: 'Thứ 2', subjects: [{ time: '07:00 - 09:00', name: 'Lập trình Web', room: 'Phòng 301-A2' }] },
  { day: 'Thứ 3', subjects: [] },
  { day: 'Thứ 4', subjects: [{ time: '09:00 - 11:30', name: 'Trí tuệ nhân tạo', room: 'Phòng 204-A2' }] },
  { day: 'Thứ 5', subjects: [] },
  { day: 'Thứ 6', subjects: [{ time: '13:00 - 15:30', name: 'An toàn bảo mật', room: 'Phòng 105-A3' }] },
  { day: 'Thứ 7', subjects: [] },
];

export default function Schedule() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Lịch học & Thời khóa biểu</h2>
        <p className="text-gray-500 text-sm">Tuần 12 (Từ 20/05 - 26/05)</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {scheduleData.map((day, index) => (
          <div key={index} className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <div className="bg-gray-50 md:w-32 p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-200">
              <span className="font-semibold text-gray-700">{day.day}</span>
            </div>
            
            <div className="flex-1 p-4">
              {day.subjects.length > 0 ? (
                <div className="space-y-3">
                  {day.subjects.map((sub, i) => (
                    <div key={i} className="flex items-center gap-4 bg-gray-50 border border-gray-100 p-3 rounded-md">
                      <div className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {sub.time}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{sub.name}</p>
                        <p className="text-xs text-gray-500">Địa điểm: {sub.room}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex items-center text-gray-400 text-sm italic">
                  Không có lịch trình
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}