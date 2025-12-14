# 🗺️ Bản Đồ Du Lịch Hà Nội - Hướng Dẫn Chi Tiết

Tài liệu hướng dẫn đầy đủ cho Ứng Dụng Bản Đồ Du Lịch Hà Nội được phát triển bằng React, TypeScript, Leaflet và Vite.

---

## 📋 Mục Lục

1. [Giới Thiệu](#giới-thiệu)
2. [Yêu Cầu Hệ Thống](#yêu-cầu-hệ-thống)
3. [Cài Đặt](#cài-đặt)
4. [Hướng Dẫn Sử Dụng](#hướng-dẫn-sử-dụng)
5. [Cấu Trúc Dự Án](#cấu-trúc-dự-án)
6. [Công Nghệ Sử Dụng](#công-nghệ-sử-dụng)
7. [Tính Năng Chi Tiết](#tính-năng-chi-tiết)
8. [Xử Lý Lỗi](#xử-lý-lỗi)
9. [Phát Triển Thêm](#phát-triển-thêm)

---

## 🎯 Giới Thiệu

Ứng dụng Bản Đồ Du Lịch Hà Nội là một công cụ hiện đại giúp du khách:

- **Khám phá** 15 địa điểm du lịch nổi tiếng
- **Tìm kiếm** các điểm đến gần nhất từ vị trí hiện tại
- **Lập kế hoạch** hành trình với tuyến đường tối ưu
- **Chia sẻ** trải nghiệm qua hệ thống bình luận
- **Xem thông tin** chi tiết như giờ hoạt động, hình ảnh, đánh giá

Ứng dụng sử dụng **Hệ Thống Thông Tin Địa Lý (GIS)** để phân tích không gian và cung cấp trải nghiệm tương tác tốt nhất.

---

## 💻 Yêu Cầu Hệ Thống

### Phần Cứng
- Máy tính hoặc laptop với RAM tối thiểu 2GB
- Kết nối Internet
- Trình duyệt web hỗ trợ JavaScript ES6+

### Phần Mềm
- **Node.js**: v18.0.0 trở lên ([Download](https://nodejs.org/))
- **npm**: v9.0.0 trở lên (đi kèm Node.js)
- **Git** (tùy chọn, để clone dự án)

### Trình Duyệt Hỗ Trợ
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 🚀 Cài Đặt

### Bước 1: Clone/Download Dự Án

**Cách 1: Dùng Git**
```bash
git clone <repository-url>
cd map
```

**Cách 2: Download ZIP**
1. Tải file ZIP từ GitHub
2. Giải nén vào thư mục
3. Mở Terminal/PowerShell tại thư mục

### Bước 2: Cài Đặt Dependencies

```bash
npm install
```

Lệnh này sẽ:
- Đọc file `package.json`
- Tải về tất cả các thư viện cần thiết
- Lưu vào thư mục `node_modules/`
- Tạo file `package-lock.json`

### Bước 3: Khởi Động Server Phát Triển

```bash
npm run dev
```

Output:
```
VITE v7.2.7 ready in 845 ms

➜  Local:   http://localhost:5173/
```

**Mở trình duyệt và truy cập**: `http://localhost:5173/`

### Bước 4: Build Production

Khi muốn deploy:
```bash
npm run build
```

Output: Thư mục `dist/` chứa file production sẵn deploy.

---

## 📖 Hướng Dẫn Sử Dụng

### 1️⃣ Khởi Động Ứng Dụng

Ứng dụng chia làm 2 phần chính:
- **Bên Trái**: Panel điều khiển (tìm kiếm, lọc, danh sách)
- **Bên Phải**: Bản đồ tương tác

### 2️⃣ Lấy Vị Trí Hiện Tại

```
Step 1: Nhấn nút "🎯 Get My Location"
Step 2: Trình duyệt hỏi quyền định vị
Step 3: Cho phép quyền truy cập
Step 4: Marker xanh dương xuất hiện trên bản đồ
```

**Lưu ý:**
- Chỉ hoạt động trên HTTPS hoặc localhost
- Cần bật GPS/định vị thiết bị
- Có thể mất 3-5 giây để lấy vị trí

### 3️⃣ Tìm Kiếm Địa Điểm

```
Step 1: Nhập tên hoặc từ khóa vào "🔍 Search"
Step 2: Kết quả được lọc ngay lập tức
Step 3: Click item để xem chi tiết
```

**Ví dụ tìm kiếm:**
- "Hồ" → tìm các hồ nước
- "đền" → tìm các đền thờ
- "bảo tàng" → tìm bảo tàng
- "hanoi opera" → tìm nhà hát lớn

### 4️⃣ Lọc Theo Danh Mục

```
Step 1: Nhấn vào dropdown "📂 Category"
Step 2: Chọn danh mục mong muốn
Step 3: Danh sách được lọc theo loại
```

**Danh Mục Có Sẵn:**
- Temple (Đền, chùa)
- Lake (Hồ nước)
- Monument (Tượng đài)
- Museum (Bảo tàng)
- Theater (Nhà hát, sân khấu)
- Bridge (Cầu)
- Architecture (Kiến trúc)
- Historic Area (Khu lịch sử)
- Village (Làng)
- Pagoda (Tháp)
- Church (Nhà thờ)
- Garden (Vườn)

### 5️⃣ Xem 10 Địa Điểm Gần Nhất

```
Yêu cầu: Phải lấy vị trí hiện tại trước

Step 1: Nhấn "⭐ Show Nearest (Top 10)"
Step 2: Danh sách sẽ chỉ hiển thị 10 gần nhất
Step 3: Sắp xếp theo khoảng cách
```

### 6️⃣ Sắp Xếp Danh Sách

```
Dropdown "Sort By":
- By Name: Sắp xếp A-Z
- By Distance: Sắp xếp theo khoảng cách (gần → xa)
- By Rating: Sắp xếp theo đánh giá (cao → thấp)
```

### 7️⃣ Xem Chi Tiết Địa Điểm

**Cách 1: Click Marker trên Bản Đồ**
```
Step 1: Di chuột tới marker (pin đỏ)
Step 2: Click vào marker
Step 3: Modal chi tiết hiện lên
```

**Cách 2: Click Item trong Danh Sách**
```
Step 1: Tìm địa điểm trong danh sách bên trái
Step 2: Click vào item
Step 3: Modal chi tiết hiện lên
Step 4: Marker được highlight trên bản đồ
```

**Thông tin trong Modal:**
- 📸 Ảnh địa điểm
- 📝 Tên và mô tả chi tiết
- 📍 Địa chỉ chính xác
- ⏰ Giờ mở/đóng cửa
- ⭐ Đánh giá trung bình
- 💬 Danh sách bình luận
- ✍️ Form thêm bình luận

### 8️⃣ Thêm Bình Luận

```
Step 1: Xem chi tiết địa điểm (mở modal)
Step 2: Cuộn xuống phần "💬 Bình luận"
Step 3: Nhập "Tên của bạn" (bắt buộc)
Step 4: Chọn số sao (1-5 ⭐)
Step 5: Viết nội dung bình luận (bắt buộc)
Step 6: Nhấn "Gửi bình luận"
Step 7: Bình luận xuất hiện trong danh sách
```

**Lưu ý:**
- Bình luận lưu cục bộ (không đồng bộ server)
- Reload trang sẽ reset bình luận
- Tên + Nội dung bắt buộc phải có

### 9️⃣ Tính Toán Tuyến Đường

**Yêu Cầu:** Phải có vị trí hiện tại + chọn 1 địa điểm

```
Step 1: Lấy vị trí hiện tại (Get My Location)
Step 2: Click 1 địa điểm để chọn
Step 3: Chọn chế độ đi lại:
        🚗 Car (Xe ô tô)
        🚶 Foot (Đi bộ)
        🚴 Bike (Xe đạp)
Step 4: Đường tuyến hiển thị trên bản đồ
Step 5: Xem khoảng cách và thời gian dự kiến
```

**Ví dụ:**
- 🚗 Car: 5.2 km - 12 phút
- 🚶 Foot: 5.2 km - 65 phút
- 🚴 Bike: 5.2 km - 20 phút

### 🔟 Chuyển Lớp Bản Đồ

```
Step 1: Nhấn nút "📚 Layers" góc trên phải bản đồ
Step 2: Chọn lớp bản đồ muốn xem:
        - OpenStreetMap (mặc định)
        - Esri Satellite (hình ảnh vệ tinh)
        - OpenTopoMap (địa hình)
        - CARTO Dark (chế độ tối)
        - CARTO Light (chế độ sáng)
        - Stamen Toner (đơn sắc)
Step 3: Bản đồ sẽ thay đổi ngay
```

---

## 📁 Cấu Trúc Dự Án

```
map/
├── src/
│   ├── components/
│   │   ├── App.tsx                    # Thành phần chính
│   │   ├── Map.tsx                    # Container bản đồ
│   │   ├── ClusteredMarkers.tsx       # Hiển thị và gom cụm marker
│   │   ├── MapLayerControl.tsx        # Chọn lớp bản đồ
│   │   ├── RouteControl.tsx           # Tính toán tuyến đường (OSRM)
│   │   ├── RouteInfo.tsx              # Hiển thị khoảng cách & thời gian
│   │   ├── AttractionDetail.tsx       # Modal chi tiết địa điểm
│   │   ├── AttractionList.tsx         # Danh sách địa điểm
│   │   ├── SearchPanel.tsx            # Tìm kiếm và lọc
│   │   ├── LocationButton.tsx         # Nút lấy vị trí
│   │   ├── Modal.tsx                  # Component modal chung
│   │   ├── ErrorBoundary.tsx          # Xử lý lỗi React
│   │   ├── CategoryLegend.tsx         # Huyền thoại danh mục
│   │   ├── App.css                    # Style chính
│   │   ├── Map.css
│   │   ├── AttractionDetail.css
│   │   ├── Modal.css
│   │   ├── LocationButton.css
│   │   ├── RouteInfo.css
│   │   ├── SearchPanel.css
│   │   └── AttractionList.css
│   ├── data/
│   │   └── attractions.ts             # 15 địa điểm + interface
│   ├── utils/
│   │   └── locationUtils.ts           # Hàm toán học không gian
│   ├── index.css                      # CSS toàn cục
│   └── main.tsx                       # Entry point
├── public/                            # Assets tĩnh
├── dist/                              # Build output (production)
├── node_modules/                      # Dependencies
├── package.json                       # Project metadata
├── package-lock.json                  # Lock version
├── tsconfig.json                      # TypeScript config
├── tsconfig.app.json                  # TS for app
├── tsconfig.node.json                 # TS for build
├── vite.config.ts                     # Vite config
├── eslint.config.js                   # ESLint rules
├── .gitignore                         # Git ignore
├── README.md                          # English docs
├── README_VI.md                       # Vietnamese docs
├── HANOI_MAP_README.md                # English detailed guide
├── HANOI_MAP_README_VI.md             # Vietnamese detailed guide
└── report.md                          # GIS assignment report template
```

---

## 🛠️ Công Nghệ Sử Dụng

### Frontend Framework
| Công Nghệ | Phiên Bản | Mục Đích |
|---|---|---|
| **React** | 18.3.1 | Framework UI |
| **TypeScript** | 5.7.3 | Ngôn ngữ lập trình |
| **Vite** | 7.2.7 | Build tool |
| **ESLint** | 8.57.0 | Linting code |

### Bản Đồ & GIS
| Công Nghệ | Phiên Bản | Mục Đích |
|---|---|---|
| **Leaflet** | 1.9.4 | Thư viện bản đồ |
| **react-leaflet** | 4.2.6 | Binding React |
| **leaflet.markercluster** | 1.6.0 | Gom cụm marker |
| **leaflet-routing-machine** | 3.2.12 | Routing |

### Dữ Liệu & API
| Dịch Vụ | Miễn Phí? | Mục Đích |
|---|---|---|
| **OpenStreetMap** | ✅ Có | Dữ liệu bản đồ |
| **OSRM** | ✅ Có | Tính toán tuyến đường |
| **Geolocation API** | ✅ Có (trình duyệt) | Lấy vị trí người dùng |

---

## ⚡ Tính Năng Chi Tiết

### Geolocation (Định Vị)
```javascript
// Sử dụng Geolocation API của trình duyệt
navigator.geolocation.getCurrentPosition(
  (position) => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;
    const accuracy = position.coords.accuracy;  // m
  },
  (error) => { /* xử lý lỗi */ }
);
```

**Lưu ý:**
- Cần HTTPS hoặc localhost
- Cần quyền từ người dùng
- Độ chính xác 5-30m

### Distance Calculation (Tính Khoảng Cách)
```javascript
// Công thức Haversine
const haversine = (lat1, lng1, lat2, lng2) => {
  const R = 6371; // Bán kính Trái Đất (km)
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;  // distance in km
};
```

**Độ Chính Xác:** ±50m (tùy GPS)

### Routing (Định Tuyến)
```javascript
// OSRM - Open Source Routing Machine
// URL: https://router.project-osrm.org/route/v1/{profile}
// Profiles: car, foot, bike

// Ví dụ:
const url = `https://router.project-osrm.org/route/v1/car/\
  ${lng1},${lat1};${lng2},${lat2}?overview=full`;

fetch(url).then(res => res.json()).then(data => {
  const distance = data.routes[0].distance;  // meters
  const duration = data.routes[0].duration;  // seconds
});
```

**Hỗ Trợ:**
- 🚗 Car: Đường dành cho xe
- 🚶 Foot: Đi bộ (mọi đường)
- 🚴 Bike: Xe đạp (các đường an toàn)

### Marker Clustering (Gom Cụm)
```javascript
// leaflet.markercluster
const markerClusterGroup = L.markerClusterGroup();

markers.forEach(marker => {
  markerClusterGroup.addLayer(marker);
});

map.addLayer(markerClusterGroup);
// Zoom < 13: Gom thành cluster
// Zoom >= 13: Hiển thị individual markers
```

---

## 🐛 Xử Lý Lỗi

### Lỗi Phổ Biến & Giải Pháp

| Vấn Đề | Nguyên Nhân | Giải Pháp |
|---|---|---|
| Bản đồ không tải | Network lỗi | Reload trang, kiểm tra internet |
| Vị trí không hiển thị | Trình duyệt chặn | Cho phép quyền location |
| Tuyến đường lỗi | OSRM offline | Kiểm tra internet |
| Ứng dụng chạy chậm | JS bundle lớn | Dùng production build |
| CSS không đúng | Cache cũ | Ctrl+Shift+Delete clear cache |

### Browser Console
Kiểm tra lỗi với F12:

```javascript
// 1. Tab Console
// Xem message error/warning

// 2. Tab Network
// Kiểm tra request OSRM

// 3. Tab Application
// Xem Geolocation permissions
```

### Error Boundary
Component tự động catch lỗi React:

```tsx
<ErrorBoundary>
  <Map ... />
</ErrorBoundary>
```

Hiển thị thông báo lỗi thân thiện.

---

## 🚀 Phát Triển Thêm

### Thêm Địa Điểm Mới

**File:** `src/data/attractions.ts`

```typescript
{
  id: 16,
  name: "Địa Điểm Mới",
  description: "Mô tả chi tiết",
  lat: 21.0000,      // Latitude
  lng: 105.8000,     // Longitude
  category: "Category",
  address: "Địa chỉ",
  rating: 4.5,
  imageUrl: "https://...",
  openingHours: "8:00 AM - 5:00 PM",
  reviews: [
    {
      id: "1",
      author: "Tên",
      text: "Nội dung",
      rating: 5,
      date: "2024-12-14"
    }
  ]
}
```

### Thêm Tính Năng Mới

**1. Favorites (Lưu yêu thích)**
```typescript
// src/App.tsx
const [favorites, setFavorites] = useState<Attraction[]>([]);

const toggleFavorite = (attraction: Attraction) => {
  setFavorites(prev => 
    prev.find(a => a.id === attraction.id)
      ? prev.filter(a => a.id !== attraction.id)
      : [...prev, attraction]
  );
};
```

**2. Dark Mode**
```typescript
const [isDarkMode, setIsDarkMode] = useState(false);

useEffect(() => {
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}, [isDarkMode]);
```

**3. Database Backend**
```bash
npm install axios
```

```typescript
// Gọi API backend thay vì localStorage
const saveReview = async (review: Review) => {
  await fetch('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(review)
  });
};
```

### Deploy Ứng Dụng

**Vercel (Khuyên dùng)**
```bash
npm install -g vercel
vercel
```

**Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**GitHub Pages**
```bash
npm run build
# Push dist/ lên gh-pages branch
```

---

## 📚 Tài Liệu Tham Khảo

- [React Documentation](https://react.dev/)
- [Leaflet Guide](https://leafletjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [OSRM Documentation](http://project-osrm.org/)
- [Vite Guide](https://vitejs.dev/)
- [OpenStreetMap Wiki](https://wiki.openstreetmap.org/)

---

## ❓ Câu Hỏi Thường Gặp

**Q: Tại sao tuyến đường không chính xác 100%?**
A: OSRM tính toán dựa trên bản đồ cộng đồng OSM, có thể chênh lệch 5-10% so với thực tế.

**Q: Có thể sử dụng Google Maps thay Leaflet không?**
A: Có, nhưng cần API key (có phí). Leaflet + OSM miễn phí hoàn toàn.

**Q: Bình luận có lưu vĩnh viễn không?**
A: Hiện tại không - reload page sẽ reset. Cần backend để lưu trữ.

**Q: Tuyến đường tính được ở offline không?**
A: Không, cần internet. Để offline cần download tile maps.

**Q: Làm sao để thêm tính năng booking?**
A: Tích hợp payment gateway (Stripe, PayPal) + backend.

---

## 📞 Liên Hệ & Hỗ Trợ

- 📧 Email: your.email@example.com
- 💬 GitHub Issues: Báo cáo bug
- 📖 Wiki: Hướng dẫn chi tiết

---

**Phát triển bởi:** [Tên Tác Giả]  
**Ngày cập nhật:** December 14, 2024  
**Phiên bản:** 1.0.0  
**Giấy phép:** MIT

---

**Happy Mapping! 🗺️✨**
