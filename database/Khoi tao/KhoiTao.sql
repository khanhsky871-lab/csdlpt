USE csdlpt;
GO

-- 2. Tạo Bảng Cơ sở
CREATE TABLE CoSo (
    MaCS VARCHAR(10) PRIMARY KEY,
    TenCS NVARCHAR(100) NOT NULL,
    DiaChi NVARCHAR(255)
);

-- 3. Tạo Bảng Khoa
CREATE TABLE Khoa (
    MaKhoa VARCHAR(10) PRIMARY KEY,
    TenKhoa NVARCHAR(100) NOT NULL,
    MaCS VARCHAR(10),
    FOREIGN KEY (MaCS) REFERENCES CoSo(MaCS)
);

-- 4. Tạo Bảng Lớp chuyên ngành
CREATE TABLE LopChuyenNganh (
    MaLopCN VARCHAR(20) PRIMARY KEY,
    TenLop NVARCHAR(100) NOT NULL,
    MaKhoa VARCHAR(10),
    FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa)
);

-- 5. Tạo Bảng Sinh viên
CREATE TABLE SinhVien (
    MaSV VARCHAR(20) PRIMARY KEY,
    HoTen NVARCHAR(100) NOT NULL,
    NgaySinh DATE,
    Phai NVARCHAR(5),
    DiaChi NVARCHAR(255),
    MaLopCN VARCHAR(20),
    TrangThaiHocTap NVARCHAR(50),
    FOREIGN KEY (MaLopCN) REFERENCES LopChuyenNganh(MaLopCN)
);

-- 6. Tạo Bảng Giảng viên
CREATE TABLE GiangVien (
    MaGV VARCHAR(20) PRIMARY KEY,
    HoTen NVARCHAR(100) NOT NULL,
    HocVi NVARCHAR(50),
    MaKhoa VARCHAR(10),
    FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa)
);

-- 7. Tạo Bảng Học phần
CREATE TABLE HocPhan (
    MaHP VARCHAR(20) PRIMARY KEY,
    TenHP NVARCHAR(100) NOT NULL,
    SoTC INT NOT NULL,
    PhanTramGiuaKy INT,
    PhanTramCuoiKy INT
);

-- 8. Tạo Bảng Học kỳ
CREATE TABLE HocKy (
    MaHK VARCHAR(15) PRIMARY KEY,
    TenHK NVARCHAR(50) NOT NULL,
    NamHoc VARCHAR(20) NOT NULL
);

-- 9. Tạo Bảng Phòng học
CREATE TABLE PhongHoc (
    MaPhong VARCHAR(20) PRIMARY KEY,
    TenPhong NVARCHAR(50),
    SucChua INT,
    MaCS VARCHAR(10),
    FOREIGN KEY (MaCS) REFERENCES CoSo(MaCS)
);

-- 10. Tạo Bảng Lớp học phần
CREATE TABLE LopHocPhan (
    MaLHP VARCHAR(20) PRIMARY KEY,
    MaHP VARCHAR(20),
    MaGV VARCHAR(20),
    MaHK VARCHAR(15),
    MaPhong VARCHAR(20),
    SiSoToiDa INT DEFAULT 40,
    SiSoHienTai INT DEFAULT 0,
    LichHoc NVARCHAR(255),
    FOREIGN KEY (MaHP) REFERENCES HocPhan(MaHP),
    FOREIGN KEY (MaGV) REFERENCES GiangVien(MaGV),
    FOREIGN KEY (MaHK) REFERENCES HocKy(MaHK),
    FOREIGN KEY (MaPhong) REFERENCES PhongHoc(MaPhong)
);

-- 11. Tạo Bảng Đăng ký
CREATE TABLE DangKy (
    MaSV VARCHAR(20),
    MaLHP VARCHAR(20),
    NgayDangKy DATETIME DEFAULT GETDATE(),
    PRIMARY KEY (MaSV, MaLHP),
    FOREIGN KEY (MaSV) REFERENCES SinhVien(MaSV),
    FOREIGN KEY (MaLHP) REFERENCES LopHocPhan(MaLHP)
);
GO
-- BƠM DỮ LIỆU GỐC 

INSERT INTO CoSo (MaCS, TenCS, DiaChi) VALUES 
('CS1', N'Cơ sở Hà Nội', N'Hà Đông, Hà Nội'),
('CS2', N'Cơ sở TP.HCM', N'Quận 9, TP.HCM');

INSERT INTO Khoa (MaKhoa, TenKhoa, MaCS) VALUES 
('CNTT_HN', N'Khoa CNTT - HN', 'CS1'),
('ATTT_HN', N'Khoa An toàn thông tin - HN', 'CS1'),
('CNTT_HCM', N'Khoa CNTT - HCM', 'CS2');

INSERT INTO LopChuyenNganh (MaLopCN, TenLop, MaKhoa) VALUES 
('D21CQCN01-N', N'Lớp CNTT 1 Hà Nội', 'CNTT_HN'),
('D21CQAT01-N', N'Lớp ATTT 1 Hà Nội', 'ATTT_HN'),
('D21CQCN01-S', N'Lớp CNTT 1 TP.HCM', 'CNTT_HCM');

INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, Phai, DiaChi, MaLopCN, TrangThaiHocTap) VALUES 
('N21DCCN001', N'Nguyễn Văn An', '2003-01-15', N'Nam', N'Hà Nội', 'D21CQCN01-N', N'Đang học'),
('N21DCCN002', N'Trần Thị Bình', '2003-02-20', N'Nữ', N'Bắc Ninh', 'D21CQCN01-N', N'Đang học'),
('N21DCAT004', N'Phạm Thu Dung', '2003-04-10', N'Nữ', N'Hà Nội', 'D21CQAT01-N', N'Đang học'),
('N21DCCN006', N'Đinh Tuấn Em', '2003-06-30', N'Nam', N'TP.HCM', 'D21CQCN01-S', N'Đang học'),
('N21DCCN007', N'Lý Mỹ Hạnh', '2003-07-12', N'Nữ', N'Đồng Nai', 'D21CQCN01-S', N'Đang học');

INSERT INTO GiangVien (MaGV, HoTen, HocVi, MaKhoa) VALUES 
('GV01', N'PGS.TS Trương Anh', N'Tiến sĩ', 'CNTT_HN'),
('GV02', N'TS Nguyễn Bảo', N'Tiến sĩ', 'ATTT_HN'),
('GV03', N'ThS Lê Nam', N'Thạc sĩ', 'CNTT_HCM');

INSERT INTO HocPhan (MaHP, TenHP, SoTC, PhanTramGiuaKy, PhanTramCuoiKy) VALUES 
('INT1404', N'Cơ sở dữ liệu phân tán', 3, 30, 70),
('INT1416', N'Đảm bảo chất lượng PM', 3, 30, 70),
('INT1340', N'An toàn bảo mật HTTT', 3, 40, 60);

INSERT INTO HocKy (MaHK, TenHK, NamHoc) VALUES 
('HK1_2526', N'Học kỳ 1', '2025-2026'),
('HK2_2526', N'Học kỳ 2', '2025-2026');

INSERT INTO PhongHoc (MaPhong, TenPhong, SucChua, MaCS) VALUES 
('PH_A1', N'Phòng A1-101', 50, 'CS1'),
('PH_A2', N'Phòng A2-202', 60, 'CS1'),
('PH_B1', N'Phòng B1-201', 50, 'CS2');

INSERT INTO LopHocPhan (MaLHP, MaHP, MaGV, MaHK, MaPhong, SiSoToiDa, SiSoHienTai, LichHoc) VALUES 
('LHP01_HN', 'INT1404', 'GV01', 'HK1_2526', 'PH_A1', 40, 2, N'Thứ 2 (Tiết 1-3)'),
('LHP02_HN', 'INT1340', 'GV02', 'HK1_2526', 'PH_A2', 40, 1, N'Thứ 4 (Tiết 7-9)'),
('LHP03_HCM', 'INT1416', 'GV03', 'HK1_2526', 'PH_B1', 40, 2, N'Thứ 3 (Tiết 4-6)');

INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN001', 'LHP01_HN', GETDATE()),
('N21DCCN002', 'LHP01_HN', GETDATE()),
('N21DCAT004', 'LHP02_HN', GETDATE()),
('N21DCCN006', 'LHP03_HCM', GETDATE()),
('N21DCCN007', 'LHP03_HCM', GETDATE());
GO