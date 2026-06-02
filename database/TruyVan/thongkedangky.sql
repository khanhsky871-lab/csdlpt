USE csdlpt;
GO

CREATE OR ALTER PROCEDURE sp_Global_ThongKeSVDangKy
AS
BEGIN
    SET NOCOUNT ON;
    
    -- 1. Kéo dữ liệu từ CS1 (Đã sửa)
    SELECT N'Cơ sở 1' AS CoSo, COUNT(DISTINCT MaSV) AS SoSVDangKy
    FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[DangKy]
    
    UNION ALL
    
    -- 2. Kéo dữ liệu từ CS2 (Đã sửa)
    SELECT N'Cơ sở 2' AS CoSo, COUNT(DISTINCT MaSV) AS SoSVDangKy
    FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[DangKy]
    
    UNION ALL
    
    -- 3. Tổng Toàn trường (CHỖ NÀY NÈ, PHẢI SỬA ĐỒNG BỘ CẢ Ở ĐÂY NỮA MỚI HẾT LỖI!)
    SELECT N'TỔNG TOÀN TRƯỜNG' AS CoSo, 
           (SELECT COUNT(DISTINCT MaSV) FROM [LINK_CS1].[csdlphantanhanoi].[dbo].[DangKy]) + 
           (SELECT COUNT(DISTINCT MaSV) FROM [LINK_CS2].[csdlptHoChiMinh].[dbo].[DangKy]) AS SoSVDangKy;
END;
GO