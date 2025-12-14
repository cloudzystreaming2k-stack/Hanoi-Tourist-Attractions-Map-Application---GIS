import type { RouteMode } from './RouteControl';
import './RouteInfo.css';

interface Props {
   distance: string | null;
   duration: string | null;
   mode: RouteMode;
   onModeChange: (mode: RouteMode) => void;
   isLoading?: boolean;
}

export const RouteInfo = ({ distance, duration, mode, onModeChange, isLoading }: Props) => {
   if (!distance && !duration && !isLoading) {
      return null;
   }

   return (
      <div className="route-info">
         <h3>🛣️ Thông tin đường đi</h3>

         <div className="mode-selector">
            <label>Phương tiện:</label>
            <div className="mode-buttons">
               <button
                  className={`mode-btn ${mode === 'car' ? 'active' : ''}`}
                  onClick={() => onModeChange('car')}
                  title="Xe hơi"
               >
                  🚗 Xe
               </button>
               <button
                  className={`mode-btn ${mode === 'foot' ? 'active' : ''}`}
                  onClick={() => onModeChange('foot')}
                  title="Đi bộ"
               >
                  🚶 Bộ
               </button>
               <button
                  className={`mode-btn ${mode === 'bike' ? 'active' : ''}`}
                  onClick={() => onModeChange('bike')}
                  title="Xe đạp"
               >
                  🚴 Xe đạp
               </button>
            </div>
         </div>

         {isLoading && <p className="loading">Đang tính toán đường đi...</p>}

         {distance && duration && (
            <div className="route-details">
               <div className="detail-item">
                  <span className="label">📏 Khoảng cách:</span>
                  <span className="value">{distance}</span>
               </div>
               <div className="detail-item">
                  <span className="label">⏱️ Thời gian:</span>
                  <span className="value">{duration}</span>
               </div>
            </div>
         )}
      </div>
   );
};
