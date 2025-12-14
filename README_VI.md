# 🗺️ Ứng Dụng Bản Đồ Du Lịch Hà Nội

Ứng dụng web bản đồ hiện đại để khám phá và tìm kiếm các địa điểm du lịch gần nhất ở Hà Nội. Được xây dựng bằng Vite, React, TypeScript, và Leaflet.

## ✨ Tính Năng

### 🎯 Tính Năng Chính
- **Bản Đồ Tương Tác**: Hiển thị bản đồ thời gian thực sử dụng Leaflet và OpenStreetMap
- **Định Vị Vị Trí**: Lấy vị trí hiện tại và tìm các địa điểm gần bạn
- **Tính Toán Khoảng Cách**: Tính khoảng cách từ vị trí của bạn đến tất cả các địa điểm sử dụng công thức Haversine
- **Tìm Kiếm Địa Điểm**: Tìm kiếm theo tên, mô tả hoặc địa chỉ
- **Lọc Theo Danh Mục**: Lọc địa điểm theo danh mục (Đền, Hồ, Bảo tàng, v.v.)
- **Tùy Chọn Sắp Xếp**: Sắp xếp theo tên, khoảng cách hoặc đánh giá

### 🗺️ Tính Năng Bản Đồ
- **Marker Vị Trí Hiện Tại**: Marker xanh dương hiển thị vị trí hiện tại của bạn
- **Marker Địa Điểm**: Marker đỏ cho mỗi địa điểm du lịch
- **Popup Thông Tin**: Thông tin chi tiết về mỗi địa điểm với đánh giá và địa chỉ
- **Bản Đồ Responsive**: Bản đồ tương tác toàn màn hình với điều khiển zoom và pan

### 📱 Giao Diện Người Dùng
- **Panel Bên Trái**: Thanh bên trái được tổ chức với tất cả các điều khiển tìm kiếm và danh sách
- **Thiết Kế Responsive**: Tối ưu hóa cho thiết bị để bàn và di động
- **Hoạt Hình Mượt Mà**: Chuyển tiếp và phản hồi trực quan để cải thiện trải nghiệm người dùng
- **Cập Nhật Theo Thời Gian Thực**: Cập nhật bản đồ và danh sách ngay khi lọc

### 📸 Tính Năng Bổ Sung
- **Ảnh Địa Điểm**: Xem hình ảnh thumbnail của mỗi địa điểm
- **Giờ Hoạt Động**: Hiển thị thông tin giờ mở/đóng cửa
- **Hệ Thống Bình Luận**: Đọc và viết bình luận, đánh giá từ du khách
- **Định Tuyến**: Tính toán tuyến đường tối ưu (xe, bộ, xe đạp)
- **Gom Cụm Marker**: Gom nhóm marker khi zoom ra

## 🚀 Bắt Đầu

### Yêu Cầu Tiên Quyết
- Node.js 18+ và npm/yarn đã cài đặt
- Trình duyệt web hiện đại (Chrome, Firefox, Safari, Edge)

### Cài Đặt

1. **Clone hoặc điều hướng đến thư mục dự án**
```bash
cd map
```

2. **Cài đặt các dependency**
```bash
npm install
```

3. **Khởi động máy chủ phát triển**
```bash
npm run dev
```

Ứng dụng sẽ khả dụng tại `http://localhost:5173/`

4. **Build production**
```bash
npm run build
```

## 📂 Cấu Trúc Thư Mục

```
map/
├── src/
│   ├── components/
│   │   ├── Map.tsx                 # Thành phần bản đồ chính
│   │   ├── ClusteredMarkers.tsx    # Gom cụm marker
│   │   ├── MapLayerControl.tsx     # Chọn lớp bản đồ
│   │   ├── RouteControl.tsx        # Tính toán tuyến đường
│   │   ├── AttractionDetail.tsx    # Chi tiết địa điểm
│   │   ├── SearchPanel.tsx         # Tìm kiếm
│   │   ├── AttractionList.tsx      # Danh sách địa điểm
│   │   ├── LocationButton.tsx      # Nút định vị
│   │   ├── RouteInfo.tsx           # Thông tin tuyến đường
│   │   ├── Modal.tsx               # Cửa sổ modal
│   │   └── ErrorBoundary.tsx       # Xử lý lỗi
│   ├── data/
│   │   └── attractions.ts          # Dữ liệu 15 địa điểm
│   ├── utils/
│   │   └── locationUtils.ts        # Hàm tính toán không gian
│   ├── App.tsx                     # Thành phần chính
│   ├── App.css
│   └── index.css
├── dist/                           # Build output
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🛠️ Công Nghệ Sử Dụng

| Công Nghệ | Mục Đích |
|---|---|
| **Vite 7.2.7** | Build tool nhanh |
| **React 18** | Framework UI |
| **TypeScript** | Kiểu dữ liệu tĩnh |
| **Leaflet 1.9.4** | Thư viện bản đồ |
| **react-leaflet** | Binding React cho Leaflet |
| **leaflet.markercluster** | Gom cụm marker |
| **leaflet-routing-machine** | Định tuyến |
| **OpenStreetMap** | Dữ liệu bản đồ |
| **OSRM** | Engine tính toán tuyến đường |

## 🎮 Cách Sử Dụng

### 1. Lấy Vị Trí Hiện Tại
- Nhấn nút "Get My Location" 🎯
- Cho phép quyền truy cập vị trí trình duyệt
- Marker xanh dương sẽ hiển thị vị trí của bạn

### 2. Tìm Kiếm Địa Điểm
- Nhập tên địa điểm trong thanh tìm kiếm
- Kết quả được cập nhật ngay lập tức
- Click để xem chi tiết

### 3. Lọc Theo Danh Mục
- Chọn danh mục từ dropdown
- Danh sách sẽ được lọc theo loại

### 4. Xem Danh Sách Gần Nhất
- Nhấn "Show Nearest (Top 10)" 
- Hiển thị 10 địa điểm gần nhất
- Sắp xếp theo khoảng cách

### 5. Xem Chi Tiết Địa Điểm
- Click vào marker hoặc item trong danh sách
- Modal hiển thị:
  - Ảnh địa điểm
  - Mô tả chi tiết
  - Giờ hoạt động
  - Bình luận từ du khách
  - Form thêm bình luận

### 6. Tính Toán Tuyến Đường
- Sau khi chọn địa điểm (cần có vị trí hiện tại)
- Chọn chế độ: 🚗 Xe | 🚶 Bộ | 🚴 Xe đạp
- Hiển thị:
  - Đường tuyến trên bản đồ
  - Khoảng cách (km)
  - Thời gian dự kiến (phút)

### 7. Thêm Bình Luận
- Trong modal chi tiết, cuộn xuống
- Nhập tên của bạn
- Chọn số sao (1-5)
- Viết bình luận
- Nhấn "Gửi bình luận"

## 📊 Dữ Liệu

Ứng dụng bao gồm **15 địa điểm du lịch Hà Nội**:

| STT | Địa Điểm | Danh Mục | Đánh Giá |
|---|---|---|---|
| 1 | Hoàn Kiếm Lake | Hồ nước | 4.8 ⭐ |
| 2 | Hoan Kiem Temple | Đền |4.6 ⭐ |
| 3 | St. Joseph Cathedral | Nhà thờ | 4.7 ⭐ |
| 4 | Hoan Kiem Tower | Tượng đài | 4.3 ⭐ |
| 5 | Old Quarter (36 Streets) | Khu lịch sử | 4.7 ⭐ |
| 6 | Temple of Literature | Đền/Đại học | 4.6 ⭐ |
| 7 | Military History Museum | Bảo tàng | 4.5 ⭐ |
| 8 | Bat Trang Pottery Village | Làng | 4.4 ⭐ |
| 9 | Water Puppet Theatre | Nhà hát | 4.7 ⭐ |
| 10 | Mausoleum of Ho Chi Minh | Tượng đài | 4.8 ⭐ |
| 11 | Long Bien Bridge | Cầu | 4.6 ⭐ |
| 12 | Hanoi Opera House | Kiến trúc | 4.7 ⭐ |
| 13 | Tran Quoc Pagoda | Tháp | 4.5 ⭐ |
| 14 | Turtle Tower | Tượng đài | 4.4 ⭐ |
| 15 | Botanical Garden | Vườn | 4.3 ⭐ |

## 🗺️ Các Lớp Bản Đồ Có Sẵn

- 🌐 **OpenStreetMap (OSM)** - Bản đồ cơ bản
- 🛰️ **Esri Satellite** - Hình ảnh vệ tinh
- ⛰️ **OpenTopoMap** - Bản đồ địa hình
- 🌙 **CARTO Dark** - Chế độ tối
- ☀️ **CARTO Light** - Chế độ sáng
- 🎨 **Stamen Toner** - Bản đồ đơn sắc

## 🔌 API và Dịch Vụ Sử Dụng

- **OpenStreetMap**: Dữ liệu bản đồ miễn phí
- **Leaflet**: Thư viện bản đồ mã mở
- **OSRM (Open Source Routing Machine)**: Tính toán tuyến đường
- **Geolocation API**: Định vị vị trí người dùng (trình duyệt)

## 📱 Tương Thích

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Tablet (iPad, Android tablet)
- ✅ Mobile (iPhone, Android phone)
- ✅ Responsive design
- ✅ Touch-friendly controls

## 🐛 Khắc Phục Sự Cố

### Vị trí không hiển thị
- Kiểm tra quyền định vị trong trình duyệt
- Chỉ hoạt động trên HTTPS hoặc localhost
- Thử F12 → Settings → Permissions → Location

### Tuyến đường không tính toán
- Kiểm tra kết nối Internet
- OSRM cần online để hoạt động
- Thử tuyến đường khác

### Ứng dụng chạy chậm
- Xóa cache: Ctrl+Shift+Delete
- Tắt các extension
- Reload trang: Ctrl+R

## 🚀 Cải Tiến Trong Tương Lai

- [ ] Mở rộng dữ liệu lên 100+ địa điểm
- [ ] Lưu bình luận vĩnh viễn (database)
- [ ] Chế độ offline (PWA)
- [ ] Thông tin giao thông thực tế
- [ ] Tích hợp thanh toán vé vào
- [ ] Chia sẻ tuyến đường
- [ ] Tính năng AR (Augmented Reality)
- [ ] Đa ngôn ngữ

## 📄 Giấy Phép

MIT License - Tự do sử dụng, sửa đổi và phân phối

## 👨‍💻 Tác Giả

Phát triển cho học phần GIS (Hệ Thống Thông Tin Địa Lý)

## 📞 Hỗ Trợ

Nếu gặp vấn đề:
1. Kiểm tra console (F12) xem lỗi gì
2. Xem phần "Khắc Phục Sự Cố" ở trên
3. Liên hệ giáo viên hướng dẫn

---

**Chúc bạn khám phá Hà Nội thành công! 🎉🗺️**
