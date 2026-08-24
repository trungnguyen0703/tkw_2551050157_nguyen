# tkw_2551050157_nguyen

## Giới thiệu

TeamFlow là website giới thiệu nền tảng quản lý công việc dành cho đội ngũ hiện đại.

Website được xây dựng trong môn Thực hành Thiết kế Web bằng HTML, Tailwind CSS, JavaScript và các utility responsive.

## Demo

Website được deploy công khai bằng GitHub Pages:

https://trungnguyen0703.github.io/tkw_2551050157_nguyen/

## Repository

https://github.com/trungnguyen0703/tkw_2551050157_nguyen

---

# Các trang

* `index.html` — Trang landing page
* `pricing.html` — Trang bảng giá và so sánh tính năng
* `contact.html` — Trang liên hệ
* `records.html` — Trang quản lý danh sách bản ghi

---

# Nội dung Buổi 3

## 1. Responsive Mobile-first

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

## 2. Dark mode

Dark mode được xây dựng bằng token màu thay vì rải các màu dark trực tiếp trong HTML.

Dark mode được điều khiển bằng JavaScript thông qua class `dark` trên thẻ `<html>`.

Trạng thái giao diện được lưu bằng `localStorage` để giữ lại lựa chọn của người dùng.

## 3. Components

Các component được khai báo trong `@layer components` và tái sử dụng trên nhiều trang.

Một số component chính:

* `.section`
* `.eyebrow`
* `.btn`
* `.btn-primary`
* `.btn-secondary`
* `.card`
* `.badge`
* `.field-label`
* `.field-input`

## 4. Pricing

Trang `pricing.html` gồm:

* Các gói dịch vụ.
* Bảng so sánh tính năng.
* Bảng so sánh có hỗ trợ cuộn ngang trên mobile.
* Phần câu hỏi thường gặp về thanh toán.

## 5. Contact

Trang `contact.html` gồm:

* Form liên hệ.
* Thông tin liên hệ.
* Phần "sau khi gửi thì sao".
* CTA dẫn tới trang bảng giá.

Form sử dụng các loại trường:

* `text`
* `email`
* `tel`
* `select`
* `textarea`
* `checkbox`

## 6. Accessibility

Website có:

* Skip link.
* Label liên kết đúng với input.
* Focus state rõ ràng.
* Thứ tự Tab hợp lý.
* `aria-label` cho các thành phần cần thiết.
* `aria-hidden="true"` cho SVG trang trí.
* `role="alert"` cho thông báo lỗi form.
* `aria-invalid` khi trường nhập liệu không hợp lệ.

---

# Responsive

Quy trình test:

`360px → 768px → 1024px → 1440px`

Mục tiêu:

* Không có scroll ngang ngoài ý muốn ở 360px.
* Nội dung vẫn đọc được trên màn hình nhỏ.
* Layout nhiều cột tự chuyển phù hợp.
* Bảng so sánh được cuộn ngang khi cần.
* Các nút và form có thể thao tác trên màn hình nhỏ.

---

# Nội dung Buổi 4

Buổi 4 tập trung hoàn thiện các chức năng JavaScript cho website.

## Các chức năng JavaScript

### 1. Menu điều hướng

* Mở/đóng menu trên màn hình mobile.
* Điều khiển trạng thái hiển thị bằng JavaScript.
* Có hỗ trợ nút đóng/mở menu.

### 2. Chế độ sáng/tối

* Chuyển đổi giữa giao diện sáng và tối.
* Sử dụng class `dark` trên phần tử `<html>`.
* Lưu trạng thái giao diện bằng `localStorage`.
* Trạng thái được giữ lại khi tải lại trang.

### 3. FAQ mở/đóng

* Cho phép người dùng mở và đóng từng câu hỏi.
* Nội dung FAQ được hiển thị/ẩn theo trạng thái.
* Có xử lý tương tác bằng JavaScript.

### 4. Chuyển đổi bảng giá tháng/năm

* Cho phép chuyển đổi giữa gói thanh toán theo tháng và theo năm.
* Giá hiển thị thay đổi theo lựa chọn của người dùng.
* Trạng thái nút được cập nhật khi chuyển đổi.

### 5. Slider cảm nhận

* Cho phép chuyển đổi giữa các nội dung cảm nhận.
* Có nút điều khiển slider.
* Nội dung được cập nhật bằng JavaScript.

### 6. Hiệu ứng reveal

* Các thành phần được hiển thị với hiệu ứng khi xuất hiện trong vùng nhìn thấy.
* Sử dụng thuộc tính `data-reveal`.
* Hỗ trợ `prefers-reduced-motion` để hạn chế chuyển động khi người dùng yêu cầu.

### 7. Nút lên đầu trang

* Nút được hiển thị khi người dùng cuộn xuống.
* Khi nhấn nút, trang được đưa về đầu.
* Nút được cố định ở góc màn hình.

---

# Nội dung Buổi 5

Buổi 5 tập trung vào việc xây dựng các chức năng JavaScript nâng cao, xử lý dữ liệu JSON và lưu trữ dữ liệu bằng LocalStorage.

## 1. Form Contact Validation

Trang `contact.html` sử dụng file:

`js/contact.js`

Các chức năng:

* Kiểm tra họ và tên.
* Kiểm tra email.
* Kiểm tra số điện thoại.
* Kiểm tra chủ đề.
* Kiểm tra nội dung liên hệ.
* Kiểm tra checkbox đồng ý điều khoản.
* Hiển thị thông báo lỗi tương ứng.
* Focus vào trường lỗi đầu tiên.
* Sử dụng `aria-invalid`.
* Sử dụng `role="alert"` cho thông báo lỗi.
* Hiển thị thông báo khi gửi form thành công.
* Reset form sau khi gửi thành công.

## 2. Dữ liệu JSON

Dữ liệu được lưu tại:

`data/records.json`

File chứa danh sách các bản ghi với các thông tin:

* `id`
* `trader`
* `category`
* `status`
* `weight`
* `amount`
* `date`

Dữ liệu được tải bằng Fetch API.

## 3. Trang Records

Trang quản lý dữ liệu:

`records.html`

JavaScript xử lý dữ liệu:

`js/records.js`

Trang records hỗ trợ:

* Hiển thị danh sách bản ghi.
* Tìm kiếm.
* Lọc theo danh mục.
* Lọc theo trạng thái.
* Sắp xếp dữ liệu.
* Thêm bản ghi.
* Xóa bản ghi.
* Hiển thị số lượng bản ghi.
* Trạng thái Loading.
* Trạng thái Error.
* Trạng thái Empty.

## 4. Fetch API

Dữ liệu ban đầu được tải từ:

`data/records.json`

Sử dụng Fetch API để đọc dữ liệu JSON.

Nếu dữ liệu không tải được, hệ thống hiển thị trạng thái lỗi tương ứng.

## 5. LocalStorage

Dữ liệu records được lưu vào LocalStorage với key:

`teamflow_records`

LocalStorage được sử dụng để:

* Lưu danh sách bản ghi.
* Giữ lại dữ liệu sau khi tải lại trang.
* Lưu dữ liệu sau khi thêm bản ghi.
* Lưu dữ liệu sau khi xóa bản ghi.

## 6. Tìm kiếm

Trang records có chức năng tìm kiếm theo tên người thực hiện.

Tìm kiếm sử dụng:

* `input event`
* `debounce`

Debounce giúp hạn chế việc render lại dữ liệu liên tục khi người dùng đang nhập.

## 7. Filter

Có thể lọc dữ liệu theo:

* Category.
* Status.

Các option filter được tạo tự động dựa trên dữ liệu JSON.

## 8. Sort

Có thể sắp xếp theo:

* Ngày mới nhất.
* Ngày cũ nhất.
* Số tiền cao đến thấp.
* Số tiền thấp đến cao.
* Weight cao đến thấp.
* Weight thấp đến cao.

## 9. Thêm bản ghi

Người dùng có thể thêm bản ghi mới thông qua form.

ID mới được tự động tạo dựa trên ID lớn nhất hiện tại.

Sau khi thêm:

* Dữ liệu được cập nhật.
* LocalStorage được cập nhật.
* Danh sách được render lại.
* Nội dung tìm kiếm được reset.

## 10. Xóa bản ghi

Mỗi dòng dữ liệu có nút xóa.

Khi xóa:

* Bản ghi được loại khỏi state.
* LocalStorage được cập nhật.
* Bảng dữ liệu được render lại.

## 11. Trạng thái giao diện

Trang records có các trạng thái:

* Loading.
* Error.
* Empty.
* Data.

Điều này giúp giao diện phản hồi rõ ràng trong quá trình tải và xử lý dữ liệu.

---
Deploy

Website được deploy bằng GitHub Pages.

URL website

https://trungnguyen0703.github.io/tkw_2551050157_nguyen/

Repository

https://github.com/trungnguyen0703/tkw_2551050157_nguyen

# Cấu trúc chính

```text
tkw_2551050157_nguyen/
│
├── index.html
├── pricing.html
├── contact.html
├── records.html
│
├── data/
│   └── records.json
│
├── js/
│   ├── contact.js
│   └── records.js
│
├── src/
│   └── input.css
│
├── dist/
│   └── output.css
│
└── README.md