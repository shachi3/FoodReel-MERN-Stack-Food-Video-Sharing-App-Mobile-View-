import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import BottomNav from "../../components/BottomNav";
import "./Home.css";

export default function Saved() {
  const [savedVideos, setSavedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    axios
      .get("http://localhost:3000/api/food/saved", {
        withCredentials: true,
        signal: controller.signal,
      })
      .then((res) => {
        // defensive parsing: try several common shapes
        const data = res?.data || {};
        const items =
          data.savedItems ?? data.saved ?? data.items ?? data.data ?? [];
        // ensure array
        setSavedVideos(Array.isArray(items) ? items : []);
      })
      .catch((err) => {
        // ignore abort
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED")
          return;
        console.error("Error fetching saved videos:", err);
        setError(err?.message || "Failed to fetch saved items");
      })
      .finally(() => setLoading(false));

    return () => {
      controller.abort();
    };
  }, []);

  // play/pause videos when in view (like Home.jsx)
  useEffect(() => {
    if (!containerRef.current) return;
    const videos = containerRef.current.querySelectorAll("video");
    if (!videos.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            // try to play when visible
            video.play().catch(() => {});
          } else {
            video.pause();
            // optional: reset to start
            video.currentTime = 0;
          }
        });
      },
      { threshold: 0.7 }
    );

    videos.forEach((v) => observer.observe(v));
    return () => observer.disconnect();
  }, [savedVideos]);

  return (
    <div className="reels-page saved-page">
      <div className="reels-container" ref={containerRef}>
        {loading ? (
          <div className="saved-placeholder">
            <h2>Loading saved items…</h2>
          </div>
        ) : error ? (
          <div className="saved-placeholder">
            <h2>Failed to load saved items</h2>
            <p>{error}</p>
            <Link to="/" className="reel-store-link">
              Go to Home
            </Link>
          </div>
        ) : savedVideos.length === 0 ? (
          <div className="saved-placeholder">
            <h2>No Saved Items</h2>
            <p>Save reels or items to see them here.</p>
            <Link to="/" className="reel-store-link">
              Browse
            </Link>
          </div>
        ) : (
          savedVideos.map((item) => {
            const id =
              item?._id ?? item?.id ?? Math.random().toString(36).slice(2);
            return (
              <section className="reel-item" key={id} aria-label={`reel-${id}`}>
                <video
                  className="reel-video"
                  src={item?.video}
                  muted
                  loop={false}
                  playsInline
                  preload="auto"
                  controls={false}
                />
                <div className="reel-overlay">
                  <div className="reel-desc" title={item?.description}>
                    {item?.description}
                  </div>
                  {item?.foodPartner && (
                    <Link
                      to={"/food-partner/" + item.foodPartner}
                      className="reel-store-link"
                    >
                      Visit Store
                    </Link>
                  )}
                </div>
              </section>
            );
          })
        )}
      </div>

      <BottomNav />
    </div>
  );
}
