USE csdlpt;
GO

CREATE OR ALTER PROCEDURE sp_Global_TyLeLapDay
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Gom danh sách lớp của cả 2 cơ sở lại
    WITH ToanTruong AS (
        SELECT MaLHP, MaHP, SiSoHienTai, SiSoToiDa, N'Cơ sở Hà Nội' AS CoSo 
        FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[LopHocPhan]
        UNION ALL
        SELECT MaLHP, MaHP, SiSoHienTai, SiSoToiDa, N'Cơ sở TP.HCM' AS CoSo 
        FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[LopHocPhan]
    )
    SELECT 
        MaLHP, 
        MaHP, 
        CoSo,
        SiSoHienTai, 
        SiSoToiDa,
        -- Công thức tính %, ép kiểuFLOAT để không bị làm tròn thành số 0
        CAST((CAST(SiSoHienTai AS FLOAT) / NULLIF(SiSoToiDa, 0)) * 100 AS DECIMAL(5,2)) AS TyLeLapDay_PhanTram
    FROM ToanTruong;
END;
GO