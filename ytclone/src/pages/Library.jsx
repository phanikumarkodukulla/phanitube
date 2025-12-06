import { useEffect, useState } from "react";
import { searchVideos } from "../utils/youtubeApi";
import VideoCard from "../components/VideoCard";
import "../css/videocard.css";
function Library() {
  const [library, setLibrary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const topic = "programming crash course";

  useEffect(() => {
    const loadLibrary = async () => {
      try {
        setLoading(true);
        const data = await searchVideos(topic, 50);
        setLibrary(data);
        setError(null);
      } catch (error) {
        console.error("Error fetching music videos:", error);
        setError("Failed to load music videos");
      } finally {
        setLoading(false);
      }
    };
    loadLibrary();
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
        {library.map((video) => (
          <VideoCard key={video.id.videoId} video={video} />
        ))}
      </div>
    </div>
  );
}

export default Library;
