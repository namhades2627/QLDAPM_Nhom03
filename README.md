# OnTrip — Hệ Thống Đặt & Quản Lý Tour Du Lịch

**Đồ án môn học Quản lý Dự án Phần mềm — Nhóm 03**

**OnTrip** là hệ thống web quản lý và đặt tour du lịch trong nước & quốc tế được xây dựng bằng **PHP thuần theo kiến trúc MVC**, kết hợp **MySQL/MariaDB (PDO)** và **JavaScript thuần**. Hệ thống tách biệt rõ **Cổng Khách hàng** (`/public/`) và **Cổng Quản trị & Vận hành** (`/admin/`), hỗ trợ đầy đủ quy trình từ tìm kiếm tour thông minh, dự báo thời tiết lịch trình, đặt tour, thanh toán mô phỏng kèm mã VietQR đến thống kê đặt tour – doanh thu và chăm sóc khách hàng hai chiều.

---

## Mục lục

1. [Giới thiệu dự án](#1-giới-thiệu-dự-án)
2. [Thành viên nhóm 03](#2-thành-viên-nhóm-03)
3. [Các phân hệ & Tính năng chính](#3-các-phân-hệ--tính-năng-chính)
4. [Các chức năng "Thông minh" nổi bật](#4-các-chức-năng-thông-minh-nổi-bật)
5. [Công nghệ sử dụng](#5-công-nghệ-sử-dụng)
6. [Cấu trúc thư mục dự án](#6-cấu-trúc-thư-mục-dự-án)
7. [Thiết kế Cơ sở dữ liệu (`ontrip`)](#7-thiết-kế-cơ-sở-dữ-liệu-ontrip)
8. [Quy trình phát triển & Làm việc nhóm](#8-quy-trình-phát-triển--làm-việc-nhóm)
9. [Hướng dẫn cài đặt & Chạy thử](#9-hướng-dẫn-cài-đặt--chạy-thử)
10. [Bảng URL truy cập nhanh](#10-bảng-url-truy-cập-nhanh)
11. [Giới hạn hiện tại & Hướng phát triển](#11-giới-hạn-hiện-tại--hướng-phát-triển)

---

## 1. Giới thiệu dự án

OnTrip giải quyết trọn vẹn bài toán vận hành tour du lịch cho doanh nghiệp vừa và nhỏ với hai luồng người dùng độc lập về phiên đăng nhập (`PHPSESSID` cho khách hàng và `ONTRIP_ADMIN` cho quản trị/nhân viên):

- **Phía Khách hàng:** Tra cứu tour theo nhu cầu/khu vực/mùa vụ/ngân sách, xem chi tiết lịch trình kèm dự báo thời tiết từng ngày, đặt tour nhiều hành khách với ưu đãi theo nhóm & mã giảm giá, theo dõi tiến trình đơn đặt, thanh toán mô phỏng qua Vietcombank (VietQR) / thẻ quốc tế / tại văn phòng, đánh giá tour đã trải nghiệm và trao đổi tư vấn trực tiếp với nhân viên.
- **Phía Quản trị & Nhân viên:** Điều phối toàn bộ vòng đời dữ liệu gồm Tour, Danh mục (Khu vực, Điểm đến, Nhu cầu), Lịch khởi hành & số chỗ, Đơn đặt tour & ghi nhận thanh toán, Thống kê đặt tour & doanh thu, Hộp thư tư vấn hai chiều, Quản lý bình luận/đánh giá và Quản lý tài khoản phân quyền (`admin` / `nhan_vien` / `khach_hang`).

---

## 2. Thành viên nhóm 03

| STT | Họ và tên | Mã sinh viên | Nhánh Git phát triển |
| :---: | --- | :---: | --- | --- |
| 1 | **Tống Nhựt Nam** | `DTH235702` | `DTH235702_TongNhutNam` | 
| 2 | **Trần Đăng Khoa** | `DTH235680` | `DTH235680_TranDangKhoa` |
| 3 | **Tạ Hồng Quân** | `DTH235741` | `DTH235741_TaHongQuan` | 
| 4 | **Nguyễn Quang Khanh** | `DPM225432` | `DPM225432_NguyenQuangKhanh` | 

> Danh sách 4 hướng dẫn viên trên trang **Liên hệ** (`app/models/lien_he.php`) được đồng bộ trực tiếp với bảng `tai_khoan` (`vai_tro = 'nhan_vien'`) và ảnh đại diện tại `public/assets/images/users/`.

---

## 3. Các phân hệ & Tính năng chính

### 3.1. Phân hệ Khách hàng (`/public/`)
- **Trang chủ:** Banner tự chuyển, thanh tìm tour nhanh, tour nổi bật (ưu tiên lượt đặt cao), tour theo mùa vụ hiện tại, khám phá điểm đến (tối đa 5 điểm mỗi nhóm trong nước/quốc tế) và bảng tin mẫu.
- **Danh sách & Chi tiết Tour:** 48 tour mẫu (24 trong nước, 24 quốc tế), lọc đa tiêu chí đồng bộ cùng một lịch khởi hành (điểm đến, điểm khởi hành, ngày/tháng đi, mức giá, ngân sách, mùa vụ, nhu cầu), sắp xếp và phân trang mượt mà; trang chi tiết hiển thị lịch trình từng ngày, lịch khởi hành còn chỗ, tour liên quan và hệ thống đánh giá sao.
- **Đặt tour & Quản lý đơn đặt:**
  - Chọn lịch khởi hành cụ thể, thêm nhiều hành khách (`Người lớn` ≥ 12 tuổi bắt buộc CCCD/Hộ chiếu, `Trẻ em` < 12 tuổi) và đồng bộ 2 chiều người liên hệ với Người lớn 1.
  - Tự động áp dụng ưu đãi nhóm (`5–9` khách giảm `5%`, từ `10` khách giảm `10%`) và mã giảm giá (`ONTRIP10`, `ONTRIP5`, `HE2026`, `VIPTOUR`).
  - Máy chủ tính lại toàn bộ giá trị đơn, kiểm tra số chỗ trống trong transaction `FOR UPDATE` và **chụp lại đơn giá tại thời điểm đặt** vào `don_dat_tour`.
  - Theo dõi trạng thái 4 bước (`Chờ xác nhận → Đã xác nhận → Hoàn thành`, hoặc `Đã hủy`), hủy đơn khi đang chờ xác nhận, cập nhật ghi chú hoặc đổi phương thức thanh toán.
- **Thanh toán mô phỏng & Mã QR:** Hỗ trợ 4 lựa chọn lúc đặt (`Thanh toán khi nhận xác nhận`, `Chuyển khoản ngân hàng VietQR`, `Thẻ quốc tế Visa/Mastercard`, `Thanh toán tại văn phòng OnTrip`) và hiển thị thẻ **mã QR Vietcombank (VietQR) / VISA QR** mô phỏng (tên người nhận lấy động từ tài khoản `admin`, số tài khoản VCB 10 chữ số sinh ngẫu nhiên).
- **Tài khoản, Hồ sơ & Thông báo:** Đăng ký, đăng nhập, **Hồ sơ cá nhân & Đổi mật khẩu** ngay trong menu icon tài khoản (upload ảnh đại diện `JPG/PNG/GIF/WEBP` ≤ 5 MB với xem trước cục bộ), chuông thông báo đơn đặt & phản hồi tư vấn theo thời gian thực khi dùng chat.
- **Liên hệ & Chat tư vấn hai chiều:** Gửi yêu cầu tư vấn (có chống spam theo token, honeypot, giới hạn tần suất theo IP/email trong bảng `gioi_han_tu_van`) và cửa sổ chat nhúng/toàn trang tự động cập nhật tin nhắn mỗi 8 giây.

### 3.2. Phân hệ Quản trị (`/admin/`)
- **Bảng điều khiển (`dashboard`):** Tổng quan số lượng tour, tour đã công bố, điểm đến hoạt động, lịch sắp khởi hành và 5 lịch khởi hành gần nhất.
- **Quản lý tour (`tours`) & Danh mục (`danh_muc`):** CRUD khu vực, điểm đến, nhu cầu và tour (kèm ảnh đại diện, mùa vụ, phần trăm giảm giá và lịch trình chi tiết từng ngày).
- **Quản lý lịch khởi hành (`lich_khoi_hanh`):** CRUD lịch đi/ngày về, giá người lớn/trẻ em, sức chứa, hạn đặt và xem danh sách hành khách theo từng chuyến.
- **Quản lý đơn đặt (`orders`):** Lọc theo trạng thái/từ khóa, xem chi tiết hành khách & giao dịch, chuyển trạng thái (`Chờ xác nhận → Đã xác nhận → Hoàn thành` hoặc `Đã hủy`), **ghi nhận thanh toán mô phỏng** và chặn hoàn thành đơn khi chưa ghi nhận thanh toán.
- **Thống kê đặt tour (`thong_ke`):** Bộ lọc theo khoảng thời gian nhanh (`Tất cả`, `Tháng này`, `30 ngày qua`, `Năm nay`), từ ngày – đến ngày, theo từng tour và gộp theo tháng/ngày; hiển thị 4 KPI (doanh thu đã thu, doanh thu chờ thu, tổng đơn, tổng lượt khách & tỷ lệ hủy), biểu đồ thanh doanh thu theo kỳ, phân bố trạng thái đơn, cơ cấu phương thức thanh toán, Top 10 tour và giao dịch gần đây.
- **Yêu cầu tư vấn (`yeu_cau_tu_van`):** Hộp thư hội thoại hai chiều có tìm kiếm, phân trang và phản hồi khách hàng trực tiếp.
- **Quản lý bình luận (`danh_gia`):** Lọc đánh giá theo sao/tour/trạng thái, ẩn/hiện bình luận và gửi/sửa/xóa **phản hồi chính thức từ OnTrip** hiển thị dưới đánh giá ở trang chi tiết tour.
- **Quản lý tài khoản (`accounts`) & Khách hàng (`customers`):** Dành riêng cho `admin` — tạo/sửa/khóa/mở/xóa có kiểm tra ràng buộc khóa ngoại và bảo vệ tài khoản admin cuối cùng; kèm trang **Hồ sơ cá nhân** (`profile`) và **Đổi mật khẩu** (`password`).

---

## 4. Các chức năng "Thông minh" nổi bật

OnTrip tích hợp các cơ chế hỗ trợ tìm kiếm, gợi ý và chuẩn bị hành trình theo ngữ cảnh mà không cần phụ thuộc thư viện AI bên ngoài:

1. **Phân tích câu tìm kiếm ngôn ngữ tự nhiên (`parseNaturalTourSearch` — `public/assets/js/script.js`):**
   - Người dùng có thể nhập câu tự nhiên trên thanh tìm kiếm navbar (ví dụ: *"Đi Đà Lạt 3 ngày 2 người dưới 5 triệu mùa thu từ Hà Nội nghỉ dưỡng"*).
   - Hệ thống tự động tách ý định thành các tham số có cấu trúc: **điểm đến / khu vực**, **nơi khởi hành**, **số ngày**, **số người lớn & trẻ em**, **ngân sách tối đa**, **tháng / mùa vụ** (`xuan`, `ha`, `thu`, `dong`) và **nhu cầu** (`needs[]`).
2. **Gợi ý trực tiếp khi gõ phím — Live Autocomplete (`index.php?page=tours&action=autocomplete`):**
   - Tìm kiếm không dấu chuẩn hóa tiếng Việt (`TourModel::normalizeSearch()`), chấm điểm khớp tên tour (`+100`/`+80`), điểm đến (`+50`/`+40`) kết hợp mức độ phổ biến (`booked_count`), trả về tối đa 4 tour phù hợp kèm ảnh thumbnail, thời lượng và giá khởi điểm.
3. **Cơ chế gợi ý nới lỏng thông minh — Fallback Recommendations (`TourController::index()`):**
   - Khi tổ hợp bộ lọc trả về 0 kết quả, hệ thống tự động chẩn đoán tiêu chí gây hẹp (`budget`, `date`, `days` hoặc `general`) và đề xuất **3 tour thay thế sát nhất** (giá thấp nhất gần ngân sách, lịch khởi hành gần nhất hoặc thời lượng gần nhất trong cùng điểm đến/khu vực).
4. **Gợi ý theo Mùa vụ & Ưu đãi nhóm tự động (`HomeController`, `DonDatModel`):**
   - Tự động xác định mùa hiện tại (`Xuân / Hạ / Thu / Đông`) để ưu tiên đề xuất tour theo mùa trên trang chủ; đồng thời tự động tính tạm tính tổng đoàn theo quy tắc ưu đãi nhóm (`5–9` khách `-5%`, `≥ 10` khách `-10%`) ngay từ bước tìm kiếm đến lúc thanh toán.
5. **Dự báo thời tiết lịch trình & Tư vấn chuẩn bị hành lý (`ThoiTietModel` — `app/models/thoi_tiet.php`):**
   - Kết nối **Open-Meteo Weather API** theo tọa độ kinh độ/vĩ độ của từng điểm đến và ngày khởi hành thực tế (có mô hình khí hậu theo tháng/vùng dự phòng khi ngày đi vượt ngoài tầm dự báo 16 ngày hoặc không có mạng).
   - Giải mã mã thời tiết WMO sang tiếng Việt và sinh khuyến nghị **tóm tắt thời tiết, trang phục và vật dụng cần mang** (`getGeneralPreparationAdvice()`) theo đặc trưng điểm đến (biển đảo, vùng núi lạnh, nắng nóng, mưa rào).

---

## 5. Công nghệ sử dụng

| Thành phần | Công nghệ / Phiên bản | Vai trò |
| --- | --- | --- |
| **Backend** | PHP `8.2+` (thuần, kiến trúc MVC) | Xử lý điều hướng, nghiệp vụ, xác thực, CSRF, upload ảnh |
| **Cơ sở dữ liệu** | MariaDB `10.4+` / MySQL (`InnoDB`, `utf8mb4_unicode_ci`) | Lưu trữ 16 bảng dữ liệu quan hệ, khóa ngoại & transaction |
| **Truy vấn CSDL** | PHP PDO (`ATTR_EMULATE_PREPARES => false`) | Prepared statements chống SQL Injection, khóa dòng `FOR UPDATE` |
| **Frontend** | HTML5, CSS3, Bootstrap `5.3.8` (CDN CSS), Vanilla JavaScript ES6+ | Giao diện responsive, Fetch API (autocomplete, chat polling, đánh giá) |
| **Kiểu chữ & Icon** | Google Fonts (`Be Vietnam Pro`), SVG Sprite nội bộ | Đồng bộ nhận diện thương hiệu, tải nhanh không cần npm/build |
| **Dịch vụ tích hợp** | Open-Meteo API, VietQR / VISA SVG nội bộ | Dự báo thời tiết theo chặng tour, mô phỏng mã QR thanh toán |
| **Môi trường chạy** | XAMPP (Apache + MariaDB/MySQL) | Không yêu cầu Composer hay Node.js để vận hành |

---

## 6. Cấu trúc thư mục dự án

```text
QLDAPM_Nhom03/
├── admin/
│   ├── .htaccess                              # Giới hạn upload PHP cho khu vực quản trị
│   └── index.php                              # Điểm vào cổng quản trị (session ONTRIP_ADMIN)
├── app/
│   ├── controllers/
│   │   ├── AdminController.php                # Đăng nhập admin, dashboard, tài khoản, đơn đặt, bình luận, hồ sơ
│   │   ├── AdminTourController.php            # Quản lý tour & upload ảnh tour (quản trị)
│   │   ├── DanhMucController.php              # Quản lý khu vực, điểm đến, nhu cầu (quản trị)
│   │   ├── DonDatController.php               # Đặt tour, danh sách & chi tiết đơn, thanh toán mô phỏng
│   │   ├── HomeController.php                 # Trang chủ: tour nổi bật, tour theo mùa, điểm đến
│   │   ├── LichKhoiHanhController.php         # Quản lý lịch khởi hành, số chỗ, danh sách khách
│   │   ├── LienHeController.php               # Trang liên hệ, đội ngũ HDV, tiếp nhận yêu cầu tư vấn
│   │   ├── TaiKhoanController.php             # Đăng ký, đăng nhập, đăng xuất, hồ sơ & đổi mật khẩu khách
│   │   ├── ThongBaoController.php             # Xem & đánh dấu đã đọc thông báo khách hàng
│   │   ├── ThongKeController.php              # Module Thống kê đặt tour & doanh thu (quản trị)
│   │   ├── TourController.php                 # Danh sách, autocomplete, fallback gợi ý, chi tiết & đánh giá
│   │   ├── TuVanController.php                # Hội thoại tư vấn hai chiều của khách hàng
│   │   └── YeuCauTuVanController.php          # Hộp thư & trả lời tư vấn khách hàng (quản trị)
│   ├── models/
│   │   ├── admin.php                          # Tổng quan dashboard quản trị
│   │   ├── danh_gia.php                       # Đánh giá tour & phản hồi từ OnTrip
│   │   ├── danh_muc.php                       # Khu vực, điểm đến, nhu cầu
│   │   ├── don_dat.php                        # Đặt tour, tính tiền, tồn chỗ, thanh toán & chuyển trạng thái
│   │   ├── lich_khoi_hanh.php                 # CRUD lịch khởi hành & danh sách khách theo chuyến
│   │   ├── lien_he.php                        # Danh sách 4 hướng dẫn viên từ bảng tai_khoan
│   │   ├── tai_khoan.php                      # Xác thực, phân quyền, hồ sơ & mật khẩu
│   │   ├── thoi_tiet.php                      # Open-Meteo API, khí hậu dự phòng & gợi ý chuẩn bị
│   │   ├── thong_bao.php                      # Thông báo đơn đặt & phản hồi tư vấn
│   │   ├── thong_ke.php                       # Truy vấn KPI, chuỗi thời gian, top tour & giao dịch
│   │   ├── tour.php                           # Truy vấn tour, chuẩn hóa tìm kiếm không dấu, CRUD tour
│   │   └── yeu_cau_tu_van.php                 # Yêu cầu tư vấn, chống spam & tin nhắn hội thoại
│   └── views/
│       ├── admin/                             # Giao diện 12 mục quản trị + partials (header, footer)
│       ├── don_dat/                           # dat_tour.php, danh_sach.php, chi_tiet.php
│       ├── errors/database.php                # Trang báo lỗi kết nối CSDL thân thiện (HTTP 503)
│       ├── home/index.php                     # Giao diện trang chủ
│       ├── partials/                          # header.php, footer.php, thong_bao.php, hoi_thoai_tu_van.php, vietqr_box.php
│       ├── tai_khoan/                         # layout.php, login.php, register.php, profile.php
│       ├── tour/                              # index.php, detail.php (và de_xuat_thong_minh.php bản cũ tham khảo)
│       ├── lien_he.php                        # Giao diện liên hệ & widget chat nổi
│       ├── thong_bao.php                      # Giao diện trang thông báo
│       └── tu_van.php                         # Giao diện hội thoại tư vấn của khách
├── config/
│   └── database.php                           # Khởi tạo & tái sử dụng kết nối PDO duy nhất
├── database/
│   ├── ontrip.sql                             # Toàn bộ schema 16 bảng, dữ liệu mẫu & các khối CAP_NHAT_*
│   └── database_changes.md                    # Nhật ký thay đổi schema CSDL qua từng giai đoạn
├── public/
│   ├── assets/
│   │   ├── css/style.css                      # Stylesheet tổng thể (khách hàng, đặt tour, hồ sơ, quản trị)
│   │   ├── images/                            # Banner, ảnh điểm đến, ảnh 48 tour, ảnh người dùng (.htaccess bảo vệ)
│   │   └── js/script.js                       # Logic client-side: tìm kiếm NLP, autocomplete, đặt tour, QR, chat
│   └── index.php                              # Front controller cổng khách hàng
├── .gitignore
├── AGENT.md                                   # Quy ước kỹ thuật & phối hợp nhóm
├── index.php                                  # Chuyển hướng HTTP 302 vào public/
└── README.md
```

---

## 7. Thiết kế Cơ sở dữ liệu (`ontrip`)

CSDL `ontrip` sử dụng bộ mã `utf8mb4_unicode_ci` với **16 bảng** quan hệ chặt chẽ qua khóa ngoại trong [database/ontrip.sql](database/ontrip.sql):

```mermaid
erDiagram
    khu_vuc_tour ||--o{ diem_den : "gom"
    diem_den ||--o{ tour : "la_diem_den_chinh"
    tour ||--o{ lich_trinh_ngay : "co_lich_trinh"
    tour ||--o{ tour_nhu_cau : "gan"
    nhu_cau ||--o{ tour_nhu_cau : "thuoc"
    tour ||--o{ lich_khoi_hanh : "mo_chuyen"
    tai_khoan ||--o{ don_dat_tour : "dat"
    lich_khoi_hanh ||--o{ don_dat_tour : "thuoc_chuyen"
    don_dat_tour ||--o{ chi_tiet_don_dat : "gom_hanh_khach"
    don_dat_tour ||--o| thanh_toan : "thanh_toan"
    don_dat_tour ||--o{ thong_bao : "phat_sinh"
    tai_khoan ||--o{ thong_bao : "nhan"
    tai_khoan ||--o{ danh_gia_tour : "viet"
    tour ||--o{ danh_gia_tour : "duoc_danh_gia"
    tai_khoan ||--o{ yeu_cau_tu_van : "gui"
    yeu_cau_tu_van ||--o{ tin_nhan_tu_van : "chua_tin_nhan"
```

| Nhóm bảng | Tên bảng | Vai trò chính |
| --- | --- | --- |
| **Danh mục & Tour** | `khu_vuc_tour`, `diem_den`, `nhu_cau` | Phân loại trong nước/quốc tế, 6 vùng miền, điểm đến kèm ảnh, danh mục nhu cầu |
| **Nội dung & Lịch** | `tour`, `lich_trinh_ngay`, `tour_nhu_cau`, `lich_khoi_hanh` | Thông tin tour (mùa vụ, giảm giá), lịch trình từng ngày và 144 lịch khởi hành mẫu (`3` lịch/tour) |
| **Tài khoản** | `tai_khoan` | Lưu `admin`, `nhan_vien`, `khach_hang`, ảnh đại diện `hinh_anh`, mật khẩu băm `password_hash()` |
| **Đặt tour & Thanh toán** | `don_dat_tour`, `chi_tiet_don_dat`, `thanh_toan` | Lưu đơn đặt (**chụp giá tại thời điểm đặt**), danh sách hành khách, giao dịch thanh toán mô phỏng |
| **Tương tác & Hậu mãi** | `thong_bao`, `danh_gia_tour`, `yeu_cau_tu_van`, `tin_nhan_tu_van`, `gioi_han_tu_van` | Thông báo sự kiện đơn/tư vấn, đánh giá & phản hồi admin, hội thoại tư vấn 2 chiều, giới hạn spam |

**Nguyên tắc nghiệp vụ dữ liệu quan trọng:**
- **Chỗ còn thực tế:** Không lưu cột đếm tĩnh dễ lệch; số chỗ trống của mỗi chuyến được tính trực tiếp trong SQL bằng `so_cho - SUM(so_nguoi_lon + so_tre_em)` của các đơn chưa hủy (`trang_thai <> 'da_huy'`) và khóa dòng `FOR UPDATE` khi tạo đơn.
- **Bảo toàn lịch sử đơn:** Khóa ngoại `don_dat_tour → lich_khoi_hanh` và `tai_khoan` dùng `RESTRICT` để không xóa mất dữ liệu đơn; giá người lớn/trẻ em, tên tour, ngày đi được chụp lại vào `don_dat_tour`.
- **Nâng cấp schema tập trung:** Toàn bộ thay đổi CSDL đều nằm trong [database/ontrip.sql](database/ontrip.sql) dưới dạng các khối `BEGIN CAP_NHAT_...` / `END CAP_NHAT_...` an toàn khi chạy lại và được ghi nhận đầy đủ tại [database/database_changes.md](database/database_changes.md).

---

## 8. Quy trình phát triển & Làm việc nhóm

Dự án tuân thủ bộ quy chuẩn trong [AGENT.md](AGENT.md):

1. **Phân nhánh Git theo thành viên:** Mỗi thành viên phát triển trên nhánh riêng (`<MSSV>_<HoTen>`), kiểm tra diff trước khi merge vào `main` và tuyệt đối không ghi đè CSS/JS dùng chung của module khác (`style.css`, `script.js`).
2. **Kiến trúc MVC tách lớp rõ ràng:** Front controller nhận request → Controller kiểm tra phiên, phân quyền, CSRF và đầu vào → Model xử lý PDO/transaction → View chỉ trình bày HTML đã escape bằng `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')`.
3. **Bảo mật cơ bản được áp dụng xuyên suốt:**
   - Toàn bộ form `POST` đều kiểm tra CSRF token (`hash_equals`).
   - Phiên quản trị tách cookie riêng (`ONTRIP_ADMIN`), kiểm tra `admin_credential_stamp` mỗi lần truy cập để tự đăng xuất khi tài khoản bị khóa hoặc đổi mật khẩu ở phiên khác.
   - Ảnh đại diện và ảnh tour tải lên đều kiểm tra MIME thực (`finfo` + `getimagesize`), giới hạn `5 MB` và mã hóa lại qua thư viện GD với tên file ngẫu nhiên.
4. **Kiểm thử trước khi bàn giao:** Kiểm tra cú pháp PHP (`php -l`), JavaScript (`node --check`), cấu trúc CSS và test render trực tiếp với CSDL MariaDB trên XAMPP.

---

## 9. Hướng dẫn cài đặt & Chạy thử

### Yêu cầu hệ thống
- **XAMPP** tích hợp **Apache**, **PHP 8.2 trở lên** (bật extension `pdo_mysql`, `mbstring`, `fileinfo`, khuyến nghị bật `gd`) và **MariaDB 10.4+ / MySQL 8.0+**.
- Không cần cài Composer hay Node.js để chạy website.

### Các bước cài đặt
1. **Clone hoặc sao chép mã nguồn** vào thư mục `htdocs` của XAMPP:
   ```bash
   git clone <repo-url> QLDAPM_Nhom03
   ```
   *(Đặt tại đường dẫn tương ứng như `xampp/htdocs/QLDAPM_Nhom03`).*
2. **Khởi động Apache và MySQL** trong bảng điều khiển **XAMPP Control Panel**.
3. **Import cơ sở dữ liệu:**
   - Mở `http://localhost/phpmyadmin`.
   - Tạo mới (hoặc chọn) database **`ontrip`** với collation `utf8mb4_unicode_ci`.
   - Chọn tab **Import** → chọn tệp [database/ontrip.sql](database/ontrip.sql) → nhấn **Import** để khởi tạo 16 bảng, 48 tour mẫu, 144 lịch khởi hành và các tài khoản mẫu.
   - *(Nếu máy đã cài bản cũ trước đây, chỉ cần đối chiếu [database/database_changes.md](database/database_changes.md) và chạy các khối `CAP_NHAT_...` mới nhất thay vì xóa dữ liệu cũ).*
4. **Kiểm tra cấu hình kết nối (nếu đổi cổng/mật khẩu MySQL):**
   - Xem tệp [config/database.php](config/database.php). Mặc định kết nối `127.0.0.1:3306`, DB `ontrip`, user `root`, mật khẩu rỗng; có thể cấu hình qua các biến môi trường `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`.
5. **Truy cập website qua Apache:**
   - Cổng khách hàng: <http://localhost/QLDAPM_Nhom03/> (tự chuyển hướng vào `public/`).
   - Cổng quản trị: <http://localhost/QLDAPM_Nhom03/admin/>.

### Tài khoản mẫu trong dữ liệu cài đặt (`ontrip.sql`)
- **Quản trị viên:** `admin@gmail.com` (`vai_tro = 'admin'`)
- **Nhân viên điều hành:** `nhanvien@gmail.com`, `nam@gmail.com`, `khoa@gmail.com`, `quan@gmail.com`, `khanh@gmail.com` (`vai_tro = 'nhan_vien'`)
- **Khách hàng mẫu:** `khachhang@gmail.com` (`vai_tro = 'khach_hang'`) — hoặc đăng ký trực tiếp tài khoản khách mới tại `/public/index.php?page=register`.

> Lưu ý: Mật khẩu trong `database/ontrip.sql` được lưu dưới dạng mã băm `password_hash()`. Không mở trực tiếp tệp `.php` từ ổ đĩa mà phải chạy qua URL `http://localhost/...` của Apache.

---

## 10. Bảng URL truy cập nhanh

| Khu vực | Chức năng | URL mẫu |
| --- | --- | --- |
| **Khách hàng** | Trang chủ | <http://localhost/QLDAPM_Nhom03/public/> |
| **Khách hàng** | Danh sách tour trong nước / quốc tế | <http://localhost/QLDAPM_Nhom03/public/index.php?page=tours&type=domestic> |
| **Khách hàng** | Chi tiết tour & thời tiết | <http://localhost/QLDAPM_Nhom03/public/index.php?page=tour-detail&type=domestic&id=mb01> |
| **Khách hàng** | Đặt tour | <http://localhost/QLDAPM_Nhom03/public/index.php?page=booking&type=domestic&id=mb01> |
| **Khách hàng** | Đơn đặt của tôi | <http://localhost/QLDAPM_Nhom03/public/index.php?page=orders> |
| **Khách hàng** | Hồ sơ cá nhân & Đổi mật khẩu | <http://localhost/QLDAPM_Nhom03/public/index.php?page=profile> |
| **Khách hàng** | Liên hệ & Tư vấn | <http://localhost/QLDAPM_Nhom03/public/index.php?page=lien_he> |
| **Quản trị** | Bảng điều khiển | <http://localhost/QLDAPM_Nhom03/admin/> |
| **Quản trị** | Quản lý đơn đặt | <http://localhost/QLDAPM_Nhom03/admin/index.php?action=orders> |
| **Quản trị** | Thống kê đặt tour & doanh thu | <http://localhost/QLDAPM_Nhom03/admin/index.php?action=thong_ke> |
| **Quản trị** | Hộp thư yêu cầu tư vấn | <http://localhost/QLDAPM_Nhom03/admin/index.php?action=yeu_cau_tu_van> |
| **Quản trị** | Quản lý tour / danh mục / lịch | <http://localhost/QLDAPM_Nhom03/admin/index.php?action=tours> |

---

## 11. Giới hạn hiện tại & Hướng phát triển

- **Thanh toán mô phỏng:** Giao dịch thanh toán và mã QR Vietcombank / Visa hiển thị phục vụ kiểm thử đồ án, chưa tích hợp webhook đối soát ngân hàng hoặc cổng thanh toán trực tuyến thực tế (VNPay, MoMo, Stripe).
- **Thông báo ngoài hệ thống:** Chưa gửi email xác nhận đơn hoặc thông báo qua WebSocket (chat tư vấn hiện dùng cơ chế polling mỗi 8 giây khi tab đang mở).
- **Hướng mở rộng:** Tích hợp cổng thanh toán thật & hoàn tiền tự động khi hủy đơn, xuất hóa đơn/vé điện tử PDF, gửi email xác nhận đặt tour và bổ sung giao diện biểu đồ nâng cao cho phân tích doanh thu theo quý/năm.

---

<p align="center">
  <strong>OnTrip</strong> · Đồ án Quản lý Dự án Phần mềm — Nhóm 03 (2026)
</p>
