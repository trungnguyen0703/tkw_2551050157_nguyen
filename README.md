# tkw_2551050157_nguyen

## Giới thiệu

TeamFlow là website giới thiệu nền tảng quản lý công việc dành cho đội ngũ hiện đại.

Website được xây dựng trong môn Thực hành Thiết kế Web bằng HTML, Tailwind CSS và các utility responsive.

## Các trang

* `index.html` — Trang landing page
* `pricing.html` — Trang bảng giá và so sánh tính năng
* `contact.html` — Trang liên hệ

## Nội dung Buổi 3

### 1. Responsive Mobile-first

Website được kiểm tra tại các kích thước:

* 360px
* 768px
* 1024px
* 1440px

Các class responsive được viết theo hướng mobile-first.

Một số xử lý responsive chính:

* Hero chuyển từ hai cột sang một cột trên màn hình nhỏ.
* Lưới tính năng sử dụng `sm:grid-cols-2` và `lg:grid-cols-3`.
* Bảng so sánh có thể cuộn ngang trên màn hình nhỏ.
* Footer sử dụng `sm:grid-cols-2` và `lg:grid-cols-4`.
* Menu desktop được ẩn dưới breakpoint `lg`, đồng thời hiển thị nút hamburger.

### 2. Dark mode

Dark mode được xây dựng bằng token màu thay vì rải các màu dark trực tiếp trong HTML.

Dark mode được kiểm tra bằng cách thêm:

```html
class="dark"
```

vào thẻ `<html>` trong DevTools.

### 3. Components

Các component được khai báo trong `@layer components` và tái sử dụng trên nhiều trang.

Một số component chính:

* `.section`
* `.eyebrow`
* `.btn`
* `.btn-primary`
* `.btn-ghost`
* `.card`
* `.badge`
* `.field-label`
* `.field-input`

### 4. Pricing

Trang `pricing.html` gồm:

* Các gói dịch vụ
* Bảng so sánh tính năng
* Bảng so sánh có hỗ trợ cuộn ngang trên mobile
* Phần câu hỏi thường gặp về thanh toán

### 5. Contact

Trang `contact.html` gồm:

* Form liên hệ
* Thông tin liên hệ
* Phần "sau khi gửi thì sao"
* CTA dẫn tới trang bảng giá

Form sử dụng các loại trường:

* `text`
* `email`
* `tel`
* `select`
* `textarea`
* `checkbox`

### 6. Accessibility

Website có:

* Skip link.
* Label liên kết đúng với input.
* Focus state rõ ràng.
* Thứ tự Tab hợp lý.
* `aria-label` cho các thành phần cần thiết.
* `aria-hidden="true"` cho SVG trang trí.
* `role="alert"` cho thông báo lỗi form.

## Responsive

Quy trình test:

`360px → 768px → 1024px → 1440px`

Mục tiêu:

* Không có scroll ngang ngoài ý muốn ở 360px.
* Nội dung vẫn đọc được trên màn hình nhỏ.
* Layout nhiều cột tự chuyển phù hợp.
* Bảng so sánh được cuộn ngang khi cần.

## Sẽ làm lại nếu có thêm thời gian

Header và footer hiện đang được viết lại ở nhiều trang do giới hạn của HTML tĩnh.

Nếu có thêm thời gian, phần header và footer nên được tách thành component dùng chung thay vì chép tay ở từng trang.

Đây là bước chuyển tiếp phù hợp sang việc sử dụng component và framework trong các môn học sau.

## Công nghệ

* HTML5
* Tailwind CSS
* Responsive Design
* Accessibility
* Git
* GitHub

## Figma và website

Sau khi hoàn thành phần rebrand, file Figma được cập nhật để phù hợp với phiên bản website:

* Cập nhật màu sắc
* Cập nhật font chữ
* Cập nhật nội dung

> TODO: Thêm ảnh so sánh Figma và website.

## Deploy

URL website:

> https://trungnguyen0703.github.io/tkw_2551050157_nguyen/

Repository:

> https://github.com/trungnguyen0703/tkw_2551050157_nguyen
## Buổi 4

Hoàn thiện các chức năng JavaScript gồm:
- Menu điều hướng
- Chế độ sáng/tối
- FAQ mở/đóng
- Chuyển đổi bảng giá tháng/năm
- Slider cảm nhận
- Hiệu ứng reveal
- Nút lên đầu trang