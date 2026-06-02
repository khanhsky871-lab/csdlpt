USE csdlpt;
GO

CREATE OR ALTER PROCEDURE sp_Global_ThongKeLopMo
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Đếm số lớp ở Hà Nội
    SELECT N'Cơ sở Hà Nội' AS CoSo, COUNT(MaLHP) AS SoLopDuocMo
    FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[LopHocPhan]
    
    UNION ALL
    
    -- Đếm số lớp ở TP.HCM
    SELECT N'Cơ sở TP.HCM' AS CoSo, COUNT(MaLHP) AS SoLopDuocMo
    FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[LopHocPhan]
    
    UNION ALL
    
    -- Cộng tổng toàn trường
    SELECT N'TỔNG TOÀN TRƯỜNG' AS CoSo, 
           (SELECT COUNT(MaLHP) FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[LopHocPhan]) + 
           (SELECT COUNT(MaLHP) FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[LopHocPhan]) AS SoLopDuocMo;
END;
GO