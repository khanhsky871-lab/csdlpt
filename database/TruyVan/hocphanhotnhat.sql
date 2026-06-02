USE csdlpt;
GO

CREATE OR ALTER PROCEDURE sp_Global_HocPhanHotNhat
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Gom toàn bộ Lớp học phần của 2 cơ sở về bảng tạm
    WITH GomLop AS (
        SELECT MaHP, SiSoHienTai FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[LopHocPhan]
        UNION ALL
        SELECT MaHP, SiSoHienTai FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[LopHocPhan]
    )
    -- Nhóm theo mã môn, cộng dồn sĩ số và lấy ra môn cao nhất
    SELECT TOP 1 
        g.MaHP, 
        hp.TenHP, 
        SUM(g.SiSoHienTai) AS TongSoSVDangKy
    FROM GomLop g
    -- JOIN với bảng HocPhan tại máy chủ để lấy tên môn tiếng Việt
    JOIN HocPhan hp ON g.MaHP = hp.MaHP
    GROUP BY g.MaHP, hp.TenHP
    ORDER BY TongSoSVDangKy DESC;
END;
GO