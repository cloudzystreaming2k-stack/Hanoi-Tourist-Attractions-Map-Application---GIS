# Hướng Dẫn Triển Khai Heatmap & Visits Tracking

## 📝 Tóm Tắt Triển Khai

Tài liệu này mô tả chi tiết cách triển khai heatmap feature với visits tracking trong dự án Hanoi Tourist Map.

---

## 1. Bước 1: Cài Đặt Thư Viện

### Cài đặt leaflet.heat

```bash
npm install leaflet.heat
```

**Verify installation:**
```bash
npm list leaflet.heat
```

---

## 2. Bước 2: Tạo Visits Utility Module

### File: `src/utils/visits.ts`

```typescript
/**
 * Visits Persistence Utility
 * Lưu trữ và quản lý số lượt truy cập cho từng attraction
 */

const STORAGE_KEY = 'attraction_visits_v1';

/**
 * Lấy bản đồ visits từ localStorage
 * @returns Record<attractionId, visitCount> hoặc {} nếu không có dữ liệu
 */
export function getVisits(): Record<number, number> {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading visits from localStorage:', error);
    return {};
  }
}

/**
 * Lưu bản đồ visits vào localStorage
 * @param visits - Record<attractionId, visitCount>
 */
export function setVisits(visits: Record<number, number>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(visits));
  } catch (error) {
    console.error('Error saving visits to localStorage:', error);
  }
}

/**
 * Tăng số lượt truy cập cho một attraction
 * @param attractionId - ID của attraction
 * @returns Số lượt mới sau khi tăng
 */
export function incVisit(attractionId: number): number {
  const visits = getVisits();
  const current = visits[attractionId] || 0;
  const updated = current + 1;
  
  visits[attractionId] = updated;
  setVisits(visits);
  
  return updated;
}

/**
 * Reset tất cả visits về 0
 */
export function resetVisits(): void {
  localStorage.removeItem(STORAGE_KEY);
}
```

---

## 3. Bước 3: Tạo HeatmapLayer Component

### File: `src/components/HeatmapLayer.tsx`

```typescript
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
// Đảm bảo leaflet.heat plugin được load
import 'leaflet.heat';
import type { Attraction } from '../data/attractions';

interface Props {
  attractions: Attraction[];
  enabled: boolean;
  radius?: number;
  visits?: Record<number, number>;
}

/**
 * HeatmapLayer Component
 * Vẽ heat layer dựa trên visits (hoặc rating fallback)
 */
export const HeatmapLayer = ({ 
  attractions, 
  enabled, 
  radius = 25, 
  visits 
}: Props) => {
  const map = useMap();

  useEffect(() => {
    if (!enabled) return;

    // Xây dựng mảng điểm [lat, lng, intensity]
    let points: [number, number, number][] = [];

    if (visits && Object.keys(visits).length > 0) {
      // Sử dụng visits - chuẩn hóa sang [0.2, 1.0]
      const values = attractions.map((a) => visits[a.id] || 0);
      const max = Math.max(...values, 1);
      
      points = attractions.map((a) => {
        const v = (visits[a.id] || 0) / max; // Normalize: 0..1
        const intensity = 0.2 + 0.8 * v;     // Map to 0.2..1.0
        return [a.lat, a.lng, intensity];
      });
    } else {
      // Fallback: sử dụng rating
      points = attractions.map((a) => [
        a.lat, 
        a.lng, 
        Math.max(0.2, a.rating / 5)
      ]);
    }

    try {
      // Kiểm tra leaflet.heat có sẵn không
      if (typeof (L as any).heatLayer !== 'function') {
        console.error(
          'leaflet.heat is not available. ' +
          'Make sure leaflet.heat is installed and imported.'
        );
        return;
      }

      // Tạo heat layer
      const heat = (L as any).heatLayer(points, {
        radius,
        blur: Math.round(radius / 2),
        maxZoom: 17,
      }).addTo(map as any);

      // Cleanup: xóa layer khi component unmount hoặc disabled
      return () => {
        try {
          map.removeLayer(heat);
        } catch (e) {
          // Ignore nếu layer không còn tồn tại
        }
      };
    } catch (err) {
      console.error('Error creating heat layer:', err);
    }
  }, [map, attractions, enabled, radius, visits]);

  // Component không render HTML, chỉ render map layer
  return null;
};
```

---

## 4. Bước 4: Sửa Đổi App.tsx (Root State)

### File: `src/App.tsx`

**Thêm imports:**
```typescript
import { getVisits, incVisit } from './utils/visits';
```

**Thêm state:**
```typescript
const [visits, setVisits] = useState<Record<number, number>>({});
```

**Thêm effect để load visits:**
```typescript
useEffect(() => {
  const savedVisits = getVisits();
  setVisits(savedVisits);
}, []);
```

**Thêm handler:**
```typescript
const handleIncrementVisit = (id: number) => {
  const newCount = incVisit(id);
  setVisits((prev) => ({
    ...prev,
    [id]: newCount,
  }));
};
```

**Truyền props xuống Map:**
```jsx
<Map
  attractions={attractions}
  filteredAttractions={filteredAttractions}
  visits={visits}
  onVisit={handleIncrementVisit}
  // ... other props
/>
```

**Truyền props xuống AttractionList:**
```jsx
<AttractionList
  attractions={filteredAttractions}
  onVisit={handleIncrementVisit}
  // ... other props
/>
```

---

## 5. Bước 5: Sửa Đổi Map.tsx

### File: `src/components/Map.tsx`

**Thêm imports:**
```typescript
import { HeatmapLayer } from './HeatmapLayer';
```

**Thêm state heatmap:**
```typescript
const [heatmapEnabled, setHeatmapEnabled] = useState(false);
```

**Định nghĩa props:**
```typescript
interface Props {
  attractions: Attraction[];
  filteredAttractions: Attraction[];
  visits?: Record<number, number>;
  onVisit?: (id: number) => void;
  // ... other props
}
```

**Destructure props:**
```typescript
export const Map = ({ 
  attractions, 
  filteredAttractions,
  visits,
  onVisit,
  // ...
}: Props) => {
```

**Truyền props xuống:**
```jsx
<ClusteredMarkers
  attractions={filteredAttractions}
  onVisit={onVisit}
  // ...
/>

<HeatmapLayer
  attractions={attractions}
  enabled={heatmapEnabled}
  radius={25}
  visits={visits}
/>
```

**Thêm toggle button:**
```jsx
<button onClick={() => setHeatmapEnabled(!heatmapEnabled)}>
  {heatmapEnabled ? '🔥 Heatmap ON' : '🔥 Heatmap OFF'}
</button>
```

---

## 6. Bước 6: Sửa Đổi ClusteredMarkers.tsx

### File: `src/components/ClusteredMarkers.tsx`

**Định nghĩa props:**
```typescript
interface Props {
  attractions: Attraction[];
  onVisit?: (id: number) => void;
  // ... other props
}
```

**Destructure props:**
```typescript
export const ClusteredMarkers = ({ 
  attractions, 
  onVisit,
  // ...
}: Props) => {
```

**Thêm handler:**
```typescript
const handleMarkerClick = (attraction: Attraction) => {
  setSelectedAttraction(attraction);
  // Gọi callback để tăng visits
  if (onVisit) {
    onVisit(attraction.id);
  }
};
```

**Dùng handler:**
```jsx
<Marker
  position={[attraction.lat, attraction.lng]}
  eventHandlers={{
    click: () => handleMarkerClick(attraction),
  }}
>
  {/* popup... */}
</Marker>
```

**Thêm vào dependencies:**
```typescript
useEffect(() => {
  // ...
}, [/* ... */, onVisit]);
```

---

## 7. Bước 7: Sửa Đổi AttractionList.tsx

### File: `src/components/AttractionList.tsx`

**Định nghĩa props:**
```typescript
interface Props {
  attractions: Attraction[];
  onVisit?: (id: number) => void;
  // ... other props
}
```

**Destructure props:**
```typescript
export const AttractionList = ({ 
  attractions, 
  onVisit,
  // ...
}: Props) => {
```

**Thêm handler:**
```typescript
const handleListItemClick = (attraction: Attraction) => {
  setSelectedAttraction(attraction);
  setShowModal(true);
  // Gọi callback để tăng visits
  if (onVisit) {
    onVisit(attraction.id);
  }
};
```

**Dùng handler:**
```jsx
{attractions.map((attraction) => (
  <div
    key={attraction.id}
    onClick={() => handleListItemClick(attraction)}
    className="attraction-item"
  >
    {/* ... */}
  </div>
))}
```

---

## 8. Xác Minh & Testing

### Manual Verification Checklist

```
[ ] Heatmap button xuất hiện trên map
[ ] Bấm heatmap button → layer hiển thị
[ ] Bấm lần nữa → layer ẩn
[ ] Click marker → visits tăng
[ ] Click list item → visits tăng
[ ] Heatmap colors thay đổi (reddish → visits cao)
[ ] Reload page → visits vẫn còn
[ ] Browser console không có error
[ ] Build không có TypeScript error
```

### Browser DevTools Commands

```javascript
// Kiểm tra visits hiện tại
console.log(
  JSON.parse(localStorage.getItem('attraction_visits_v1') || '{}')
);

// Reset visits
localStorage.removeItem('attraction_visits_v1');

// Set custom visits
localStorage.setItem('attraction_visits_v1', 
  JSON.stringify({"1":10,"2":5,"3":8}));
```

### Build Verification

```bash
npm run build
```

**Expected output:**
```
✓ 103 modules transformed
dist/index.html ...
dist/assets/index-*.js ...
built in ~3.5s
```

---

## 9. Intensity Calculation Example

### Scenario:
```
Attractions:
  1. Hồ Hoàn Kiếm (visits: 5)
  2. Cầu Thê Húc (visits: 3)
  3. Hoan Kiem Lake Path (visits: 8)
  4. Lăng Hồ Chí Minh (visits: 12) ← Max
  5. Văn Miếu (visits: 0)

Max visits = 12
```

### Calculations:
```
Attraction 1: intensity = 0.2 + 0.8 * (5 / 12)   = 0.2 + 0.333 ≈ 0.533
Attraction 2: intensity = 0.2 + 0.8 * (3 / 12)   = 0.2 + 0.2   = 0.4
Attraction 3: intensity = 0.2 + 0.8 * (8 / 12)   = 0.2 + 0.533 ≈ 0.733
Attraction 4: intensity = 0.2 + 0.8 * (12 / 12)  = 0.2 + 0.8   = 1.0  ✅ Max (red)
Attraction 5: intensity = 0.2 + 0.8 * (0 / 12)   = 0.2 + 0     = 0.2  (least intense)
```

### Visualization:
```
Heatmap colors (intensity → color):
0.2   (light yellow)
0.4   (yellow)
0.533 (orange-yellow)
0.733 (orange)
1.0   (red) ✅
```

---

## 10. Troubleshooting

### Issue: "Something went wrong!" error on heatmap toggle

**Cause:** leaflet.heat not loaded or imported

**Solution:**
1. Verify `leaflet.heat` installed: `npm list leaflet.heat`
2. Verify import in `HeatmapLayer.tsx`: `import 'leaflet.heat'`
3. Check browser console for specific error
4. Rebuild: `npm run build`

### Issue: Heatmap doesn't update when visits change

**Cause:** Missing `visits` in useEffect dependencies

**Solution:**
Ensure `HeatmapLayer.tsx` useEffect has:
```typescript
useEffect(() => {
  // ...
}, [map, attractions, enabled, radius, visits]);  // ← visits must be here
```

### Issue: TypeScript errors on build

**Cause:** Missing prop types or destructuring

**Solution:**
1. Add type interface to Props
2. Destructure all used props
3. Run `npm run build` to verify

### Issue: visits not persisting after reload

**Cause:** localStorage disabled or blocked

**Solution:**
1. Check browser storage settings
2. Clear browser cache and try again
3. Use DevTools → Application → localStorage to verify

---

## 11. Performance Considerations

### Current Implementation
- ✅ Real-time update (no debouncing)
- ✅ In-memory state (fast)
- ✅ localStorage persistence (reliable)
- ✅ Efficient re-render (dependency array)

### Optimization Tips (for future)
- 🔹 Debounce visits increment (prevent rapid clicking spam)
- 🔹 Memoize intensity calculation if 100+ attractions
- 🔹 Move visits to Context API if tree gets deeper
- 🔹 Consider IndexedDB for larger datasets
- 🔹 Backend sync for multi-device support

---

## 12. File Checklist

```
✅ src/utils/visits.ts                    (NEW) Visits persistence
✅ src/components/HeatmapLayer.tsx        (NEW) Heatmap visualization
✅ src/App.tsx                            (MODIFIED) State + handlers
✅ src/components/Map.tsx                 (MODIFIED) Props + toggle
✅ src/components/ClusteredMarkers.tsx   (MODIFIED) onVisit handler
✅ src/components/AttractionList.tsx     (MODIFIED) onVisit handler
✅ package.json                           (MODIFIED) leaflet.heat dependency
```

---

## 13. Final Build & Deploy

### Development Server
```bash
npm run dev
# Server runs at http://localhost:5173/
```

### Production Build
```bash
npm run build
npm run preview
```

### Deploy to Vercel/Netlify
```bash
# Push dist/ folder to hosting
# Or connect GitHub repo for auto-deploy
```

---

**End of Implementation Guide**

For more details, see [HEATMAP_FEATURE.md](./HEATMAP_FEATURE.md)
