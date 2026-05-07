package com.example.giangvien_service.controller;

import com.example.giangvien_service.entity.GiangVien;
import com.example.giangvien_service.repository.GiangVienRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/giangvien")
public class GiangVienController {

    @Autowired
    private GiangVienRepository giangVienRepository;

    // API 1: Lấy thông tin Giảng viên theo Mã GV
    @GetMapping("/{id}")
    public GiangVien getThongTinGiangVien(@PathVariable("id") String maGV) {
        // Tìm giảng viên trong database, nếu không thấy thì trả về null
        return giangVienRepository.findById(maGV).orElse(null);
    }
}
