import React from "react";
import "../css/videocard.css";

function VideoCard({ video }) {
  // Extract video data
  const { id, snippet, statistics } = video;
  const videoId = typeof id === "object" ? id.videoId : id;
  const { title, channelTitle, thumbnails, publishedAt } = snippet;

  // Format view count
  const formatViews = (count) => {
    if (!count) return "0 views";
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M views`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K views`;
    }
    return `${count} views`;
  };

  // Format publish date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const handleVideoClick = () => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
  };

  return (
    <div className="video-card" onClick={handleVideoClick}>
      <div className="video-thumbnail">
        <img src={thumbnails.medium.url} alt={title} />
        <div className="play-button-overlay">
          <button className="play-btn" aria-label="Play video">
            <img src="/PhaniTube.svg" alt="Play" />
          </button>
        </div>
      </div>
      <div className="video-info">
        <h3 className="video-title">{title}</h3>
        <p className="video-channel">{channelTitle}</p>
        <div className="video-meta">
          <span>{statistics ? formatViews(statistics.viewCount) : "N/A"}</span>
          <span> • </span>
          <span>{formatDate(publishedAt)}</span>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
