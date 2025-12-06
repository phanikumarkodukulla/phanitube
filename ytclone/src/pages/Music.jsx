import { useEffect, useState } from "react";
import { searchVideos } from "../utils/youtubeApi";
import VideoCard from "../components/VideoCard";
import "../css/videocard.css";

function Music() {
  const [music, setMusic] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const topic = "tollywood songs";

  useEffect(() => {
    const loadMusic = async () => {
      try {
        setLoading(true);
        const data = await searchVideos(topic, 50);
        setMusic(data);
        setError(null);
      } catch (error) {
        console.error("Error fetching music videos:", error);
        setError("Failed to load music videos");
      } finally {
        setLoading(false);
      }
    };
    loadMusic();
  }, []);

  if (loading) {
    return <div className="loading">Loading music videos...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="videos-container">
      <h1 style={{ padding: "20px", textAlign: "center" }}>
        🎵 Music - Tollywood Songs
      </h1>
      <div className="videos-grid">
        {music.map((video) => (
          <VideoCard key={video.id.videoId} video={video} />
        ))}
      </div>
    </div>
  );
}

export default Music;
