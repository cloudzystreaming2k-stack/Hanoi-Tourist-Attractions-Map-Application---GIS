import type { Attraction, Review } from '../data/attractions';
import { useState } from 'react';
import './AttractionDetail.css';

interface Props {
   attraction: Attraction;
   onClose?: () => void;
}

export const AttractionDetail = ({ attraction, onClose }: Props) => {
   const [newReview, setNewReview] = useState({ author: '', text: '', rating: 5 });
   const [reviews, setReviews] = useState<Review[]>(attraction.reviews || []);

   const handleAddReview = (e: React.FormEvent) => {
      e.preventDefault();
      if (newReview.author.trim() && newReview.text.trim()) {
         const review: Review = {
            id: Date.now().toString(),
            author: newReview.author,
            text: newReview.text,
            rating: newReview.rating,
            date: new Date().toISOString().split('T')[0],
         };
         setReviews([review, ...reviews]);
         setNewReview({ author: '', text: '', rating: 5 });
      }
   };

   return (
      <div className="attraction-detail">
         {onClose && (
            <button className="close-btn" onClick={onClose}>
               ✕
            </button>
         )}

         {/* Image */}
         <div className="detail-image">
            <img src={attraction.imageUrl} alt={attraction.name} />
         </div>

         {/* Basic Info */}
         <div className="detail-content">
            <h2>{attraction.name}</h2>
            <p className="detail-category">{attraction.category}</p>
            <p className="detail-address">📍 {attraction.address}</p>
            <p className="detail-description">{attraction.description}</p>

            {/* Opening Hours */}
            <div className="detail-section">
               <h3>⏰ Giờ hoạt động</h3>
               <p className="opening-hours">{attraction.openingHours}</p>
            </div>

            {/* Rating */}
            <div className="detail-section">
               <h3>⭐ Đánh giá: {attraction.rating}/5</h3>
            </div>

            {/* Reviews */}
            <div className="detail-section">
               <h3>💬 Bình luận ({reviews.length})</h3>

               {reviews.length > 0 ? (
                  <div className="reviews-list">
                     {reviews.map((review) => (
                        <div key={review.id} className="review-item">
                           <div className="review-header">
                              <strong>{review.author}</strong>
                              <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                           </div>
                           <p className="review-date">{review.date}</p>
                           <p className="review-text">{review.text}</p>
                        </div>
                     ))}
                  </div>
               ) : (
                  <p className="no-reviews">Chưa có bình luận. Hãy là người đầu tiên!</p>
               )}

               {/* Add Review Form */}
               <form onSubmit={handleAddReview} className="review-form">
                  <h4>Thêm bình luận của bạn</h4>
                  <input
                     type="text"
                     placeholder="Tên của bạn"
                     value={newReview.author}
                     onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                     required
                  />
                  <select
                     value={newReview.rating}
                     onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                  >
                     <option value={5}>⭐⭐⭐⭐⭐ (5 sao)</option>
                     <option value={4}>⭐⭐⭐⭐ (4 sao)</option>
                     <option value={3}>⭐⭐⭐ (3 sao)</option>
                     <option value={2}>⭐⭐ (2 sao)</option>
                     <option value={1}>⭐ (1 sao)</option>
                  </select>
                  <textarea
                     placeholder="Viết bình luận của bạn..."
                     value={newReview.text}
                     onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                     required
                     rows={3}
                  />
                  <button type="submit" className="submit-review-btn">
                     Gửi bình luận
                  </button>
               </form>
            </div>
         </div>
      </div>
   );
};
