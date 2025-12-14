# Tính Năng Heatmap - Báo Cáo Chi Tiết

## 📌 Tổng Quan

Heatmap là một lớp trực quan hóa dữ liệu trên bản đồ, thể hiện mức độ tập trung hoặc mức độ quan tâm của người dùng đối với các địa điểm du lịch Hà Nội. Mỗi vị trí được gán một "độ mạnh" (intensity) dựa trên số lượt truy cập mà người dùng đã thực hiện.

---

## 1. Kiến Trúc & Luồng Dữ Liệu

```
┌─────────────────────────────────────────────────────┐
│                    Người Dùng                        │
│   Bấm Marker trên Map / Item trong Sidebar List     │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│          ClusteredMarkers / AttractionList           │
│          Gọi callback: onVisit(attractionId)        │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│              App.tsx (Root State)                    │
│      handleIncrementVisit(id):                      │
│      • Gọi incVisit(id) → localStorage cập nhật    │
│      • Cập nhật React state: visits                │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│        Map.tsx (State Distribution)                 │
│   Nhận props: visits, onVisit                       │
│   Truyền xuống: HeatmapLayer, ClusteredMarkers      │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│         HeatmapLayer.tsx (Visualization)            │
│  • Nhận visits (Record<id, count>)                  │
│  • Tính chuẩn hóa intensity cho từng điểm           │
│  • Gọi L.heatLayer() để vẽ heat overlay            │
└─────────────────────────────────────────────────────┘
```

---

## 2. Persistence Layer (Lưu Trữ)

### File: `src/utils/visits.ts`

Cung cấp các hàm quản lý số lượt truy cập lưu trong `localStorage`:

```typescript
/**
 * Lấy bản đồ visits từ localStorage
 * @returns Record<attractionId, visitCount>
 */
export function getVisits(): Record<number, number>

/**
 * Tăng số lượt truy cập cho một địa điểm
 * @param attractionId - ID của địa điểm
 * @returns Số lượt mới sau khi tăng
 */
export function incVisit(id: number): number

/**
 * Lưu bản đồ visits vào localStorage
 * @param visits - Record<id, count>
 */
export function setVisits(visits: Record<number, number>): void

/**
 * Reset lại toàn bộ visits về 0
 */
export function resetVisits(): void
```

**Key Storage:** `attraction_visits_v1` (localStorage key)

**Ví dụ dữ liệu:**
```json
{
  "1": 5,    // Hồ Hoàn Kiếm: 5 lượt
  "2": 3,    // Cầu Thê Húc: 3 lượt
  "5": 12    // Lăng Hồ Chí Minh: 12 lượt
}
```

---

## 3. State Management (Quản Lý Trạng Thái)

### File: `src/App.tsx` (Root Component)

**State mới:**
```typescript
const [visits, setVisits] = useState<Record<number, number>>({});
```

**Tải dữ liệu khi component mount:**
```typescript
useEffect(() => {
  const savedVisits = getVisits();
  setVisits(savedVisits);
}, []);
```

**Xử lý tăng visits:**
```typescript
const handleIncrementVisit = (id: number) => {
  const newCount = incVisit(id);
  setVisits(prev => ({
    ...prev,
    [id]: newCount
  }));
};
```

**Props truyền xuống:**
```typescript
<Map 
  visits={visits}
  onVisit={handleIncrementVisit}
  {...otherProps}
/>

<AttractionList
  onVisit={handleIncrementVisit}
  {...otherProps}
/>
```

---

## 4. Tính Toán Intensity

### File: `src/components/HeatmapLayer.tsx`

#### 4.1 Các Bước Tính Toán

**Bước 1:** Xác định nguồn intensity
```typescript
if (visits && Object.keys(visits).length > 0) {
  // Dùng visits (ưu tiên cao hơn)
  // Chuẩn hóa sang [0.2, 1.0]
} else {
  // Fallback: dùng rating / 5
  // intensity = max(0.2, rating / 5)
}
```

**Bước 2:** Chuẩn hóa visits (Normalization)

Giả sử visits = `{1: 5, 2: 3, 5: 12}`:

```
Max visits = 12

Intensity cho địa điểm 1: 0.2 + 0.8 * (5 / 12)  = 0.2 + 0.333  ≈ 0.533
Intensity cho địa điểm 2: 0.2 + 0.8 * (3 / 12)  = 0.2 + 0.2    = 0.4
Intensity cho địa điểm 5: 0.2 + 0.8 * (12 / 12) = 0.2 + 0.8    = 1.0
```

**Công thức:**
```
intensity = 0.2 + 0.8 * (visits[attraction.id] / max_visits)
```

**Lợi ích:**
- Địa điểm ít được truy cập (visits = 0) có intensity 0.2 (không hoàn toàn trong suốt)
- Địa điểm được truy cập nhiều nhất có intensity 1.0 (đỏ nhất)
- Tỷ lệ tương đối được duy trì

**Bước 3:** Tạo dữ liệu cho leaflet.heat
```typescript
const points: [number, number, number][] = attractions.map((a) => {
  const v = (visits[a.id] || 0) / max;
  const intensity = 0.2 + 0.8 * v;
  return [a.lat, a.lng, intensity];
});
```

#### 4.2 Cấu Hình Heat Layer

```typescript
const heat = L.heatLayer(points, {
  radius: 25,              // Bán kính vòng tròn (pixel)
  blur: 12,                // Mức độ mờ (blur)
  maxZoom: 17              // Tối đa zoom level
});
```

---

## 5. Thành Phần React & Chức Năng

### 5.1 `src/components/HeatmapLayer.tsx`

**Props:**
```typescript
interface Props {
  attractions: Attraction[];
  enabled: boolean;           // Bật/tắt heatmap
  radius?: number;            // Bán kính (default: 25)
  visits?: Record<number, number>;
}
```

**Chức năng:**
- Tạo mảng điểm từ attractions + intensity
- Gọi `L.heatLayer()` để tạo layer
- Cleanup khi component unmount hoặc disabled
- Có error handling nếu `leaflet.heat` chưa được load

**Dependencies:**
```typescript
useEffect(() => {
  // ...
}, [map, attractions, enabled, radius, visits]);
```

### 5.2 `src/components/Map.tsx`

**State mới:**
```typescript
const [heatmapEnabled, setHeatmapEnabled] = useState(false);
```

**UI Toggle:**
- Button/checkbox để bật/tắt heatmap
- Visual feedback khi heatmap active

**Props nhận từ App:**
- `visits?: Record<number, number>`
- `onVisit?: (id: number) => void`

**Props truyền xuống:**
```typescript
<HeatmapLayer
  attractions={attractions}
  enabled={heatmapEnabled}
  radius={25}
  visits={visits}
/>

<ClusteredMarkers
  attractions={filteredAttractions}
  onVisit={onVisit}
  {...otherProps}
/>
```

### 5.3 `src/components/ClusteredMarkers.tsx`

**Chức năng mới:**
```typescript
const handleMarkerClick = (attraction: Attraction) => {
  // ... hiển thị popup ...
  if (onVisit) {
    onVisit(attraction.id);  // Tăng visits
  }
};
```

**Props:**
```typescript
interface Props {
  attractions: Attraction[];
  onVisit?: (id: number) => void;
  // ...
}
```

### 5.4 `src/components/AttractionList.tsx`

**Chức năng mới:**
```typescript
const handleListItemClick = (attraction: Attraction) => {
  // ... hiển thị chi tiết ...
  if (onVisit) {
    onVisit(attraction.id);  // Tăng visits
  }
};
```

**Props:**
```typescript
interface Props {
  attractions: Attraction[];
  onVisit?: (id: number) => void;
  // ...
}
```

---

## 6. Quy Trình Hoạt Động (Step-by-Step)

### Scenario: Người dùng bấm vào marker để xem chi tiết

```
1. User nhấp vào marker trên bản đồ (Map)
   ↓
2. ClusteredMarkers.tsx → handleMarkerClick() được gọi
   → Hiển thị popup dengan thông tin địa điểm
   → Gọi onVisit(attractionId)
   ↓
3. App.tsx → handleIncrementVisit(attractionId) thực thi
   → Gọi incVisit(attractionId)
      • Lấy visits hiện tại từ localStorage
      • Tăng count cho attraction này
      • Lưu lại vào localStorage
      • Return giá trị mới
   → setState({ visits: {...} })
   ↓
4. Re-render xảy ra:
   → Map component nhận visits mới
   → HeatmapLayer nhận visits mới
   ↓
5. HeatmapLayer.tsx → useEffect trigger (vì visits thay đổi)
   → Tính toán intensity mới cho tất cả điểm
   → Xóa layer cũ từ map
   → Tạo layer mới với dữ liệu updated
   ↓
6. Heatmap on map cập nhật ngay tức thời
   → Màu sắc thay đổi phản ánh lượt truy cập mới
```

---

## 7. Xử Lý Lỗi & An Toàn

### Error Handling trong `HeatmapLayer.tsx`

```typescript
try {
  // Kiểm tra leaflet.heat có sẵn không
  if (typeof L.heatLayer !== 'function') {
    console.error('leaflet.heat not available');
    return;
  }

  // Tạo layer
  const heat = L.heatLayer(points, options).addTo(map);

  // Cleanup
  return () => {
    try {
      map.removeLayer(heat);
    } catch (e) {
      // Ignore nếu layer không còn tồn tại
    }
  };
} catch (err) {
  console.error('Error creating heat layer', err);
}
```

### Import `leaflet.heat`

```typescript
import 'leaflet.heat';  // Đảm bảo plugin được load
```

---

## 8. Công Nghệ & Thư Viện Sử Dụng

| Công Cụ | Phiên Bản | Tác Dụng |
|---------|-----------|---------|
| **leaflet.heat** | Latest | Plugin leaflet để vẽ heatmap |
| **leaflet** | 1.9.4 | Thư viện bản đồ |
| **react-leaflet** | Latest | React wrapper cho Leaflet |
| **localStorage** | Browser API | Lưu trữ visits dữ liệu |
| **TypeScript** | 5.x | Type safety |
| **React** | 18.x | UI framework |

---

## 9. Hiệu Suất & Tối Ưu Hóa

### Điểm Mạnh
- ✅ Real-time update: khi visits thay đổi, heatmap cập nhật tức thì
- ✅ Persistent data: visits được lưu ngay vào localStorage (không cần server)
- ✅ Lightweight: leaflet.heat là plugin nhẹ
- ✅ Fallback graceful: nếu không có visits, dùng rating

### Có Thể Cải Thiện
- 🔸 Caching: nếu có nhiều attractions, có thể memoize cách tính intensity
- 🔸 Debouncing: nếu user click nhanh nhiều lần, có thể delay update heatmap
- 🔸 Radius slider: cho phép user điều chỉnh `radius` động
- 🔸 Server persistence: backup visits lên server thay vì chỉ localStorage

---

## 10. Test & Xác Minh

### Manual Testing Checklist

- [ ] Heatmap toggle button hiển thị đúng
- [ ] Bật heatmap → visualization xuất hiện
- [ ] Tắt heatmap → visualization ẩn đi
- [ ] Click marker → visits tăng
- [ ] Click list item → visits tăng
- [ ] Heatmap color thay đổi khi visits thay đổi
- [ ] Tải lại trang → visits vẫn còn (localStorage)
- [ ] Browser console không có error
- [ ] Performance: không lag khi heatmap bật

### Browser DevTools Console

```javascript
// Kiểm tra visits hiện tại
localStorage.getItem('attraction_visits_v1')

// Reset visits
localStorage.removeItem('attraction_visits_v1')

// Set custom visits
localStorage.setItem('attraction_visits_v1', 
  JSON.stringify({"1":10,"2":5,"3":3}))
```

---

## 11. Tổng Kết

| Yếu Tố | Chi Tiết |
|--------|---------|
| **Thành phần thêm mới** | HeatmapLayer.tsx, visits.ts utility |
| **Thành phần sửa đổi** | App.tsx, Map.tsx, ClusteredMarkers.tsx, AttractionList.tsx |
| **State thêm** | `visits: Record<number, number>` in App.tsx |
| **UI thêm** | Heatmap toggle button in Map |
| **Data persistence** | localStorage key: `attraction_visits_v1` |
| **Intensity formula** | `0.2 + 0.8 * (visits[id] / max_visits)` |
| **Dependencies** | leaflet.heat plugin |
| **Latency** | Real-time (React state update → re-render) |

---

## 📚 Tham Khảo

- Leaflet.heat documentation: https://leafletjs.com/plugins.html
- React Hooks (useEffect): https://react.dev/reference/react/useEffect
- localStorage API: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
