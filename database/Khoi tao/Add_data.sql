USE csdlpt;
GO


-- 1.THÊM LỚP CHUYÊN NGÀNH MỚI

INSERT INTO LopChuyenNganh (MaLopCN, TenLop, MaKhoa) VALUES  
('D21CQCN02-N', N'Lớp CNTT 2 Hà Nội', 'CNTT_HN'),
('D21CQAT02-N', N'Lớp ATTT 2 Hà Nội', 'ATTT_HN'),
('D21CQCN02-S', N'Lớp CNTT 2 TP.HCM', 'CNTT_HCM');


-- 2.THÊM GIẢNG VIÊN MỚI
INSERT INTO GiangVien (MaGV, HoTen, HocVi, MaKhoa) VALUES  
('GV04', N'TS. Hoàng Quang Vinh', N'Tiến sĩ', 'CNTT_HN'),
('GV05', N'ThS. Vũ Thu Thủy', N'Thạc sĩ', 'CNTT_HN'),
('GV06', N'TS. Phạm Hải Nam', N'Tiến sĩ', 'CNTT_HCM'),
('GV07', N'ThS. Đỗ Hồng Hạnh', N'Thạc sĩ', 'CNTT_HCM');

-- 3.THÊM LỚP HỌC PHẦN MỚI 

INSERT INTO LopHocPhan (MaLHP, MaHP, MaGV, MaHK, MaPhong, SiSoToiDa, SiSoHienTai, LichHoc) VALUES  
('LHP04_HN', 'INT1404', 'GV04', 'HK1_2526', 'PH_A2', 40, 0, N'Thứ 6 (Tiết 1-3)'),
('LHP05_HN', 'INT1416', 'GV05', 'HK1_2526', 'PH_A1', 40, 0, N'Thứ 3 (Tiết 7-9)'),
('LHP06_HCM', 'INT1404', 'GV06', 'HK1_2526', 'PH_B1', 35, 0, N'Thứ 5 (Tiết 1-3)'),
('LHP07_HCM', 'INT1340', 'GV07', 'HK1_2526', 'PH_B1', 45, 0, N'Thứ 6 (Tiết 7-9)');


-- 4.130 SINH VIÊN MỚI


-- LỚP D21CQCN01-N (HÀ NỘI - 20 SV)
INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, Phai, DiaChi, MaLopCN, TrangThaiHocTap) VALUES 
('N21DCCN011', N'Bùi Minh Tuấn', '2003-03-14', N'Nam', N'Hà Nội', 'D21CQCN01-N', N'Đang học'),
('N21DCCN012', N'Nguyễn Thu Thảo', '2003-09-18', N'Nữ', N'Bắc Ninh', 'D21CQCN01-N', N'Đang học'),
('N21DCCN013', N'Lê Minh Triết', '2003-01-25', N'Nam', N'Quảng Ninh', 'D21CQCN01-N', N'Đang học'),
('N21DCCN014', N'Phạm Bảo Châu', '2003-06-02', N'Nữ', N'Hà Nội', 'D21CQCN01-N', N'Đang học'),
('N21DCCN015', N'Vũ Tiến Đạt', '2003-12-12', N'Nam', N'Vĩnh Phúc', 'D21CQCN01-N', N'Đang học'),
('N21DCCN016', N'Hoàng Thúy Linh', '2003-04-05', N'Nữ', N'Hải Dương', 'D21CQCN01-N', N'Đang học'),
('N21DCCN017', N'Nguyễn Đức Anh', '2003-07-21', N'Nam', N'Thái Bình', 'D21CQCN01-N', N'Đang học'),
('N21DCCN018', N'Trần Tuấn Tú', '2003-10-10', N'Nam', N'Hưng Yên', 'D21CQCN01-N', N'Đang học'),
('N21DCCN019', N'Ngô Mai Phương', '2003-02-28', N'Nữ', N'Nghệ An', 'D21CQCN01-N', N'Đang học'),
('N21DCCN020', N'Lý Văn Thắng', '2003-08-15', N'Nam', N'Thanh Hóa', 'D21CQCN01-N', N'Đang học'),
('N21DCCN021', N'Phan Hoàng Nam', '2003-05-19', N'Nam', N'Hà Nội', 'D21CQCN01-N', N'Đang học'),
('N21DCCN022', N'Trịnh Công Sơn', '2003-11-23', N'Nam', N'Huế', 'D21CQCN01-N', N'Đang học'),
('N21DCCN023', N'Vũ Việt Hoàng', '2003-04-14', N'Nam', N'Hà Nam', 'D21CQCN01-N', N'Đang học'),
('N21DCCN024', N'Đỗ Diệu Thúy', '2003-08-09', N'Nữ', N'Hải Phòng', 'D21CQCN01-N', N'Đang học'),
('N21DCCN025', N'Đặng Gia Bảo', '2003-02-17', N'Nam', N'Quảng Ninh', 'D21CQCN01-N', N'Đang học'),
('N21DCCN026', N'Lê Minh Khôi', '2003-09-01', N'Nam', N'Hà Nội', 'D21CQCN01-N', N'Đang học'),
('N21DCCN027', N'Bùi Thị Hồng', '2003-06-12', N'Nữ', N'Nam Định', 'D21CQCN01-N', N'Đang học'),
('N21DCCN028', N'Nguyễn Văn Trọng', '2003-03-25', N'Nam', N'Ninh Bình', 'D21CQCN01-N', N'Đang học'),
('N21DCCN029', N'Phạm Minh Quang', '2003-07-07', N'Nam', N'Hà Nội', 'D21CQCN01-N', N'Đang học'),
('N21DCCN030', N'Đoàn Văn Hậu', '2003-04-19', N'Nam', N'Thái Bình', 'D21CQCN01-N', N'Đang học');

-- LỚP D21CQCN02-N (HÀ NỘI - 20 SV)
INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, Phai, DiaChi, MaLopCN, TrangThaiHocTap) VALUES 
('N21DCCN031', N'Nguyễn Đức Long', '2003-02-11', N'Nam', N'Hà Nội', 'D21CQCN02-N', N'Đang học'),
('N21DCCN032', N'Trần Phương Nam', '2003-05-22', N'Nam', N'Bắc Giang', 'D21CQCN02-N', N'Đang học'),
('N21DCCN033', N'Lê Quang Huy', '2003-11-05', N'Nam', N'Lạng Sơn', 'D21CQCN02-N', N'Đang học'),
('N21DCCN034', N'Phạm Thúy Hằng', '2003-09-14', N'Nữ', N'Hà Nội', 'D21CQCN02-N', N'Đang học'),
('N21DCCN035', N'Vũ Ngọc Anh', '2003-04-20', N'Nữ', N'Thái Nguyên', 'D21CQCN02-N', N'Đang học'),
('N21DCCN036', N'Hoàng Khánh Huyền', '2003-01-30', N'Nữ', N'Phú Thọ', 'D21CQCN02-N', N'Đang học'),
('N21DCCN037', N'Nguyễn Tiến Thành', '2003-08-16', N'Nam', N'Tuyên Quang', 'D21CQCN02-N', N'Đang học'),
('N21DCCN038', N'Trần Quốc Toản', '2003-10-25', N'Nam', N'Hà Nội', 'D21CQCN02-N', N'Đang học'),
('N21DCCN039', N'Ngô Quốc Cường', '2003-03-08', N'Nam', N'Hòa Bình', 'D21CQCN02-N', N'Đang học'),
('N21DCCN040', N'Lý Hải Yến', '2003-07-19', N'Nữ', N'Hà Nam', 'D21CQCN02-N', N'Đang học'),
('N21DCCN041', N'Phạm Tiến Dũng', '2003-06-14', N'Nam', N'Thanh Hóa', 'D21CQCN02-N', N'Đang học'),
('N21DCCN042', N'Trần Đức Thịnh', '2003-12-05', N'Nam', N'Nghệ An', 'D21CQCN02-N', N'Đang học'),
('N21DCCN043', N'Đỗ Minh Quân', '2003-01-18', N'Nam', N'Hà Nội', 'D21CQCN02-N', N'Đang học'),
('N21DCCN044', N'Nguyễn Thanh Tùng', '2003-05-27', N'Nam', N'Quảng Ninh', 'D21CQCN02-N', N'Đang học'),
('N21DCCN045', N'Lê Thị Thủy', '2003-10-09', N'Nữ', N'Sơn La', 'D21CQCN02-N', N'Đang học'),
('N21DCCN046', N'Bùi Xuân Trường', '2003-04-03', N'Nam', N'Hải Phòng', 'D21CQCN02-N', N'Đang học'),
('N21DCCN047', N'Nguyễn Ngọc Lâm', '2003-08-21', N'Nam', N'Hà Nội', 'D21CQCN02-N', N'Đang học'),
('N21DCCN048', N'Phạm Văn Đồng', '2003-11-11', N'Nam', N'Hải Dương', 'D21CQCN02-N', N'Đang học'),
('N21DCCN049', N'Hoàng Gia Khánh', '2003-02-28', N'Nam', N'Vĩnh Phúc', 'D21CQCN02-N', N'Đang học'),
('N21DCCN050', N'Đặng Minh Triết', '2003-07-15', N'Nam', N'Hà Nội', 'D21CQCN02-N', N'Đang học');

-- LỚP D21CQAT01-N (HÀ NỘI - 20 SV) 
INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, Phai, DiaChi, MaLopCN, TrangThaiHocTap) VALUES 
('N21DCAT011', N'Phạm Văn Bằng', '2003-03-22', N'Nam', N'Hà Nội', 'D21CQAT01-N', N'Đang học'),
('N21DCAT012', N'Nguyễn Cao Kỳ', '2003-05-17', N'Nam', N'Hà Tĩnh', 'D21CQAT01-N', N'Đang học'),
('N21DCAT013', N'Lê Minh Tuấn', '2003-11-09', N'Nam', N'Quảng Bình', 'D21CQAT01-N', N'Đang học'),
('N21DCAT014', N'Phạm Ngọc Thạch', '2003-09-02', N'Nam', N'Hà Nội', 'D21CQAT01-N', N'Đang học'),
('N21DCAT015', N'Vũ Hoàng Anh', '2003-04-14', N'Nam', N'Thừa Thiên Huế', 'D21CQAT01-N', N'Đang học'),
('N21DCAT016', N'Hoàng Minh Châu', '2003-01-29', N'Nữ', N'Quảng Trị', 'D21CQAT01-N', N'Đang học'),
('N21DCAT017', N'Nguyễn Văn Thắng', '2003-08-11', N'Nam', N'Đà Nẵng', 'D21CQAT01-N', N'Đang học'),
('N21DCAT018', N'Trần Ngọc Trinh', '2003-10-18', N'Nữ', N'Hà Nội', 'D21CQAT01-N', N'Đang học'),
('N21DCAT019', N'Ngô Bá Khá', '2003-03-04', N'Nam', N'Bắc Ninh', 'D21CQAT01-N', N'Đang học'),
('N21DCAT020', N'Lý Toét', '2003-07-28', N'Nam', N'Hà Nội', 'D21CQAT01-N', N'Đang học'),
('N21DCAT021', N'Đỗ Hùng Dũng', '2003-06-19', N'Nam', N'Gia Lai', 'D21CQAT01-N', N'Đang học'),
('N21DCAT022', N'Nguyễn Quang Hải', '2003-12-11', N'Nam', N'Đông Anh', 'D21CQAT01-N', N'Đang học'),
('N21DCAT023', N'Lê Văn Xuân', '2003-01-22', N'Nam', N'Hà Nội', 'D21CQAT01-N', N'Đang học'),
('N21DCAT024', N'Bùi Hoàng Việt Anh', '2003-05-05', N'Nam', N'Thái Bình', 'D21CQAT01-N', N'Đang học'),
('N21DCAT025', N'Nguyễn Thanh Bình', '2003-10-22', N'Nam', N'Thái Bình', 'D21CQAT01-N', N'Đang học'),
('N21DCAT026', N'Phạm Tuấn Hải', '2003-04-19', N'Nam', N'Hà Nam', 'D21CQAT01-N', N'Đang học'),
('N21DCAT027', N'Nguyễn Hoàng Đức', '2003-08-01', N'Nam', N'Hải Dương', 'D21CQAT01-N', N'Đang học'),
('N21DCAT028', N'Phan Văn Đức', '2003-11-20', N'Nam', N'Nghệ An', 'D21CQAT01-N', N'Đang học'),
('N21DCAT029', N'Hồ Tấn Tài', '2003-02-15', N'Nam', N'Bình Định', 'D21CQAT01-N', N'Đang học'),
('N21DCAT030', N'Nguyễn Tiến Linh', '2003-07-20', N'Nam', N'Hải Dương', 'D21CQAT01-N', N'Đang học');

--  LỚP D21CQAT02-N (HÀ NỘI - 15 SV) 
INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, Phai, DiaChi, MaLopCN, TrangThaiHocTap) VALUES 
('N21DCAT031', N'Nguyễn Phong Hồng Duy', '2003-06-13', N'Nam', N'Bình Phước', 'D21CQAT02-N', N'Đang học'),
('N21DCAT032', N'Vũ Văn Thanh', '2003-04-14', N'Nam', N'Hải Dương', 'D21CQAT02-N', N'Đang học'),
('N21DCAT033', N'Lương Xuân Trường', '2003-04-28', N'Nam', N'Tuyên Quang', 'D21CQAT02-N', N'Đang học'),
('N21DCAT034', N'Nguyễn Tuấn Anh', '2003-05-16', N'Nam', N'Thái Bình', 'D21CQAT02-N', N'Đang học'),
('N21DCAT035', N'Trần Minh Vương', '2003-03-28', N'Nam', N'Thái Bình', 'D21CQAT02-N', N'Đang học'),
('N21DCAT036', N'Nguyễn Công Phượng', '2003-01-21', N'Nam', N'Nghệ An', 'D21CQAT02-N', N'Đang học'),
('N21DCAT037', N'Trần Đình Trọng', '2003-04-25', N'Nam', N'Hà Nội', 'D21CQAT02-N', N'Đang học'),
('N21DCAT038', N'Đỗ Duy Mạnh', '2003-09-29', N'Nam', N'Hà Nội', 'D21CQAT02-N', N'Đang học'),
('N21DCAT039', N'Đoàn Văn Thanh', '2003-10-01', N'Nam', N'Thái Bình', 'D21CQAT02-N', N'Đang học'),
('N21DCAT040', N'Quế Ngọc Hải', '2003-05-15', N'Nam', N'Nghệ An', 'D21CQAT02-N', N'Đang học'),
('N21DCAT041', N'Bùi Tiến Dũng', '2003-10-02', N'Nam', N'Thanh Hóa', 'D21CQAT02-N', N'Đang học'),
('N21DCAT042', N'Đặng Văn Lâm', '2003-08-13', N'Nam', N'Nga', 'D21CQAT02-N', N'Đang học'),
('N21DCAT043', N'Nguyễn Thành Chung', '2003-09-08', N'Nam', N'Tuyên Quang', 'D21CQAT02-N', N'Đang học'),
('N21DCAT044', N'Trần Văn Kiên', '2003-05-13', N'Nam', N'Nghệ An', 'D21CQAT02-N', N'Đang học'),
('N21DCAT045', N'Phạm Xuân Mạnh', '2003-03-27', N'Nam', N'Nghệ An', 'D21CQAT02-N', N'Đang học');

-- --- LỚP D21CQCN01-S (TP.HCM - 25 SV) ---
INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, Phai, DiaChi, MaLopCN, TrangThaiHocTap) VALUES 
('N21DCCN051', N'Lê Thị Diệu', '2003-05-20', N'Nữ', N'TP. HCM', 'D21CQCN01-S', N'Đang học'),
('N21DCCN052', N'Nguyễn Gia Bảo', '2003-03-03', N'Nam', N'Vũng Tàu', 'D21CQCN01-S', N'Đang học'),
('N21DCCN053', N'Trần Thế Phong', '2003-07-14', N'Nam', N'Cần Thơ', 'D21CQCN01-S', N'Đang học'),
('N21DCCN054', N'Lâm Minh Nhật', '2003-09-29', N'Nam', N'Long An', 'D21CQCN01-S', N'Đang học'),
('N21DCCN055', N'Quách Ngọc Hân', '2003-11-01', N'Nữ', N'Tây Ninh', 'D21CQCN01-S', N'Đang học'),
('N21DCCN056', N'Bùi Thanh Sơn', '2003-01-11', N'Nam', N'Đồng Nai', 'D21CQCN01-S', N'Đang học'),
('N21DCCN057', N'Vương Hoài Nam', '2003-06-17', N'Nam', N'Bình Phước', 'D21CQCN01-S', N'Đang học'),
('N21DCCN058', N'Đỗ Thùy Trang', '2003-04-22', N'Nữ', N'TP. HCM', 'D21CQCN01-S', N'Đang học'),
('N21DCCN059', N'Trương Mỹ Duyên', '2003-10-05', N'Nữ', N'An Giang', 'D21CQCN01-S', N'Đang học'),
('N21DCCN060', N'Diệp Tấn Phát', '2003-12-25', N'Nam', N'Kiên Giang', 'D21CQCN01-S', N'Đang học'),
('N21DCCN061', N'Tăng Chí Vĩ', '2003-02-14', N'Nam', N'Cà Mau', 'D21CQCN01-S', N'Đang học'),
('N21DCCN062', N'Phan Minh Khôi', '2003-08-08', N'Nam', N'Bến Tre', 'D21CQCN01-S', N'Đang học'),
('N21DCCN063', N'Cao Thúy Vy', '2003-05-19', N'Nữ', N'Tiền Giang', 'D21CQCN01-S', N'Đang học'),
('N21DCCN064', N'Nguyễn Hoàng Long', '2003-10-12', N'Nam', N'TP. HCM', 'D21CQCN01-S', N'Đang học'),
('N21DCCN065', N'Trần Minh Triết', '2003-01-02', N'Nam', N'Bình Dương', 'D21CQCN01-S', N'Đang học'),
('N21DCCN066', N'Lê Thúy Vi', '2003-06-15', N'Nữ', N'Đồng Nai', 'D21CQCN01-S', N'Đang học'),
('N21DCCN067', N'Phạm Huỳnh Đức', '2003-07-29', N'Nam', N'TP. HCM', 'D21CQCN01-S', N'Đang học'),
('N21DCCN068', N'Nguyễn Bích Trâm', '2003-08-20', N'Nữ', N'Tây Ninh', 'D21CQCN01-S', N'Đang học'),
('N21DCCN069', N'Võ Hoàng Kiệt', '2003-11-21', N'Nam', N'Long An', 'D21CQCN01-S', N'Đang học'),
('N21DCCN070', N'Đặng Lê Nguyên Vũ', '2003-02-23', N'Nam', N'Đắk Lắk', 'D21CQCN01-S', N'Đang học'),
('N21DCCN071', N'Phan Thanh Bình', '2003-04-12', N'Nam', N'TP. HCM', 'D21CQCN01-S', N'Đang học'),
('N21DCCN072', N'Nguyễn Thị Nở', '2003-09-17', N'Nữ', N'Cần Thơ', 'D21CQCN01-S', N'Đang học'),
('N21DCCN073', N'Trần Chí Phèo', '2003-12-30', N'Nam', N'Kiên Giang', 'D21CQCN01-S', N'Đang học'),
('N21DCCN074', N'Lê Bá Đạo', '2003-03-16', N'Nam', N'An Giang', 'D21CQCN01-S', N'Đang học'),
('N21DCCN075', N'Lưu Đức Hoa', '2003-05-09', N'Nam', N'TP. HCM', 'D21CQCN01-S', N'Đang học');

-- LỚP D21CQCN02-S (TP.HCM - 30 SV) 
INSERT INTO SinhVien (MaSV, HoTen, NgaySinh, Phai, DiaChi, MaLopCN, TrangThaiHocTap) VALUES 
('N21DCCN076', N'Châu Tinh Trì', '2003-06-22', N'Nam', N'TP. HCM', 'D21CQCN02-S', N'Đang học'),
('N21DCCN077', N'Thành Long', '2003-04-07', N'Nam', N'Bình Dương', 'D21CQCN02-S', N'Đang học'),
('N21DCCN078', N'Lý Liên Kiệt', '2003-04-26', N'Nam', N'Đồng Nai', 'D21CQCN02-S', N'Đang học'),
('N21DCCN079', N'Chung Tử Đơn', '2003-07-27', N'Nam', N'Vũng Tàu', 'D21CQCN02-S', N'Đang học'),
('N21DCCN080', N'Cổ Thiên Lạc', '2003-10-21', N'Nam', N'Long An', 'D21CQCN02-S', N'Đang học'),
('N21DCCN081', N'Trương Gia Huy', '2003-12-02', N'Nam', N'Tây Ninh', 'D21CQCN02-S', N'Đang học'),
('N21DCCN082', N'Lưu Thanh Vân', '2003-02-16', N'Nam', N'TP. HCM', 'D21CQCN02-S', N'Đang học'),
('N21DCCN083', N'Nhậm Đạt Hoa', '2003-03-19', N'Nam', N'Cần Thơ', 'D21CQCN02-S', N'Đang học'),
('N21DCCN084', N'Lương Triều Vĩ', '2003-06-27', N'Nam', N'Vĩnh Long', 'D21CQCN02-S', N'Đang học'),
('N21DCCN085', N'Trương Học Hữu', '2003-07-10', N'Nam', N'Trà Vinh', 'D21CQCN02-S', N'Đang học'),
('N21DCCN086', N'Quách Phú Thành', '2003-10-26', N'Nam', N'Sóc Trăng', 'D21CQCN02-S', N'Đang học'),
('N21DCCN087', N'Lê Minh', '2003-12-11', N'Nam', N'Bạc Liêu', 'D21CQCN02-S', N'Đang học'),
('N21DCCN088', N'Mai Diễm Phương', '2003-10-10', N'Nữ', N'Cà Mau', 'D21CQCN02-S', N'Đang học'),
('N21DCCN089', N'Trương Mạn Ngọc', '2003-09-20', N'Nữ', N'TP. HCM', 'D21CQCN02-S', N'Đang học'),
('N21DCCN090', N'Vương Tổ Hiền', '2003-01-31', N'Nữ', N'Đồng Nai', 'D21CQCN02-S', N'Đang học'),
('N21DCCN091', N'Lâm Thanh Hà', '2003-11-03', N'Nữ', N'Bình Dương', 'D21CQCN02-S', N'Đang học'),
('N21DCCN092', N'Chung Sở Hồng', '2003-02-16', N'Nữ', N'Vũng Tàu', 'D21CQCN02-S', N'Đang học'),
('N21DCCN093', N'Quan Chi Lâm', '2003-09-24', N'Nữ', N'Long An', 'D21CQCN02-S', N'Đang học'),
('N21DCCN094', N'Lý Gia Hân', '2003-06-20', N'Nữ', N'Tây Ninh', 'D21CQCN02-S', N'Đang học'),
('N21DCCN095', N'Chu Ân', '2003-10-25', N'Nữ', N'TP. HCM', 'D21CQCN02-S', N'Đang học'),
('N21DCCN096', N'Trương Bá Chi', '2003-05-24', N'Nữ', N'Tiền Giang', 'D21CQCN02-S', N'Đang học'),
('N21DCCN097', N'Lê Tư', '2003-10-01', N'Nữ', N'Bến Tre', 'D21CQCN02-S', N'Đang học'),
('N21DCCN098', N'Xa Thi Mạn', '2003-05-28', N'Nữ', N'Đồng Tháp', 'D21CQCN02-S', N'Đang học'),
('N21DCCN099', N'Dương Di', '2003-08-30', N'Nữ', N'An Giang', 'D21CQCN02-S', N'Đang học'),
('N21DCCN100', N'Hồ Hạnh Nhi', '2003-11-06', N'Nữ', N'Kiên Giang', 'D21CQCN02-S', N'Đang học');


-- 5. ĐĂNG KÝ HỌC PHẦN HÀNG LOẠT 

-- ĐĂNG KÝ VÀO CÁC LỚP MIỀN BẮC (HÀ NỘI) 

-- Đăng ký lớp LHP01_HN (Môn CSDL Phân tán ở Hà Nội)
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN011', 'LHP01_HN', GETDATE()), ('N21DCCN012', 'LHP01_HN', GETDATE()),
('N21DCCN013', 'LHP01_HN', GETDATE()), ('N21DCCN014', 'LHP01_HN', GETDATE()),
('N21DCCN015', 'LHP01_HN', GETDATE()), ('N21DCCN016', 'LHP01_HN', GETDATE()),
('N21DCCN017', 'LHP01_HN', GETDATE()), ('N21DCCN018', 'LHP01_HN', GETDATE()),
('N21DCCN019', 'LHP01_HN', GETDATE()), ('N21DCCN020', 'LHP01_HN', GETDATE());

-- Đăng ký lớp LHP02_HN (Môn An toàn bảo mật ở Hà Nội)
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCAT011', 'LHP02_HN', GETDATE()), ('N21DCAT012', 'LHP02_HN', GETDATE()),
('N21DCAT013', 'LHP02_HN', GETDATE()), ('N21DCAT014', 'LHP02_HN', GETDATE()),
('N21DCAT015', 'LHP02_HN', GETDATE()), ('N21DCAT016', 'LHP02_HN', GETDATE()),
('N21DCAT017', 'LHP02_HN', GETDATE()), ('N21DCAT018', 'LHP02_HN', GETDATE());

-- Đăng ký lớp LHP04_HN (Lớp CSDL Phân tán mới ở Hà Nội)
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN031', 'LHP04_HN', GETDATE()), ('N21DCCN032', 'LHP04_HN', GETDATE()),
('N21DCCN033', 'LHP04_HN', GETDATE()), ('N21DCCN034', 'LHP04_HN', GETDATE()),
('N21DCCN035', 'LHP04_HN', GETDATE()), ('N21DCCN036', 'LHP04_HN', GETDATE()),
('N21DCCN037', 'LHP04_HN', GETDATE()), ('N21DCCN038', 'LHP04_HN', GETDATE()),
('N21DCCN039', 'LHP04_HN', GETDATE()), ('N21DCCN040', 'LHP04_HN', GETDATE()),
('N21DCCN041', 'LHP04_HN', GETDATE()), ('N21DCCN042', 'LHP04_HN', GETDATE());

-- Đăng ký lớp LHP05_HN (Môn Đảm bảo chất lượng PM ở Hà Nội)
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN021', 'LHP05_HN', GETDATE()), ('N21DCCN022', 'LHP05_HN', GETDATE()),
('N21DCCN023', 'LHP05_HN', GETDATE()), ('N21DCCN024', 'LHP05_HN', GETDATE()),
('N21DCCN025', 'LHP05_HN', GETDATE()), ('N21DCCN026', 'LHP05_HN', GETDATE()),
('N21DCCN027', 'LHP05_HN', GETDATE()), ('N21DCCN028', 'LHP05_HN', GETDATE());


-- ĐĂNG KÝ VÀO CÁC LỚP MIỀN NAM (TP.HCM) 

-- Đăng ký lớp LHP03_HCM (Môn Đảm bảo chất lượng PM ở TP.HCM)
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN051', 'LHP03_HCM', GETDATE()), ('N21DCCN052', 'LHP03_HCM', GETDATE()),
('N21DCCN053', 'LHP03_HCM', GETDATE()), ('N21DCCN054', 'LHP03_HCM', GETDATE()),
('N21DCCN055', 'LHP03_HCM', GETDATE()), ('N21DCCN056', 'LHP03_HCM', GETDATE()),
('N21DCCN057', 'LHP03_HCM', GETDATE()), ('N21DCCN058', 'LHP03_HCM', GETDATE()),
('N21DCCN059', 'LHP03_HCM', GETDATE()), ('N21DCCN060', 'LHP03_HCM', GETDATE());

-- Đăng ký lớp LHP06_HCM (Môn CSDL Phân tán ở TP.HCM)
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN076', 'LHP06_HCM', GETDATE()), ('N21DCCN077', 'LHP06_HCM', GETDATE()),
('N21DCCN078', 'LHP06_HCM', GETDATE()), ('N21DCCN079', 'LHP06_HCM', GETDATE()),
('N21DCCN080', 'LHP06_HCM', GETDATE()), ('N21DCCN081', 'LHP06_HCM', GETDATE()),
('N21DCCN082', 'LHP06_HCM', GETDATE()), ('N21DCCN083', 'LHP06_HCM', GETDATE()),
('N21DCCN084', 'LHP06_HCM', GETDATE()), ('N21DCCN085', 'LHP06_HCM', GETDATE()),
('N21DCCN086', 'LHP06_HCM', GETDATE()), ('N21DCCN087', 'LHP06_HCM', GETDATE()),
('N21DCCN088', 'LHP06_HCM', GETDATE()), ('N21DCCN089', 'LHP06_HCM', GETDATE()),
('N21DCCN090', 'LHP06_HCM', GETDATE());

-- Đăng ký lớp LHP07_HCM (Môn An toàn bảo mật ở TP.HCM)
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN091', 'LHP07_HCM', GETDATE()), ('N21DCCN092', 'LHP07_HCM', GETDATE()),
('N21DCCN093', 'LHP07_HCM', GETDATE()), ('N21DCCN094', 'LHP07_HCM', GETDATE()),
('N21DCCN095', 'LHP07_HCM', GETDATE()), ('N21DCCN096', 'LHP07_HCM', GETDATE()),
('N21DCCN097', 'LHP07_HCM', GETDATE()), ('N21DCCN098', 'LHP07_HCM', GETDATE()),
('N21DCCN099', 'LHP07_HCM', GETDATE()), ('N21DCCN100', 'LHP07_HCM', GETDATE());


-- CÀI THÊM ĐĂNG KÝ CHÉO 

-- Sinh viên Hà Nội đăng ký lớp ở trong Nam
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN011', 'LHP06_HCM', GETDATE()),
('N21DCAT015', 'LHP07_HCM', GETDATE());

-- Sinh viên TP.HCM đăng ký lớp ở ngoài Bắc
INSERT INTO DangKy (MaSV, MaLHP, NgayDangKy) VALUES 
('N21DCCN055', 'LHP01_HN', GETDATE()),
('N21DCCN077', 'LHP04_HN', GETDATE());
GO