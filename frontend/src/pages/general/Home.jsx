import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Home.css";
import BottomNav from "../../components/BottomNav";

export default function Home() {
  const [videos, setVideos] = useState([]);
  const containerRef = useRef(null);

  // Fetch videos once and merge saved-state
  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        // fetch feed and saved list in parallel
        const [feedRes, savedRes] = await Promise.all([
          axios.get("http://localhost:3000/api/food/", {
            withCredentials: true,
          }),
          axios
            .get("http://localhost:3000/api/food/saved", {
              withCredentials: true,
            })
            .catch(() => ({ data: {} })),
        ]);

        if (cancelled) return;

        const items = feedRes?.data?.foodItems ?? [];
        // saved endpoint might return savedItems, saved, items, etc.
        const savedList =
          savedRes?.data?.savedItems ??
          savedRes?.data?.saved ??
          savedRes?.data?.items ??
          [];

        // create a set of saved ids for quick lookup
        const savedIds = new Set(
          (Array.isArray(savedList) ? savedList : [])
            .map((s) => s?._id ?? s?.id ?? s)
            .filter(Boolean)
        );

        setVideos(
          Array.isArray(items)
            ? items.map((it) => ({
                ...it,
                saved: Boolean(it.saved) || savedIds.has(it._id || it.id),
              }))
            : []
        );
      } catch (err) {
        if (!cancelled) console.error(err);
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Handle play/pause when in view
  useEffect(() => {
    if (!containerRef.current) return;
    const videoElements = containerRef.current.querySelectorAll("video");
    if (!videoElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            // Play when visible
            video.currentTime = 0; // Always start from beginning
            video.play().catch(() => {});
          } else {
            // Pause and reset when out of view
            video.pause();
            video.currentTime = 0;
          }
        });
      },
      { threshold: 0.7 } // Play when 70% visible
    );

    videoElements.forEach((v) => observer.observe(v));

    return () => observer.disconnect();
  }, [videos]);

  async function likevideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/like",
        { foodId: item._id },
        { withCredentials: true }
      );

      const { liked, likeCount } = response.data;

      setVideos((prev) =>
        prev.map((v) => (v._id === item._id ? { ...v, likeCount, liked } : v))
      );
    } catch (err) {
      console.error("Error liking video", err);
    }
  }

  async function saveVideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: item._id },
        { withCredentials: true }
      );

      // server should return current saved state; coerce to boolean
      const savedFlag = Boolean(
        response?.data?.saved ??
          response?.data?.isSaved ??
          response?.data?.savedNow
      );

      setVideos((prev) =>
        prev.map((v) => (v._id === item._id ? { ...v, saved: savedFlag } : v))
      );
    } catch (err) {
      console.error("Error saving video", err);
    }
  }

  return (
    <div className="reels-page">
      <div className="reels-container" ref={containerRef}>
        {videos.map((item) => (
          <section
            className="reel-item"
            key={item._id}
            aria-label={`reel-${item._id}`}
          >
            <video
              className="reel-video"
              src={item.video}
              muted
              loop={false}
              playsInline
              preload="auto"
              controls={false}
            />

            {/* Right-side action column: likes, save, comments */}
            <div className="reel-actions" aria-hidden={false}>
              <button
                onClick={() => likevideo(item)}
                className={`action-btn ${item.liked ? "liked" : ""}`}
                aria-label="like"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  className="heart-icon"
                  fill={item.liked ? "red" : "none"}
                  stroke="#fff"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"></path>
                </svg>
                <div className="action-count">{item.likeCount || 0}</div>
              </button>

              <button
                onClick={() => saveVideo(item)}
                className={`action-btn ${item.saved ? "saved" : ""}`}
                aria-label="save"
                aria-pressed={Boolean(item.saved)}
                title={item.saved ? "Saved" : "Save"}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  // fill toggles depending on saved boolean
                  fill={Boolean(item.saved) ? "#fff" : "none"}
                  stroke="#fff"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>

              <button className="action-btn" aria-label="comments">
                {/* message-circle SVG */}
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                <div className="action-count">
                  {item.commentsCount || item.comments?.length || 0}
                </div>
              </button>
            </div>

            {/* Bottom-left overlay: description and store link */}
            <div className="reel-overlay">
              <div className="reel-desc" title={item.description}>
                {item.description}
              </div>
              <Link
                to={"/food-partner/" + item.foodPartner}
                className="reel-store-link"
              >
                Visit Store
              </Link>
            </div>
          </section>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
