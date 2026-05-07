package com.example.giangvien_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "GiangVien") // Tên bảng chính xác trong MySQL của em

public class GiangVien {
    
    @Id
    @Column(name = "MaGV")
    private String maGV;

    @Column(name = "HoTen")
    private String hoTen;

    @Column(name = "HocVi")
    private String hocVi;

    @Column(name = "MaKhoa")
    private String maKhoa;

    public String getMaGV() {
        return maGV;
    }

    public void setMaGV(String maGV) {
        this.maGV = maGV;
    }

    public String getHoTen() {
        return hoTen;
    }

    public void setHoTen(String hoTen) {
        this.hoTen = hoTen;
    }

    public String getHocVi() {
        return hocVi;
    }

    public void setHocVi(String hocVi) {
        this.hocVi = hocVi;
    }

    public String getMaKhoa() {
        return maKhoa;
    }

    public void setMaKhoa(String maKhoa) {
        this.maKhoa = maKhoa;
    }
}