# Báo cáo Xử lý Dữ liệu Đầu vào – Learning Page Bất động sản

**Ngày thực hiện:** 31/12/2026  
**Thư mục nguồn:** `C:\Users\acer\Downloads\BST`  
**Thư mục đầu ra website:** `C:\Users\acer\Downloads\BST\real-estate-learning`

---

## 1. Thống kê tổng quan kiểm kê dữ liệu

- **Tổng số tệp phát hiện trong thư mục gốc:** **88 tệp** (thuộc 6 thư mục chính: `HÌNH ẢNH MKT`, `LAYOUT, MẶT BẰNG`, `PHỐI CẢNH`, `TIÊU CHUẨN BÀN GIAO`, `TIẾN ĐỘ DỰ ÁN`, `VỊ TRÍ - LIÊN KẾT VÙNG`).
- **Phân loại theo định dạng:**
  - Hình ảnh (`.jpg`, `.jpeg`, `.png`): **82 tệp**
  - Tài liệu PDF (`.pdf`): **4 tệp**
  - Video (`.mp4`): **2 tệp**
- **Số tệp đã đọc và phân tích thành công:** **86 / 88 tệp** (4/4 PDF, 81/82 ảnh, 1/2 video).
- **Số tệp không thể đọc tự động (do vượt giới hạn dung lượng / kích thước):** **2 tệp**.
- **Số cặp tệp trùng lặp hoàn toàn (trùng mã băm MD5):** **3 cặp** (6 tệp).

---

## 2. Nhóm kiến thức & Bài học đã xây dựng

Từ dữ liệu thực tế, nội dung được phân loại thành **6 danh mục kiến thức** với **11 bài học** có cấu trúc thống nhất:

| STT | Danh mục | Số bài học | Nội dung chính |
| --- | --- | --- | --- |
| 1 | **Tổng quan dự án** | 2 | Giới thiệu Gamuda Central Park & 3 tòa tháp (Tháp Brighton); Tổng mặt bằng & phân khu Gamuda City |
| 2 | **Vị trí & Liên kết vùng** | 2 | Kết nối giao thông Yên Sở (Vành đai 3, Pháp Vân - Cầu Giẽ, Bến xe Yên Sở); Bản đồ quy hoạch & tuyến Metro tham khảo (Guland) |
| 3 | **Mặt bằng & Căn hộ** | 3 | Mặt bằng điển hình Tháp Brighton (tầng 8-12 & 15-40); Chi tiết 6 loại hình căn hộ (Studio – 3PN); Đối chiếu Rumor vs Tháp Brighton |
| 4 | **Hệ thống tiện ích** | 2 | 8 tiện ích trong nhà + 20 tiện ích Tầng 1; 22 tiện ích Tầng 6 + Không gian công viên 300 ha |
| 5 | **Tiêu chuẩn bàn giao** | 1 | Bảng 14 hạng mục vật liệu & thương hiệu thiết bị bàn giao dự kiến Tháp Brighton |
| 6 | **Tiến độ & Lộ trình** | 1 | Tiến độ thi công Q4/2026 (Tháng 10 – Tháng 12), tổng thầu Phục Hưng Holdings, lộ trình mở bán Q4/2026 & bàn giao dự kiến 2029 |

---

## 3. Các tệp không đọc được

1. `TIẾN ĐỘ DỰ ÁN/THÁNG 11/09112026 tien do Gamuda.mp4`
   - **Lý do:** Dung lượng **150,2 MB** (157.497.379 bytes), vượt giới hạn 100 MB của công cụ đọc video tự động.
2. `LAYOUT, MẶT BẰNG/Gamuda yên sở.jpg`
   - **Lý do:** Kích thước ảnh **16667 × 11100 px** (~185 triệu điểm ảnh), vượt giới hạn 100 triệu điểm ảnh của công cụ đọc ảnh tự động. *(Lưu ý: Đã sử dụng tệp `TMB Gamuda yên sở.jpg` và `Central Park_Amenities Map.pdf` có nội dung tương ứng để thay thế).*

---

## 4. Các tệp trùng lặp (MD5 giống hệt nhau)

| STT | Cặp tệp trùng lặp | Dung lượng |
| --- | --- | --- |
| 1 | `LAYOUT, MẶT BẰNG/Rumor/1793583406860_..._ca1ada398b70bdffc7d7eed255599e3f.jpg` và `1793583406899_..._880104169e9dfc4ba277534fd6723dda.jpg` | 446.717 bytes |
| 2 | `PHỐI CẢNH/CENTRAL PARK_CGI_5_Bird_s nest playground.jpeg` và `.jpg` | 14.856.011 bytes |
| 3 | `PHỐI CẢNH/CENTRAL PARK_CGI_6_Lobby Tower B.jpeg` và `.jpg` | 9.239.503 bytes |

Ngoài ra, `TIÊU CHUẨN BÀN GIAO/Brighton_dự kiến TCBG_Tóm tắt_CP.pdf` và `ĐIỀU KIỆN BÀN GIAO (dự kiến).jpg` chứa cùng một bảng nội dung dưới hai định dạng khác nhau (PDF và JPG).

---

## 5. Nội dung mâu thuẫn / cần quản trị viên kiểm tra lại

1. **Khác biệt giữa bộ tài liệu `Rumor` và hồ sơ `Tháp Brighton`:**
   - **Tên gọi:** Bản Rumor dùng tên `Central Residence` (ví dụ `A TOWER - Central Residence`), còn hồ sơ mới dùng `Central Park - A Gamuda Land Community` và `Tháp Brighton` (Tòa B).
   - **Diện tích & Loại căn hộ:** Một số mã căn Tòa B trên bản `Rumor/Tổng Mặt bằng căn hộ.jpg` có diện tích chênh lệch nhẹ so với bản vẽ chính thức dự kiến `Central Park_Typical Floor Layout-8-12.pdf` (ví dụ `B1-01` bản Rumor ghi `70,1 m²`, bản Brighton tầng 8-12 ghi `71,6 m²` NFA). Ngoài ra, bản Rumor có căn `4PN` ở Tòa C (`C3-05: 128,5 m²`), trong khi Tòa B chỉ có Studio đến 3PN.
   - **Số lượng tiện ích:** Bản đồ tiện ích Rumor liệt kê `40 tiện ích`, còn `Central Park_Amenities Map.pdf` liệt kê `8` tiện ích tháp + `42` tiện ích ngoài trời (tổng `50` hạng mục).
2. **Lỗi đặt tên tệp nguồn:**
   - Tệp `LAYOUT, MẶT BẰNG/3PN loại B.jpg` có tiêu đề bên trong ảnh là **"3 Phòng Ngủ A | Mặt bằng tầng điển hình tầng 15-31 & 35-40"** (mã căn `B1-04`, `B2-06`, `B3-06`), không phải 3PN loại B.
3. **Thông tin quy hoạch & hạ tầng cần kiểm chứng thêm:**
   - Ảnh `VỊ TRÍ - LIÊN KẾT VÙNG/screenshot_1784621162.png` là ảnh chụp màn hình bản đồ Guland (hiển thị nhiều tuyến Metro quy hoạch), chỉ mang tính tham khảo.
   - Mốc **"Bến xe Yên Sở hoạt động từ 10/2026"** (ảnh MKT) và **"Mở bán đợt 1 Quý IV/2026, bàn giao năm 2029"** (video Tháng 10/2026) là thông tin truyền thông/dự kiến, cần đối chiếu cập nhật thực tế khi triển khai tư vấn.
