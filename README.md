# tkw_2551050157_nguyen

## Giới thiệu

TeamFlow là website giới thiệu nền tảng quản lý công việc dành cho đội ngũ hiện đại.

Website được xây dựng trong môn Thực hành Thiết kế Web bằng HTML, Tailwind CSS và các utility responsive.

## Các trang

- `index.html` — Trang landing page
- `pricing.html` — Trang bảng giá và so sánh tính năng
- `contact.html` — Trang liên hệ

## Nội dung Buổi 3

### 1. Responsive Mobile-first

Website được kiểm tra tại các kích thước:

- 360px
- 768px
- 1024px
- 1440px

Các class responsive được viết theo hướng mobile-first.

Một số xử lý responsive chính:

- Hero chuyển từ hai cột sang một cột trên màn hình nhỏ.
- Lưới tính năng sử dụng `sm:grid-cols-2` và `lg:grid-cols-3`.
- Bảng so sánh có thể cuộn ngang trên màn hình nhỏ.
- Footer sử dụng `sm:grid-cols-2` và `lg:grid-cols-4`.
- Menu desktop được ẩn dưới breakpoint `lg`, đồng thời hiển thị nút hamburger.

### 2. Dark mode

Dark mode được xây dựng bằng token màu thay vì rải các màu dark trực tiếp trong HTML.

Dark mode được kiểm tra bằng cách thêm:

```html
class="dark"