# Dự Án Bản Đồ Du Lịch Hà Nội - Tổng Hợp Tính Năng

## 📍 Giới Thiệu Dự Án

**Tên:** Hanoi Tourist Map  
**Mục Tiêu:** Xây dựng ứng dụng web bản đồ tương tác giúp du khách tìm kiếm, tìm hiểu thông tin chi tiết và lập kế hoạch thăm quan các địa điểm du lịch nổi tiếng tại Hà Nội.

**Stack Công Nghệ:**
- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite 7.2.7
- **Mapping Library:** Leaflet 1.9.4 + react-leaflet
- **Styling:** CSS3 + Flexbox
- **State Management:** React Hooks (useState, useContext, useEffect)
- **Data Persistence:** localStorage
- **Visualization:** leaflet.heat, leaflet-routing-machine, leaflet.markercluster

---

## 🎯 Danh Sách Tính Năng

### 1. **Hiển Thị Bản Đồ Tương Tác**
- ✅ Map centered on Hanoi (21.0285° N, 105.8542° E)
- ✅ Multiple base layers: OpenStreetMap, Satellite, Terrain
- ✅ Layer control panel cho phép chọn base map
- ✅ Zoom & pan controls
- **File:** `src/components/Map.tsx`

### 2. **Hiển Thị & Clustering Markers**
- ✅ 15 địa điểm du lịch nổi tiếng tại Hà Nội
- ✅ Marker clustering với leaflet.markercluster
- ✅ Popup hiển thị tên, category, rating khi click marker
- ✅ Phân loại theo category (Temple, Bridge, Lake, etc.)
- **Files:** `src/components/ClusteredMarkers.tsx`, `src/data/attractions.ts`

### 3. **Tìm Kiếm & Lọc Địa Điểm**
- ✅ Search box tìm kiếm theo tên địa điểm
- ✅ Filter by Category (multi-select buttons)
- ✅ Real-time filtering
- ✅ Hiển thị số lượng kết quả
- ✅ Reset filters button
- **File:** `src/components/SearchPanel.tsx`

### 4. **Danh Sách Địa Điểm Sidebar**
- ✅ Scrollable sidebar với danh sách attractions
- ✅ Sort by Name dropdown
- ✅ Click item để xem chi tiết (modal)
- ✅ Responsive layout
- **File:** `src/components/AttractionList.tsx`

### 5. **Modal Chi Tiết Địa Điểm**
- ✅ Hiển thị thông tin đầy đủ: tên, địa chỉ, rating, giờ mở cửa
- ✅ Hình ảnh thumbnail
- ✅ Đánh giá & bình luận từ du khách
- ✅ Close button
- **Files:** `src/components/Modal.tsx`, `src/components/AttractionDetail.tsx`

### 6. **Tính Năng Định Vị Người Dùng**
- ✅ "Find My Location" button
- ✅ Lấy tọa độ hiện tại (Geolocation API)
- ✅ Hiển thị marker blue tại vị trí user
- ✅ Auto-center map
- **File:** `src/components/Map.tsx`

### 7. **Tính Năng Routing (Tuyến Đường)**
- ✅ OSRM (OpenStreetMap Routing Machine) integration
- ✅ Lập tuyến đường từ user location đến attraction
- ✅ Hiển thị distance & estimated time
- ✅ Toggle routing display
- ✅ Route highlighting trên map
- **File:** `src/components/Map.tsx`

### 8. **Heatmap Visualization (MỚI)**
- ✅ Hiển thị heat layer dựa trên lượt truy cập
- ✅ Toggle heatmap on/off
- ✅ Intensity dựa trên visits (được chuẩn hóa 0.2-1.0)
- ✅ Fallback sang rating nếu không có visits
- ✅ Real-time update khi user click markers/items
- **File:** `src/components/HeatmapLayer.tsx`

### 9. **Visits Tracking (MỚI)**
- ✅ Theo dõi số lượt truy cập cho từng địa điểm
- ✅ Persist visits vào localStorage
- ✅ Auto-increment khi user click marker hoặc list item
- ✅ Data survive page reload
- **File:** `src/utils/visits.ts`

### 10. **Responsive Design**
- ✅ Mobile-friendly layout
- ✅ Sidebar collapse tùy chỉnh
- ✅ Touch-friendly buttons
- ✅ Adaptive font sizes
- **Files:** `src/App.css`, `src/components/Map.css`

---

## 📂 Cấu Trúc Thư Mục

```
src/
├── App.tsx                          # Root component, state management
├── App.css                          # Global styles
│
├── components/
│   ├── Map.tsx                      # Main map container, heatmap toggle
│   ├── Map.css                      # Map-specific styles
│   ├── ClusteredMarkers.tsx         # Marker clustering & popups
│   ├── SearchPanel.tsx              # Search & category filter
│   ├── AttractionList.tsx           # Sidebar list of attractions
│   ├── Modal.tsx                    # Modal wrapper
│   ├── AttractionDetail.tsx         # Detail view in modal
│   ├── AttractionDetail.css         # Modal styles
│   ├── Modal.css                    # Modal wrapper styles
│   └── HeatmapLayer.tsx             # Heatmap visualization (NEW)
│
├── data/
│   └── attractions.ts               # 15 attractions data
│
├── utils/
│   └── visits.ts                    # Visits persistence helpers (NEW)
│
└── index.css                        # Base styles
```

---

## 🔄 State Flow (Data Flow Diagram)

```
┌────────────────┐
│   App.tsx      │  ← Root state holder
│  - visits      │
│  - attractions │
│  - filters     │
└────────┬───────┘
         │
         ├─→ Map.tsx ──────────────┐
         │   - heatmapEnabled     │
         │   - routingEnabled     │
         │                        │
         │                        ├─→ ClusteredMarkers.tsx
         │                        │   (markers + popups)
         │                        │
         │                        ├─→ HeatmapLayer.tsx
         │                        │   (heat visualization)
         │                        │
         │                        └─→ RoutingControl
         │                            (tuyến đường)
         │
         ├─→ SearchPanel.tsx
         │   - search input
         │   - category filters
         │   - results count
         │
         └─→ AttractionList.tsx
             - filtered items
             - click handler
             - modal trigger
```

---

## 📊 Data Model

### Attraction Object

```typescript
interface Attraction {
  id: number;
  name: string;           // "Hồ Hoàn Kiếm"
  lat: number;            // 21.0285
  lng: number;            // 105.8542
  category: string;       // "Lake", "Temple", "Bridge", etc.
  address: string;        // "Phố Hàng Trống, Hà Nội"
  rating: number;         // 4.5 (0-5)
  imageUrl: string;       // URL to attraction image
  openingHours: string;   // "08:00 - 17:00"
  reviews: Review[];      // Array of reviews
}
```

### Review Object

```typescript
interface Review {
  author: string;
  rating: number;
  comment: string;
}
```

### Visits Storage

```typescript
// localStorage key: 'attraction_visits_v1'
// Value: JSON.stringify({
//   "1": 5,      // attraction id 1: 5 visits
//   "2": 3,      // attraction id 2: 3 visits
//   ...
// })
```

---

## 🎨 UI/UX Features

### Header
- Title: "🗺️ Hanoi Tourist Map"
- Subtitle: "Find the nearest attractions"
- Brand color: Purple (#6B63B5)

### Sidebar (Left)
- Find My Location button
- Search input field
- Category filter buttons (All, Lake, Temple, Church, Bridge, etc.)
- Reset Filters button
- Results count display
- Tourist Attractions title
- Sort by Name dropdown
- Scrollable list of attractions
- Color-coded items by category

### Map Area (Right)
- Leaflet map with multiple layers
- Layer control (top-right)
- Heatmap toggle button
- Routing control
- Clustered markers with popups
- User location marker (blue)
- Search/routing result markers

### Modal
- Close button (top-right)
- Attraction image
- Name, address, category
- Opening hours
- Rating stars
- Reviews section (scrollable)
- Clean, modern card design

---

## 💾 Persistence & Storage

### localStorage

```javascript
// Key: 'attraction_visits_v1'
// Lưu số lượt truy cập per attraction
{
  "1": 5,
  "2": 3,
  "5": 12,
  // ...
}
```

**Khi nào được lưu:**
- Khi user click vào marker → `incVisit(id)` gọi `setVisits()`
- Khi user click vào list item → `incVisit(id)` gọi `setVisits()`

**Khi nào được tải:**
- Khi App.tsx mount (useEffect)

**Reset:**
- Có thể manual reset bằng browser DevTools hoặc thêm reset button

---

## 🚀 Performance & Optimization

### Current Optimizations
- ✅ Lazy-loaded images in modal
- ✅ Clustered markers (reduce DOM nodes)
- ✅ Memoized attraction list filtering
- ✅ Efficient re-render strategy (state lift to App level)
- ✅ CSS flexbox (efficient layout)

### Possible Future Optimizations
- 🔹 Image lazy-loading with Intersection Observer
- 🔹 Virtual scrolling for large lists (react-window)
- 🔹 Service Worker for offline support
- 🔹 Debounce search input
- 🔹 Memoize heat intensity calculations
- 🔹 Server-side visit analytics (replace localStorage)

---

## 🐛 Known Issues & Fixes

| Issue | Status | Fix |
|-------|--------|-----|
| leaflet.heat plugin not loaded | ✅ FIXED | Import `leaflet.heat` in HeatmapLayer.tsx |
| Heatmap crash on toggle | ✅ FIXED | Add error handling & type checks in HeatmapLayer |
| Missing onVisit callback | ✅ FIXED | Add onVisit prop to ClusteredMarkers & AttractionList |
| Heatmap not updating on visits change | ✅ FIXED | Add `visits` to useEffect dependencies |
| TypeScript errors on build | ✅ FIXED | Proper prop typing and destructuring |

---

## 📋 Development Checklist

### Core Features
- [x] Map display with Leaflet
- [x] Multiple base layers
- [x] Marker clustering
- [x] Attraction data model
- [x] Search functionality
- [x] Category filter
- [x] List view sidebar
- [x] Modal detail view
- [x] User location (geolocation)
- [x] Routing integration (OSRM)

### New Features (Recent)
- [x] Heatmap visualization
- [x] Visits tracking system
- [x] localStorage persistence
- [x] Real-time heatmap update
- [x] Error handling & defensive checks

### Polish & Documentation
- [x] Responsive design
- [x] CSS styling
- [x] TypeScript type safety
- [x] Error handling
- [x] Comprehensive documentation

### Optional Future Features
- [ ] Legend for heatmap colors
- [ ] Slider to adjust heatmap radius/blur
- [ ] Reset visits button in UI
- [ ] Display visit counts in popups
- [ ] Server-side visit analytics
- [ ] Favorites/bookmarks
- [ ] Multi-language support
- [ ] Dark mode

---

## 🎓 Technologies & Libraries

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.x | UI Framework |
| TypeScript | 5.x | Type Safety |
| Vite | 7.2.7 | Build Tool |
| Leaflet | 1.9.4 | Map Library |
| react-leaflet | 4.x | React Wrapper |
| leaflet.heat | Latest | Heatmap Visualization |
| leaflet.markercluster | Latest | Marker Clustering |
| leaflet-routing-machine | Latest | Routing |
| localStorage | Browser API | Client-side Storage |
| CSS3 | Latest | Styling |

---

## 📞 Contact & Support

- **Developer:** [Your Name]
- **Project Date:** December 2024
- **Last Updated:** December 14, 2025
- **Status:** ✅ Fully Functional

---

## 📚 Additional Documentation

- [Heatmap Feature Details](./HEATMAP_FEATURE.md)
- [Visits Tracking System](./HEATMAP_FEATURE.md#2-persistence-layer)
- [GIS Report Guide](./report.md)

---

## ✅ Build & Deployment

### Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

### Output
- Built files in `dist/` directory
- Ready for deployment to static hosting (Netlify, Vercel, GitHub Pages)

---

**End of Document**
