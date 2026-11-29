<div align="center">

# 🧭 ONTRIP

### WEBSITE ĐẶT TOUR & QUẢN LÝ DU LỊCH THÔNG MINH

<br>

![PHP](https://img.shields.io/badge/PHP-8.2%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL%20%2F%20MariaDB-InnoDB-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-MVC-2ea44f?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-22c55e?style=for-the-badge)

<br>

**Đồ án Quản lý Dự án Phần mềm — Nhóm 03**

*Nền tảng đặt tour du lịch trong nước & quốc tế tích hợp tìm kiếm ngôn ngữ tự nhiên, gợi ý tour thông minh, dự báo thời tiết lịch trình và hệ thống điều hành quản trị toàn diện.*

<br>

[📖 Giới thiệu](#-giới-thiệu-dự-án) &nbsp;•&nbsp;
[✨ Tính năng nổi bật](#-tính-năng-nổi-bật) &nbsp;•&nbsp;
[🛠️ Công nghệ sử dụng](#️-công-nghệ-sử-dụng) &nbsp;•&nbsp;
[🗄️ Cấu trúc CSDL](#️-cấu-trúc-cơ-sở-dữ-liệu-ontrip) &nbsp;•&nbsp;
[🚀 Hướng dẫn cài đặt](#-hướng-dẫn-cài-đặt--chạy-thử) &nbsp;•&nbsp;
[👥 Thành viên nhóm](#-thành-viên-nhóm-03)

</div>

---

## 📖 Giới thiệu dự án

**OnTrip** là website quản lý và đặt tour du lịch xây dựng bằng **PHP thuần theo kiến trúc MVC**, kết hợp **PDO (MySQL/MariaDB)** và **JavaScript thuần**. Hệ thống tách biệt rõ hai cổng với hai phiên đăng nhập độc lập:

| Cổng | Đường dẫn | Đối tượng |
| :--- | :---: | :--- |
| 🧳 **Cổng Khách hàng** | `/public/` | Khách hàng |
| 🛡️ **Cổng Quản trị & Vận hành** | `/admin/` | Quản trị viên, nhân viên |

Thay vì chỉ lọc cứng theo từng ô nhập rời rạc, OnTrip hỗ trợ người dùng **tìm kiếm bằng câu ngôn ngữ tự nhiên** (ví dụ: *"Đi Đà Lạt 3 ngày 2 người dưới 5 triệu mùa thu"*), **gợi ý trực tiếp khi gõ phím**, **tự động nới lỏng tiêu chí** khi không có tour khớp hoàn toàn, và kết nối **Open-Meteo Weather API** để dự báo thời tiết từng ngày kèm gợi ý chuẩn bị hành lý phù hợp theo lịch trình khởi hành.

---

## ✨ Tính năng nổi bật

### 🤖 1. Chức năng "Thông minh" hỗ trợ người dùng

| Tính năng | Mô tả |
| :--- | :--- |
| 🔎 **Phân tích câu tìm kiếm tự nhiên** <br>`parseNaturalTourSearch` | Tự động trích xuất điểm đến/khu vực, điểm khởi hành, số ngày, số người lớn/trẻ em, ngân sách tối đa, tháng/mùa vụ và nhu cầu từ câu truy vấn tiếng Việt của khách hàng. |
| ⌨️ **Gợi ý trực tiếp khi gõ phím** <br>Live Autocomplete | Tìm kiếm không dấu chuẩn hóa tiếng Việt (`TourModel::normalizeSearch()`), chấm điểm khớp tên tour/điểm đến kết hợp mức độ phổ biến (`booked_count`), trả về tối đa 4 tour nổi bật kèm ảnh, thời lượng và giá khởi điểm. |
| 🔄 **Gợi ý nới lỏng thông minh** <br>Fallback Recommendations | Khi bộ lọc kết hợp trả về 0 kết quả, hệ thống tự động chẩn đoán nguyên nhân (`budget`, `date`, `days`) và đề xuất 3 tour thay thế sát nhất trong cùng điểm đến hoặc khu vực. |
| 🍂 **Gợi ý theo Mùa vụ & Ưu đãi nhóm tự động** | Nhận diện mùa hiện tại (`Xuân`, `Hạ`, `Thu`, `Đông`) để đề xuất tour phù hợp và tự động tính tạm tính tổng đoàn theo quy tắc ưu đãi nhóm (`5–9` khách giảm `5%`, từ `10` khách giảm `10%`). |
| 🌦️ **Dự báo thời tiết lịch trình & Tư vấn hành lý** <br>`ThoiTietModel` | Lấy dự báo thời tiết theo tọa độ điểm đến và ngày khởi hành qua **Open-Meteo API** (có mô hình khí hậu dự phòng khi vượt tầm 16 ngày), giải mã thời tiết tiếng Việt và sinh khuyến nghị trang phục, vật dụng cần mang. |

### 🧳 2. Phân hệ Khách hàng (`/public/`)

- 🗺️ **Khám phá & Lọc Tour:** 48 tour mẫu (24 trong nước, 24 quốc tế), lọc đồng bộ trên từng lịch khởi hành (điểm đến, nơi khởi hành, ngày đi, mức giá, ngân sách, mùa vụ, nhu cầu), sắp xếp và phân trang 12 tour/trang.
- 🎫 **Đặt tour & Quản lý đơn đặt:** Chọn lịch khởi hành còn chỗ, nhập nhiều hành khách (`Người lớn` / `Trẻ em`), đồng bộ 2 chiều người liên hệ với Người lớn 1, áp dụng ưu đãi nhóm + voucher (`ONTRIP10`, `ONTRIP5`, `HE2026`, `VIPTOUR`); máy chủ tính lại tiền, kiểm tra chỗ trống bằng transaction `FOR UPDATE` và chụp đơn giá vào đơn.
- 💳 **Thanh toán mô phỏng & Mã QR:** Hỗ trợ chọn thanh toán khi nhận xác nhận, chuyển khoản VietQR, thẻ quốc tế (Visa/Mastercard) và thanh toán tại văn phòng; hiển thị **mã QR Vietcombank (VietQR) & VISA QR mô phỏng** với tên người nhận theo tài khoản `admin` và số tài khoản ngẫu nhiên.
- 👤 **Tài khoản, Đánh giá & Tương tác:** Đăng ký, đăng nhập, **Hồ sơ cá nhân & Đổi mật khẩu** ngay trong menu icon tài khoản (upload ảnh đại diện tối đa `5 MB`), viết/sửa/xóa đánh giá sao trên trang chi tiết tour, nhận thông báo đơn đặt và chat tư vấn hai chiều với nhân viên (có chống spam).

### 🛡️ 3. Phân hệ Quản trị (`/admin/`)

- 📊 **Bảng điều khiển** (`dashboard`): Thống kê tổng số tour, tour công bố, điểm đến hoạt động, lịch sắp khởi hành và danh sách 5 lịch gần nhất.
- 🏝️ **Quản lý Tour** (`tours`), **Danh mục** (`danh_muc`) & **Lịch khởi hành** (`lich_khoi_hanh`): CRUD khu vực, điểm đến, nhu cầu, tour (ảnh đại diện, mùa vụ, ưu đãi, lịch trình từng ngày), lịch khởi hành và xem danh sách hành khách theo chuyến.
- 📋 **Quản lý Đơn đặt** (`orders`) & **Thống kê đặt tour** (`thong_ke`): Xác nhận/hoàn thành/hủy đơn, ghi nhận thanh toán mô phỏng (chặn hoàn thành khi chưa thu tiền); thống kê đơn đặt, lượt khách, tỷ lệ hủy và doanh thu theo thời gian/tour/phương thức thanh toán.
- 💬 **Tư vấn & Bình luận** (`yeu_cau_tu_van`, `danh_gia`): Hộp thư chat phản hồi khách hàng hai chiều; kiểm duyệt ẩn/hiện và phản hồi đánh giá hiển thị dưới nhận xét của khách.
- 🔐 **Quản lý Tài khoản** (`accounts`) & **Khách hàng** (`customers`): Dành riêng cho `admin` — tạo/sửa/khóa/mở/xóa có kiểm tra ràng buộc dữ liệu, kèm trang Hồ sơ cá nhân & Đổi mật khẩu.

---

## 🛠️ Công nghệ sử dụng

| Thành phần | Công nghệ / Phiên bản | Vai trò |
| :--- | :--- | :--- |
| ⚙️ **Backend** | PHP `8.2+` (thuần, kiến trúc MVC) | Điều hướng, xử lý nghiệp vụ, CSRF, xác thực & upload ảnh |
| 🗄️ **Cơ sở dữ liệu** | MariaDB `10.4+` / MySQL (`InnoDB`, `utf8mb4_unicode_ci`) | Lưu trữ 16 bảng quan hệ, khóa ngoại & transaction |
| 🔗 **Truy vấn CSDL** | PHP PDO (`ATTR_EMULATE_PREPARES => false`) | Prepared statements chống SQL Injection, khóa dòng `FOR UPDATE` |
| 🎨 **Frontend** | HTML5, CSS3, Bootstrap `5.3.8` (CDN CSS), Vanilla JavaScript ES6+ | Giao diện responsive, Fetch API (autocomplete, chat polling, đánh giá) |
| 🔤 **Kiểu chữ & Icon** | Google Fonts (`Be Vietnam Pro`), SVG Sprite nội bộ | Đồng bộ giao diện, không cần npm/Webpack/Vite |
| 🌐 **Dịch vụ tích hợp** | Open-Meteo Weather API, VietQR / VISA SVG nội bộ | Dự báo thời tiết theo chặng tour, mô phỏng mã QR thanh toán |
| 💻 **Môi trường chạy** | XAMPP (Apache + MariaDB/MySQL) | Không yêu cầu Composer hay Node.js để vận hành |

---

## 📁 Cấu trúc dự án

```text
QLDAPM_Nhom03/
├── admin/
│   ├── .htaccess                  # Cấu hình giới hạn upload cho trang quản trị
│   └── index.php                  # Cổng vào quản trị (session riêng ONTRIP_ADMIN)
├── app/
│   ├── controllers/               # 13 Controller (Home, Tour, DonDat, TaiKhoan, Admin, ThongKe, TuVan...)
│   ├── models/                    # 12 Model PDO (tour, don_dat, tai_khoan, thoi_tiet, thong_ke, danh_gia...)
│   └── views/                     # Giao diện khách hàng (home, tour, don_dat, tai_khoan) & admin (12 mục)
├── config/
│   └── database.php               # Khởi tạo & dùng chung kết nối PDO
├── database/
│   ├── ontrip.sql                 # Schema 16 bảng, dữ liệu mẫu & các khối CAP_NHAT_*
│   └── database_changes.md        # Nhật ký thay đổi cấu trúc CSDL qua từng giai đoạn
├── public/
│   ├── assets/
│   │   ├── css/style.css          # Stylesheet toàn hệ thống (khách hàng & quản trị)
│   │   ├── images/                # Banner, ảnh điểm đến, ảnh 48 tour, ảnh người dùng
│   │   └── js/script.js           # Tìm kiếm NLP, autocomplete, đặt tour, QR, chat
│   └── index.php                  # Front controller cổng khách hàng
├── index.php                      # Điều hướng HTTP 302 từ thư mục gốc vào public/
└── README.md
```

---

## 🗄️ Cấu trúc Cơ sở dữ liệu (`ontrip`)

CSDL `ontrip` sử dụng bộ mã `utf8mb4_unicode_ci` gồm **16 bảng** trong [`database/ontrip.sql`](database/ontrip.sql):

| Nhóm bảng | Tên bảng | Vai trò chính |
| :--- | :--- | :--- |
| 🗂️ **Danh mục & Tour** | `khu_vuc_tour`, `diem_den`, `nhu_cau` | Phân loại trong nước/quốc tế, 6 vùng miền, điểm đến kèm ảnh và danh mục nhu cầu |
| 📅 **Nội dung & Lịch** | `tour`, `lich_trinh_ngay`, `tour_nhu_cau`, `lich_khoi_hanh` | Thông tin 48 tour mẫu (mùa vụ, giảm giá), lịch trình từng ngày và 144 lịch khởi hành |
| 👤 **Tài khoản** | `tai_khoan` | Tài khoản `admin`, `nhan_vien`, `khach_hang`, ảnh đại diện `hinh_anh`, mật khẩu `password_hash()` |
| 🎫 **Đặt tour & Thanh toán** | `don_dat_tour`, `chi_tiet_don_dat`, `thanh_toan` | Lưu đơn đặt (**chụp đơn giá tại thời điểm đặt**), hành khách và giao dịch thanh toán mô phỏng |
| 💬 **Tương tác & Hậu mãi** | `thong_bao`, `danh_gia_tour`, `yeu_cau_tu_van`, `tin_nhan_tu_van`, `gioi_han_tu_van` | Thông báo sự kiện đơn/tư vấn, đánh giá & phản hồi quản trị, chat tư vấn hai chiều và chống spam |

> 💡 **Tính chỗ còn thực tế:** Số chỗ trống của mỗi lịch khởi hành được tính trực tiếp bằng SQL (`so_cho - SUM(so_nguoi_lon + so_tre_em)` của các đơn có `trang_thai <> 'da_huy'`) kết hợp khóa `FOR UPDATE` khi đặt tour.

> 🔧 **Quản lý nâng cấp schema:** Mọi thay đổi CSDL đều nằm trong [`database/ontrip.sql`](database/ontrip.sql) qua các khối `BEGIN CAP_NHAT_...` / `END CAP_NHAT_...` an toàn khi chạy lại và được ghi nhận tại [`database/database_changes.md`](database/database_changes.md).

---

## 🔄 Quy trình phát triển

- 🌿 **Phân nhánh Git theo thành viên:** Mỗi thành viên làm việc trên nhánh riêng (`<MSSV>_<HoTen>`), đối chiếu diff trước khi gộp về `main` và bảo toàn phần CSS/JS dùng chung của thành viên khác.
- 🔒 **Tách lớp MVC & Bảo mật:** Mọi biểu mẫu `POST` kiểm tra CSRF token (`hash_equals`); mật khẩu dùng `password_hash()`/`password_verify()`; phiên quản trị kiểm tra `admin_credential_stamp` trên từng request; upload ảnh kiểm tra MIME thực (`finfo` + `getimagesize`) và mã hóa lại qua GD.

---

## 🚀 Hướng dẫn cài đặt & Chạy thử

### 📋 Yêu cầu môi trường

- **XAMPP** có **Apache**, **PHP 8.2+** (bật `pdo_mysql`, `mbstring`, `fileinfo`, khuyến nghị bật `gd`) và **MariaDB 10.4+ / MySQL 8.0+**.
- Không cần cài Composer hay Node.js.

### 🪜 Các bước thực hiện

**1️⃣ Clone hoặc chép mã nguồn** vào thư mục `htdocs/QLDAPM_Nhom03` của XAMPP:

```bash
git clone <repo-url> QLDAPM_Nhom03
```

**2️⃣ Khởi động Apache và MySQL** trong **XAMPP Control Panel**.

**3️⃣ Import cơ sở dữ liệu:**

- Mở `http://localhost/phpmyadmin`, tạo database **`ontrip`** (`utf8mb4_unicode_ci`).
- Chọn tab **Import** → chọn tệp [`database/ontrip.sql`](database/ontrip.sql) → nhấn **Import**.
- *(Nếu máy đã cài bản cũ trước đó, xem [`database/database_changes.md`](database/database_changes.md) để chạy các khối `CAP_NHAT_...` mới nhất).*

**4️⃣ Kiểm tra cấu hình kết nối (tùy chọn):** Tệp [`config/database.php`](config/database.php) mặc định dùng `127.0.0.1:3306`, database `ontrip`, user `root`, mật khẩu trống (hỗ trợ ghi đè qua biến môi trường `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`).

**5️⃣ Mở trình duyệt truy cập qua Apache:**

| Trang | Địa chỉ |
| :--- | :--- |
| 🧳 **Trang khách hàng** | <http://localhost/QLDAPM_Nhom03/> (tự chuyển hướng vào `public/`) |
| 🛡️ **Trang quản trị** | <http://localhost/QLDAPM_Nhom03/admin/> |

### 🔗 Bảng URL & Tài khoản mẫu

**Các đường dẫn chính:**

| Chức năng | Đường dẫn |
| :--- | :--- |
| Danh sách tour | <http://localhost/QLDAPM_Nhom03/public/index.php?page=tours&type=domestic> |
| Chi tiết & Đặt tour | <http://localhost/QLDAPM_Nhom03/public/index.php?page=booking&type=domestic&id=mb01> |
| Đơn đặt / Hồ sơ cá nhân / Liên hệ | `?page=orders`, `?page=profile`, `?page=lien_he` |
| Quản lý đơn đặt / Thống kê đặt tour (admin) | `?action=orders`, `?action=thong_ke` |

**Tài khoản mẫu trong `ontrip.sql`:**

| Vai trò | Tài khoản | `vai_tro` |
| :--- | :--- | :---: |
| 🛡️ Quản trị viên | `admin@gmail.com` | `admin` |
| 🧑‍💼 Nhân viên | `nhanvien@gmail.com`, `nam@gmail.com`, `khoa@gmail.com`, `quan@gmail.com`, `khanh@gmail.com` | `nhan_vien` |
| 🧳 Khách hàng mẫu | `khachhang@gmail.com` (hoặc đăng ký tài khoản mới trực tiếp tại `/public/index.php?page=register`) | — |

---

## 👥 Thành viên nhóm 03

| STT | Họ và tên | Mã sinh viên | Nhánh Git | Email nhân sự |
| :---: | :--- | :---: | :--- | :--- |
| 1 | **Tống Nhựt Nam** | `DTH235702` | `DTH235702_TongNhutNam` | `nam@gmail.com` |
| 2 | **Trần Đăng Khoa** | `DTH235680` | `DTH235680_TranDangKhoa` | `khoa@gmail.com` |
| 3 | **Tạ Hồng Quân** | `DTH235741` | `DTH235741_TaHongQuan` | `quan@gmail.com` |
| 4 | **Nguyễn Quang Khanh** | `DPM225432` | `DPM225432_NguyenQuangKhanh` | `khanh@gmail.com` |

---

<p align="center">
  <strong>OnTrip</strong> · Đồ án Quản lý Dự án Phần mềm — Nhóm 03 (2026)
</p>
