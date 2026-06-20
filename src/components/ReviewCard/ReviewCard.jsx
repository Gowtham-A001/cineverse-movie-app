import React, { useState } from 'react';
import { Heart, MessageSquare, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMovies } from '../../context/MovieContext';
import { useToast } from '../../context/ToastContext';
import RatingStars from '../RatingStars/RatingStars';
import styles from './ReviewCard.module.css';

export default function ReviewCard({ review, movieId }) {
  const { currentUser } = useAuth();
  const { likeReview, commentOnReview } = useMovies();
  const { showToast } = useToast();
  
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    if (!currentUser) {
      showToast('You must be signed in to like reviews.', 'info');
      return;
    }
    if (liked) return; // Prevent multiple liking in this session
    
    likeReview(movieId, review.id);
    setLiked(true);
    showToast('Liked review!', 'success');
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      showToast('You must be signed in to comment on reviews.', 'info');
      return;
    }
    if (!commentText.trim()) return;

    commentOnReview(movieId, review.id, currentUser.username, commentText.trim());
    setCommentText('');
    showToast('Comment posted!', 'success');
  };

  return (
    <div className={styles.reviewCard}>
      {/* Review Header */}
      <div className={styles.header}>
        <img 
          src={review.avatar} 
          alt={review.username} 
          className={styles.avatar}
        />
        <div className={styles.headerInfo}>
          <div className={styles.userMeta}>
            <span className={styles.username}>{review.username}</span>
            <span className={styles.date}>{review.date}</span>
          </div>
          <RatingStars rating={review.rating} size={14} />
        </div>
      </div>

      {/* Review Body */}
      <p className={styles.content}>{review.content}</p>

      {/* Review Actions */}
      <div className={styles.actions}>
        <button 
          className={`${styles.actionButton} ${liked ? styles.liked : ''}`}
          onClick={handleLike}
          aria-label="Like Review"
        >
          <Heart size={16} className={liked ? styles.heartFilled : ''} />
          <span>{review.likes} likes</span>
        </button>

        <button 
          className={styles.actionButton}
          onClick={() => setShowComments(!showComments)}
          aria-label="Toggle Comments"
        >
          <MessageSquare size={16} />
          <span>{review.comments.length} comments</span>
        </button>
      </div>

      {/* Comments Panel */}
      {showComments && (
        <div className={styles.commentsSection}>
          <div className={styles.commentsList}>
            {review.comments.length > 0 ? (
              review.comments.map((comment, index) => (
                <div key={index} className={styles.commentItem}>
                  <span className={styles.commentUser}>{comment.username}:</span>
                  <span className={styles.commentText}>{comment.text}</span>
                </div>
              ))
            ) : (
              <p className={styles.noComments}>No comments yet. Be the first to share your thoughts!</p>
            )}
          </div>

          <form onSubmit={handleCommentSubmit} className={styles.commentForm}>
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className={styles.commentInput}
            />
            <button type="submit" className={styles.commentSubmit} aria-label="Send Comment">
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
