import React, { useState, useEffect } from "react";
import { searchVideos } from "../utils/youtubeApi";
import VideoCard from "../components/VideoCard";
import "../css/videocard.css";

function Shorts() {
  const [shorts, setShorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const topic = "telugu shorts";

  useEffect(() => {
    const LoadShorts = async () => {
      try {
        setLoading(true);
        const data = await searchVideos(topic, 50);
        setShorts(data);
        setError(null);
      } catch (error) {
        console.error("Error fetching shorts videos:", error);
        setError("Failed to load shorts videos");
      } finally {
        setLoading(false);
      }
    };
    LoadShorts();
  }, []);

  if (loading) {
    return <div className="loading">Loading shorts videos...</div>;
  } else if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="videos-container">
      <h1 style={{ padding: "20px", textAlign: "center" }}>
        📹 Shorts - Telugu Shorts
      </h1>
      <div className="videos-grid">
        {shorts.map((video) => (
          <VideoCard key={video.id.videoId} video={video} />
        ))}
      </div>
    </div>
  );
}

export default Shorts;
