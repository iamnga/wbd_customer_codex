# Enterprise CRM Mock UI

Giao diện web mô phỏng cho hệ thống quản lý khách hàng doanh nghiệp. Ứng dụng sử dụng dữ liệu giả lập (mock data) và cung cấp các màn hình:

- **Trang chủ** với số liệu tổng quan và danh sách tác vụ theo khách hàng đang triển khai.
- **Quản lý khách hàng** gồm bảng dữ liệu, bộ lọc nâng cao và điều hướng tới chi tiết khách hàng.
- **Tạo mới/Xem chi tiết/Chỉnh sửa khách hàng** với form nhập liệu, kiểm tra hợp lệ, pipeline trạng thái và quy trình dừng triển khai.
- **Báo cáo** minh họa dashboard Power BI nhúng với các chỉ số chính.

## Cách chạy

Ứng dụng là trang tĩnh, chỉ cần mở trực tiếp tệp `index.html` trong trình duyệt hoặc phục vụ bằng HTTP server bất kỳ, ví dụ:

```bash
python -m http.server 8000
```

Sau đó truy cập [http://localhost:8000](http://localhost:8000) để trải nghiệm giao diện.
