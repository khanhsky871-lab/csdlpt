import React from 'react';

export default function StudentInfo() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Thông tin sinh viên</h2>
        <p className="text-gray-500 text-sm">Hồ sơ cá nhân và thông tin học vấn</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col md:flex-row gap-8">
        {/* Avatar Placeholder */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-32 h-32 bg-gray-100 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 text-4xl">
            👤
          </div>
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
            Đang học
          </span>
        </div>

        {/* Info Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-500">Họ và tên</p>
            <p className="font-medium text-gray-800">Nguyễn Văn A</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Mã sinh viên</p>
            <p className="font-medium text-gray-800">B23DCCN424</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Ngày sinh</p>
            <p className="font-medium text-gray-800">01/01/2005</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Giới tính</p>
            <p className="font-medium text-gray-800">Nam</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Khoa</p>
            <p className="font-medium text-gray-800">Công nghệ Thông tin</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Chuyên ngành</p>
            <p className="font-medium text-gray-800">Kỹ thuật Phần mềm</p>
          </div>
        </div>
      </div>
    </div>
  );
}