# Growth Account

Bản thử giao diện tiết kiệm bằng HTML, CSS và JavaScript thuần. Dữ liệu nằm trong bộ nhớ và được đặt lại khi tải lại trang. Không có giao dịch thật.

## Chạy trong VS Code

Mở cả thư mục Growth Account. Cần Node.js 20 trở lên, không cần cài thư viện.

- Nhấn F5 để mở preview trên một cổng trống. Nhấn Shift+F5 để dừng.
- Hoặc chạy `npm run dev` trong Terminal và mở http://127.0.0.1:5173/?style=app. Dừng bằng Ctrl+C.
- Lưu file trong src hoặc index.html để tự tải lại trang. Chạy `npm run check` để kiểm tra cú pháp.

Tham số `?style=app` bật nền tối cho công cụ tính lãi. Thêm `#tinh-lai` vào cuối URL để mở thẳng công cụ. Bỏ tham số để xem phiên bản sáng.

## Sửa giao diện

| File | Nội dung |
| --- | --- |
| index.html | Khung điện thoại và thứ tự tải mã |
| src/styles.css | Giao diện, màu sắc, kích thước |
| src/core.js | Thành phần dùng chung, điều hướng, nội dung và hình minh hoạ |
| src/products.js | Tab, card và danh sách sản phẩm |
| src/an-tam.js | Luồng An Tâm và bảo hiểm |
| src/nhu-y.js | Trang Như Ý, thiết lập Ultra, lịch gửi và các hàm tính |
| src/calculator.js | Màn công cụ tính lãi |
| src/accounts.js | Xác nhận, quản lý mục tiêu và tài khoản |
| src/main.js | Điểm khởi chạy |

Các script dùng chung phạm vi toàn cục để giữ tương thích với các nút có onclick. Giữ thứ tự tải trong index.html.

Nhu-Y-Test.html là bản xuất riêng. Chỉ cập nhật khi có yêu cầu xuất file. Để di chuyển project, sao chép cả thư mục.
