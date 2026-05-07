/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.example.giangvien_service.repository;

import com.example.giangvien_service.entity.GiangVien;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Import class GiangVien từ thư mục entity của em (NetBeans sẽ tự động lo phần này nếu em dùng phím tắt)

@Repository
public interface GiangVienRepository extends JpaRepository<GiangVien, String> {
    // Để trống thế này là đủ! Spring Boot sẽ tự động sinh code ngầm cho em.
}