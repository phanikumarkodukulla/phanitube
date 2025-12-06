import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchVideos } from "../utils/youtubeApi";
import VideoCard from "../components/VideoCard";
import "../css/videocard.css";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSearchResults = async () => {
      if (!query) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await searchVideos(query, 30);
        setVideos(data);
        setError(null);
      } catch (error) {
        console.error("Error fetching search results:", error);
        setError("Failed to load search results");
      } finally {
        setLoading(false);
      }
    };

    loadSearchResults();
  }, [query]);

  if (!query) {
    return (
      <div className="videos-container">
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <h2>Enter a search query to find videos</h2>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Loading search results...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="videos-container">
      <div style={{ padding: "20px 40px" }}>
        <h2 style={{ marginBottom: "20px" }}>
          Search Results for "{query}" ({videos.length} videos)
        </h2>
      </div>
      <div className="videos-grid">
        {videos.length > 0 ? (
          videos.map((video) => (
            <VideoCard key={video.id.videoId} video={video} />
          ))
        ) : (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "40px",
            }}
          >
            <h3>No videos found for "{query}"</h3>
            <p>Try different keywords or check your spelling</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
