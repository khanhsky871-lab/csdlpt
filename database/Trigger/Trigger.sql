USE csdlpt;
GO
-- 1. TRIGGER ĐĂNG KÝ 
CREATE TRIGGER trg_DangKy_Insert
ON DangKy
AFTER INSERT
NOT FOR REPLICATION
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @MaLHP VARCHAR(20), @SiSoHT INT, @Max INT;
    
    SELECT @MaLHP = MaLHP FROM inserted;

    -- Dùng WITH (UPDLOCK) để khóa dòng, xử lý tranh chấp 2 SV đăng ký cùng lúc
    SELECT @SiSoHT = SiSoHienTai, @Max = SiSoToiDa 
    FROM LopHocPhan WITH (UPDLOCK) 
    WHERE MaLHP = @MaLHP;

    IF (@SiSoHT >= @Max)
    BEGIN
        RAISERROR (N'Thất bại! Lớp học phần đã hết chỗ.', 16, 1);
        ROLLBACK TRANSACTION;
    END
    ELSE
    BEGIN
        UPDATE LopHocPhan 
        SET SiSoHienTai = @SiSoHT + 1 
        WHERE MaLHP = @MaLHP;
    END
END;
GO
-- 2. TRIGGER HỦY ĐĂNG KÝ
CREATE TRIGGER trg_DangKy_Delete
ON DangKy
AFTER DELETE
NOT FOR REPLICATION
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @MaLHP VARCHAR(20);
    SELECT @MaLHP = MaLHP FROM deleted;

    UPDATE LopHocPhan 
    SET SiSoHienTai = SiSoHienTai - 1 
    WHERE MaLHP = @MaLHP AND SiSoHienTai > 0;
END;
GO

-- 3. TRIGGER CHỐNG TRÙNG LỊCH HỌC 
CREATE TRIGGER trg_DangKy_ChongTrungLich
ON DangKy
AFTER INSERT
NOT FOR REPLICATION
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @MaSV VARCHAR(20), @MaLHPMoi VARCHAR(20), @LichHocMoi NVARCHAR(255);
    SELECT @MaSV = MaSV, @MaLHPMoi = MaLHP FROM inserted;
    
    -- Lấy lịch học của môn vừa đăng ký
    SELECT @LichHocMoi = LichHoc FROM LopHocPhan WHERE MaLHP = @MaLHPMoi;

    -- Quét xem sinh viên này có môn nào đã đăng ký bị trùng cái LichHoc này chưa
    -- (Có check thêm điều kiện LichHoc IS NOT NULL để bỏ qua những lớp chưa xếp lịch)
    IF @LichHocMoi IS NOT NULL AND EXISTS (
        SELECT 1 FROM DangKy d 
        JOIN LopHocPhan l ON d.MaLHP = l.MaLHP 
        WHERE d.MaSV = @MaSV AND d.MaLHP != @MaLHPMoi AND l.LichHoc = @LichHocMoi
    )
    BEGIN
        RAISERROR (N'Thất bại! Lớp học phần này bị trùng lịch với một lớp bạn đã đăng ký.', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;
GO
-- 4. TRIGGER BẢO VỆ SĨ SỐ 
CREATE TRIGGER trg_LopHP_UpdateSiSo
ON LopHocPhan
AFTER UPDATE
NOT FOR REPLICATION
AS
BEGIN
    SET NOCOUNT ON;
    IF UPDATE(SiSoToiDa)
    BEGIN
        DECLARE @MaxMoi INT, @HienTai INT;
        SELECT @MaxMoi = SiSoToiDa, @HienTai = SiSoHienTai FROM inserted;

        IF (@MaxMoi < @HienTai)
        BEGIN
            RAISERROR (N'Lỗi! Không thể giảm Sĩ số tối đa xuống thấp hơn số sinh viên đang học.', 16, 1);
            ROLLBACK TRANSACTION;
        END
    END
END;
GO
-- 5. TRIGGER BẢO VỆ LỚP HỌC PHẦN 
CREATE TRIGGER trg_LopHP_Delete
ON LopHocPhan
INSTEAD OF DELETE
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @MaLHP VARCHAR(20);
    SELECT @MaLHP = MaLHP FROM deleted;

    IF EXISTS (SELECT 1 FROM DangKy WHERE MaLHP = @MaLHP)
    BEGIN
        RAISERROR (N'Lỗi! Lớp đang có sinh viên đăng ký, không thể xóa! Vui lòng hủy đăng ký của SV trước.', 16, 1);
    END
    ELSE
    BEGIN
        -- Nếu lớp trống (chưa có ai đăng ký) thì cho phép xóa bình thường
        DELETE FROM LopHocPhan WHERE MaLHP = @MaLHP;
    END
END;
GO