package com.example.qldt.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class QldtController {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    // PHẦN CHUNG: ĐĂNG NHẬP HỆ THỐNG
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String code = body.get("code");
        
        if (code != null && (code.equalsIgnoreCase("GV00") || code.equalsIgnoreCase("ADMIN"))) {
            return ResponseEntity.ok(Map.of(
                "role", "LECTURER", 
                "info", Map.of("MaGV", code.toUpperCase(), "HoTen", "Quản trị viên Trung tâm", "MaKhoa", "ALL")
            ));
        }
        
        List<Map<String, Object>> sv = jdbcTemplate.queryForList("SELECT * FROM SinhVien WHERE MaSV = ?", code);
        if (!sv.isEmpty()) return ResponseEntity.ok(Map.of("role", "STUDENT", "info", sv.get(0)));
        
        List<Map<String, Object>> gv = jdbcTemplate.queryForList("SELECT * FROM GiangVien WHERE MaGV = ?", code);
        if (!gv.isEmpty()) return ResponseEntity.ok(Map.of("role", "LECTURER", "info", gv.get(0)));
        
        return ResponseEntity.badRequest().body(Map.of("message", "Mã đăng nhập không tồn tại trên hệ thống chi nhánh!"));
    }

    // ===================================================================
    // BỔ SUNG PHÂN HỆ: CẬP NHẬT DANH MỤC (CRUD) DÀNH CHO QUẢN TRỊ VIÊN
    // ===================================================================

    // Lấy toàn bộ danh sách Sinh Viên cục bộ để render lên bảng mẫu
    @GetMapping("/admin/sinh-vien")
    public List<Map<String, Object>> getAllSinhVien() {
        return jdbcTemplate.queryForList("SELECT MaSV, HoTen, MaLopCN, NgaySinh, DiaChi FROM SinhVien");
    }

    // Lấy toàn bộ danh sách Giảng Viên cục bộ
    @GetMapping("/admin/giang-vien")
    public List<Map<String, Object>> getAllGiangVien() {
        return jdbcTemplate.queryForList("SELECT MaGV, HoTen, MaKhoa, HocVi FROM GiangVien");
    }

    // Lấy toàn bộ danh sách Lớp học phần phục vụ giám sát danh mục
    @GetMapping("/admin/lop-hoc-phan")
    public List<Map<String, Object>> getAllLopHocPhan() {
        return jdbcTemplate.queryForList("SELECT MaLHP, MaHP, LichHoc, SiSoHienTai, SiSoToiDa FROM LopHocPhan");
    }

    // Nghiệp vụ C - CREATE: Thêm một Sinh viên mới vào phân mảnh cơ sở hiện hành
    @PostMapping("/admin/sinh-vien")
    public ResponseEntity<?> createSinhVien(@RequestBody Map<String, String> body) {
        try {
            String sql = "INSERT INTO SinhVien (MaSV, HoTen, MaLopCN, NgaySinh, Phai, DiaChi) VALUES (?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, body.get("maSV"), body.get("hoTen"), body.get("maLopCN"), body.get("ngaySinh"), body.get("phai"), body.get("diaChi"));
            return ResponseEntity.ok(Map.of("message", "Thêm mới hồ sơ sinh viên thành công!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Mã sinh viên đã tồn tại hoặc dính ràng buộc dữ liệu phân tán!"));
        }
    }

    // Nghiệp vụ U - UPDATE: Sửa đổi thông tin lý lịch sinh viên theo ID khóa chính
    @PutMapping("/admin/sinh-vien")
    public ResponseEntity<?> updateSinhVien(@RequestBody Map<String, String> body) {
        try {
            String sql = "UPDATE SinhVien SET HoTen = ?, MaLopCN = ?, DiaChi = ? WHERE MaSV = ?";
            int rows = jdbcTemplate.update(sql, body.get("hoTen"), body.get("maLopCN"), body.get("diaChi"), body.get("maSV"));
            if (rows > 0) return ResponseEntity.ok(Map.of("message", "Cập nhật hồ sơ sinh viên thành công!"));
            return ResponseEntity.badRequest().body(Map.of("message", "Không tìm thấy hồ sơ sinh viên yêu cầu chỉnh sửa!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    // Nghiệp vụ D - DELETE: Xóa hồ sơ sinh viên khỏi phân mảnh hệ thống
    @DeleteMapping("/admin/sinh-vien")
    public ResponseEntity<?> deleteSinhVien(@RequestParam String maSV) {
        try {
            int rows = jdbcTemplate.update("DELETE FROM SinhVien WHERE MaSV = ?", maSV);
            if (rows > 0) return ResponseEntity.ok(Map.of("message", "Xóa hồ sơ sinh viên khỏi chi nhánh thành công!"));
            return ResponseEntity.badRequest().body(Map.of("message", "Không tìm thấy hồ sơ sinh viên yêu cầu xóa!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Không thể xóa do sinh viên đã phát sinh dữ liệu lịch sử đăng ký học phần!"));
        }
    }

    // ===================================================================
    // CÁC ENDPOINT ĐĂNG KÝ / HỦY MÔN VÀ BÁO CÁO GIỮ NGUYÊN NHƯ BẢN CŨ
    // ===================================================================
    @GetMapping("/student/lop-hoc-phan")
    public List<Map<String, Object>> getLopHocPhanChoSV() {
        return jdbcTemplate.queryForList("SELECT lhp.*, hp.TenHP, hp.SoTC, p.TenPhong FROM LopHocPhan lhp JOIN HocPhan hp ON lhp.MaHP = hp.MaHP JOIN PhongHoc p ON lhp.MaPhong = p.MaPhong");
    }

    @PostMapping("/student/dang-ky")
    public ResponseEntity<?> dangKyMonHoc(@RequestBody Map<String, String> body) {
        try {
            jdbcTemplate.update("INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES (?, ?, GETDATE())", body.get("maSV"), body.get("maLHP"));
            return ResponseEntity.ok(Map.of("status", "success", "message", "Đăng ký môn học thành công!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("status", "error", "message", e.getMessage()));
        }
    }

    @GetMapping("/student/da-dang-ky/{maSV}")
    public List<Map<String, Object>> getMonDaDangKy(@PathVariable String maSV) {
        return jdbcTemplate.queryForList("SELECT dk.NgayDangKy, lhp.*, hp.TenHP, hp.SoTC, p.TenPhong FROM DangKy dk JOIN LopHocPhan lhp ON dk.MaLHP = lhp.MaLHP JOIN HocPhan hp ON lhp.MaHP = hp.MaHP JOIN PhongHoc p ON lhp.MaPhong = p.MaPhong WHERE dk.MaSV = ?", maSV);
    }

    @DeleteMapping("/student/huy-dang-ky")
    @Transactional
    public ResponseEntity<?> huyDangKy(@RequestParam String maSV, @RequestParam String maLHP) {
        try {
            int rowsDeleted = jdbcTemplate.update("DELETE FROM DangKy WHERE MaSV = ? AND MaLHP = ?", maSV, maLHP);
            if (rowsDeleted > 0) {
                jdbcTemplate.update("UPDATE LopHocPhan SET SiSoHienTai = SiSoHienTai - 1 WHERE MaLHP = ? AND SiSoHienTai > 0", maLHP);
                return ResponseEntity.ok(Map.of("status", "success", "message", "Hủy đăng ký học phần thành công!"));
            }
            return ResponseEntity.badRequest().body(Map.of("status", "error", "message", "Không tìm thấy bản ghi đăng ký hợp lệ để hủy!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("status", "error", "message", e.getMessage()));
        }
    }

    @GetMapping("/lecturer/lich-day/{maGV}")
    public List<Map<String, Object>> getLichDayGiangVien(@PathVariable String maGV) {
        return jdbcTemplate.queryForList("SELECT lhp.MaLHP, lhp.LichHoc, lhp.SiSoHienTai, lhp.SiSoToiDa, hp.TenHP, hp.SoTC, p.TenPhong FROM LopHocPhan lhp JOIN HocPhan hp ON lhp.MaHP = hp.MaHP JOIN PhongHoc p ON lhp.MaPhong = p.MaPhong WHERE lhp.MaGV = ?", maGV);
    }

    @GetMapping("/lecturer/danh-sach-lop/{maLHP}")
    public List<Map<String, Object>> getDanhSachSinhVienTrongLop(@PathVariable String maLHP) {
        return jdbcTemplate.queryForList("SELECT sv.MaSV, sv.HoTen, sv.MaLopCN, dk.NgayDangKy FROM DangKy dk JOIN SinhVien sv ON dk.MaSV = sv.MaSV WHERE dk.MaLHP = ?", maLHP);
    }

    @GetMapping("/admin/bao-cao/{id}")
    public List<Map<String, Object>> getBaoCaoTongHopToanTruong(@PathVariable int id) {
        String proc = "";
        switch (id) {
            case 1: proc = "EXEC sp_Global_ThongKeSVDangKy"; break;
            case 2: proc = "EXEC sp_Global_HocPhanHotNhat"; break;
            case 3: proc = "EXEC sp_Global_DanhSachSVDangKyCheo"; break;
            case 4: proc = "EXEC sp_Global_TyLeLapDay"; break;
            case 5: proc = "EXEC sp_Global_ThongKeLopMo"; break;
            default: return List.of();
        }
        return jdbcTemplate.queryForList(proc);
    }
}