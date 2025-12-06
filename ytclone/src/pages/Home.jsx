import React, { useState, useEffect } from "react";
import {
  fetchPopularVideos,
  fetchVideosByCategory,
  searchVideos,
} from "../utils/youtubeApi";
import VideoCard from "../components/VideoCard";
import "../css/videocard.css";

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState("all");

  // YouTube category IDs
  const topics = [
    { id: "all", name: "All", categoryId: null },
    { id: "music", name: "Music", categoryId: "10" },
    { id: "gaming", name: "Gaming", categoryId: "20" },
    { id: "sports", name: "Sports", categoryId: "17" },
    { id: "entertainment", name: "Entertainment", categoryId: "24" },
    { id: "news", name: "News", categoryId: "25" },
    { id: "education", name: "Education", categoryId: "27" },
    { id: "science", name: "Science & Tech", categoryId: "28" },
    { id: "comedy", name: "Comedy", categoryId: "23" },
    { id: "movies", name: "Movies", categoryId: "30" },
    { id: "autos", name: "Autos", categoryId: "2" },
  ];

  useEffect(() => {
    const loadVideos = async () => {
      try {
        setLoading(true);
        let data;

        if (selectedTopic === "all") {
          data = await fetchPopularVideos(50);
        } else {
          const topic = topics.find((t) => t.id === selectedTopic);
          data = await fetchVideosByCategory(topic.categoryId, 50);
        }

        setVideos(data);
        setError(null);
      } catch (err) {
        setError("Failed to load videos. Please check your API key.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, [selectedTopic]);

  const handleTopicChange = (topicId) => {
    setSelectedTopic(topicId);
  };

  if (loading) {
    return <div className="loading">Loading videos...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="videos-container">
      <div className="topics-filter">
        {topics.map((topic) => (
          <button
            key={topic.id}
            className={`topic-btn ${
              selectedTopic === topic.id ? "active" : ""
            }`}
            onClick={() => handleTopicChange(topic.id)}
          >
            {topic.name}
          </button>
        ))}
      </div>
      <div className="videos-grid">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

export default Home;
