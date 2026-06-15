import React from 'react';
import './SocialShare.css';

const SocialShare = ({ title, text, url }) => {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: url || window.location.href,
        });
        console.log('Successfully shared');
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      alert('Web Share API not supported in this browser. You can copy the content manually.');
    }
  };

  return (
    <div className="social-share-container">
      <button className="share-button" onClick={handleShare}>
        <span className="share-icon">📤</span> Share Script
      </button>
    </div>
  );
};

export default SocialShare;
