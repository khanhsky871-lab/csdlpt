USE csdlpt;
GO

CREATE OR ALTER PROCEDURE sp_Global_DanhSachSVDangKyCheo
AS
BEGIN
    SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
    SET NOCOUNT ON;

    -- 1. Gom toàn bộ SinhVien kèm theo Cơ sở gốc của họ
    WITH AllSinhVien AS (
        SELECT MaSV, HoTen, N'Cơ sở Hà Nội' AS CoSoSV FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[SinhVien]
        UNION ALL
        SELECT MaSV, HoTen, N'Cơ sở TP.HCM' AS CoSoSV FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[SinhVien]
    ),
    -- 2. Gom toàn bộ LopHocPhan kèm theo Cơ sở mở lớp
    AllLopHocPhan AS (
        SELECT MaLHP, MaHP, N'Cơ sở Hà Nội' AS CoSoLop FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[LopHocPhan]
        UNION ALL
        SELECT MaLHP, MaHP, N'Cơ sở TP.HCM' AS CoSoLop FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[LopHocPhan]
    ),
    -- 3. Gom toàn bộ dữ liệu bảng DangKy từ cả 2 site (Tránh bẫy mất dấu dòng phân mảnh)
    AllDangKy AS (
        SELECT MaSV, MaLHP FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[DangKy]
        UNION
        SELECT MaSV, MaLHP FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[DangKy]
    )
    -- 4. JOIN ba bảng tạm lại và chỉ lấy ra những dòng có Cơ sở SV Khác với Cơ sở Lớp
    SELECT 
        sv.MaSV,
        sv.HoTen,
        dk.MaLHP,
        lhp.MaHP,
        CASE 
            WHEN sv.CoSoSV = N'Cơ sở Hà Nội' AND lhp.CoSoLop = N'Cơ sở TP.HCM' THEN N'SV Hà Nội -> Học tại TP.HCM'
            ELSE N'SV TP.HCM -> Học tại Hà Nội'
        END AS LoaiDangKyCheo
    FROM AllDangKy dk
    JOIN AllSinhVien sv ON dk.MaSV = sv.MaSV
    JOIN AllLopHocPhan lhp ON dk.MaLHP = lhp.MaLHP
    WHERE sv.CoSoSV <> lhp.CoSoLop; -- Thần chú lọc chéo nằm ở đây m ơi!
END;
GO