import React, { useState } from 'react';

interface HomeProps {
  user: { msv: string; role: 'Student' | 'Lecturer' };
}

export default function Home({ user }: HomeProps) {
  // Trạng thái điều hướng phân hệ chức năng
  const [activeTab, setActiveTab] = useState<string>('announcement');
  const [reportData, setReportData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Danh mục thông báo nội bộ quy chuẩn tại máy trạm chi nhánh
  const localAnnouncements = [
    { id: 1, date: '02/06/2026', title: 'Thông báo mở cổng Đăng ký học phần chính thức Học kỳ II (2025-2026)', dept: 'Phòng Đào tạo' },
    { id: 2, date: '28/05/2026', title: 'Kế hoạch rà soát danh sách sinh viên đủ điều kiện thực tập tốt nghiệp', dept: 'Phòng Chính trị & CTSV' },
    { id: 3, date: '20/05/2026', title: 'Lịch thu học phí tín chỉ bổ sung thông qua cổng thanh toán số chi nhánh', dept: 'Phòng Tài chính - Kế toán' },
  ];

  // Hàm gọi báo cáo tổng hợp - CHỈ kích hoạt khi có quyền Quản trị trung tâm
  const handleLoadGlobalReport = (reportId: number, tabName: string) => {
    setActiveTab(tabName);
    setLoading(true);
    setError(null);
    setReportData([]);

    fetch(`http://localhost:8080/api/admin/bao-cao/${reportId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Cơ sở dữ liệu trạm đối tác đang ngoại tuyến hoặc Linked Server bị ngắt kết nối!');
        return res.json();
      })
      .then((data) => {
        setReportData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Lỗi thực thi truy vấn phân tán toàn trường!');
        setLoading(false);
      });
  };

  // Kiểm tra xem tài khoản có phải quyền Quản trị viên tối cao của Máy chủ Trung tâm hay không
  // (Ví dụ cấu hình mã số bắt đầu bằng chữ ADMIN hoặc GV00 đặc quyền)
  const isCentralAdmin = user.msv.toUpperCase().startsWith('ADMIN') || user.msv.toUpperCase() === 'GV00';

  return (
    <div className="space-y-6 font-sans">
      {/* Banner phân hệ định danh người dùng nghiêm túc */}
      <div className="bg-gradient-to-r from-red-800 to-slate-900 p-6 rounded-2xl text-white border border-red-700 shadow-md">
        <h2 className="text-xl font-bold tracking-tight">HỆ THỐNG QUẢN LÝ ĐÀO TẠO TÍN CHỈ PHÂN TÁN</h2>
        <p className="text-red-200 text-xs mt-1 font-mono">
          Mã định danh: {user.msv} | Phân vị: {isCentralAdmin ? 'Quản trị viên Trung tâm' : user.role === 'Student' ? 'Sinh viên Chi nhánh' : 'Giảng viên Chi nhánh'}
        </p>
      </div>

      {/* THANH MENU ĐIỀU HƯỚNG TÁCH BIỆT CHỨC NĂNG MÁY TRẠM VS MÁY CHỦ */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200">
        <button 
          onClick={() => { setActiveTab('announcement'); setError(null); }} 
          className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all ${activeTab === 'announcement' ? 'bg-white text-red-700 border-gray-200 font-extrabold shadow-sm' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
        >
          📢 Thông báo chi nhánh
        </button>

        {/* CHỈ HIỂN THỊ CÁC TAB NÀY NẾU ĐĂNG NHẬP BẰNG MÁY CHỦ TRUNG TÂM (ADMIN) */}
        {isCentralAdmin && (
          <>
            <button onClick={() => handleLoadGlobalReport(1, 'q1')} className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all ${activeTab === 'q1' ? 'bg-white text-red-700 border-gray-200 font-extrabold' : 'bg-gray-50 text-gray-500'}`}>
              📊 Toàn trường: Thống kê SV
            </button>
            <button onClick={() => handleLoadGlobalReport(2, 'q2')} className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all ${activeTab === 'q2' ? 'bg-white text-red-700 border-gray-200 font-extrabold' : 'bg-gray-50 text-gray-500'}`}>
              🔥 Toàn trường: Môn trọng điểm
            </button>
            <button onClick={() => handleLoadGlobalReport(3, 'q3')} className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all ${activeTab === 'q3' ? 'bg-white text-red-700 border-gray-200 font-extrabold' : 'bg-gray-50 text-gray-500'}`}>
              🌐 Toàn trường: Đăng ký chéo
            </button>
            <button onClick={() => handleLoadGlobalReport(4, 'q4')} className={`px-4 py-2 text-xs font-bold rounded-t-xl border-t border-x transition-all ${activeTab === 'q4' ? 'bg-white text-red-700 border-gray-200 font-extrabold' : 'bg-gray-50 text-gray-500'}`}>
              📈 Toàn trường: Mật độ lớp
            </button>
          </>
        )}
      </div>

      {/* KHU VỰC HIỂN THỊ NỘI DUNG CHI TIẾT */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        {loading && (
          <div className="p-8 text-center text-xs text-gray-400 animate-pulse">
            ⏳ Hệ thống đang thiết lập đường truyền Linked Server kết nối cơ sở...
          </div>
        )}
        
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800">
            <p className="font-bold">🚨 Lỗi thực thi phân tán: {error}</p>
            <p className="text-[10px] text-red-600 mt-1">Yêu cầu kiểm tra: Đảm bảo các trạm thành viên đã kích hoạt kết nối VPN và dịch vụ SQL Server Agent đang hoạt động bình thường.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* GIAO DIỆN BẢN TIN CỤC BỘ DÀNH CHO MÁY TRẠM KHÔNG GÂY TREO MẠNG */}
            {activeTab === 'announcement' && (
              <div className="space-y-4">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed">
                  💡 <strong>Hướng dẫn nghiệp vụ chi nhánh:</strong> Sử dụng bảng điều hướng bên trái để thực hiện các chức năng cập nhật Hồ sơ chuyên ngành, Đăng ký học phần tín chỉ hoặc tra cứu Lịch học kíp lớp thuộc quyền quản lý của cơ sở cục bộ.
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Thông báo mới nhất</h4>
                  {localAnnouncements.map((item) => (
                    <div key={item.id} className="p-3.5 bg-white border border-gray-100 rounded-xl flex justify-between items-center shadow-sm hover:border-gray-300 transition-all">
                      <div className="flex gap-3 items-center">
                        <span className="px-2 py-0.5 bg-red-50 text-red-700 border border-red-100 rounded text-[10px] font-bold whitespace-nowrap">
                          {item.dept}
                        </span>
                        <p className="font-semibold text-gray-800 text-xs">{item.title}</p>
                      </div>
                      <span className="text-[10px] font-mono text-gray-400 ml-4">{item.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BẢNG HIỂN THỊ DỮ LIỆU ĐỘNG CHỈ XUẤT HIỆN KHI ĐĂNG NHẬP BẰNG TÀI KHOẢN ADMIN TRUNG TÂM */}
            {['q1', 'q2', 'q3', 'q4'].includes(activeTab) && reportData.length > 0 && (
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-gray-50 border-b text-gray-500 font-bold uppercase tracking-wider">
                      {Object.keys(reportData[0]).map((key) => <th key={key} className="p-3">{key}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {rowLoop(reportData)}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// Hàm trợ giúp quét render bảng dữ liệu động an toàn sạch lỗi TypeScript
function rowLoop(data: any[]) {
  return data.map((row, i) => (
    <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 font-medium text-gray-700">
      {Object.values(row).map((val: any, j) => (
        <td key={j} className="p-3">
          {val?.toString().includes('TỔNG') ? <span className="text-red-700 font-bold">{val}</span> : val?.toString()}
        </td>
      ))}
    </tr>
  ));
}