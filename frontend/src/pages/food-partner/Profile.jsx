import React from "react";
import "../../assets/theme.css";
import "./Profile.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    console.log("Fetching profile for ID:", id);
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        console.log(response.data.foodPartner);
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems || []);
      })
      .catch((error) => {
        console.error("Error fetching profile data:", error);
      });
  }, [id]);
  return (
    <main className="profile-page" aria-label="Food Partner Profile">
      <header className="profile-header">
        <img
          className="avatar"
          src="https://plus.unsplash.com/premium_photo-1760612413460-7036da219a0a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDMzfFM0TUtMQXNCQjc0fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600"
          alt="fp-dp"
        />

        <div className="header-right">
          <div className="pill business">{profile?.name}</div>
          <div className="pill address">123 Main Street, City</div>
        </div>
      </header>

      <section className="stats-row" aria-label="statistics">
        <div className="stat">
          <div className="stat-label">total meals</div>
          <div className="stat-value">{profile?.totalMeals}</div>
        </div>

        <div className="divider-vertical" aria-hidden="true" />

        <div className="stat">
          <div className="stat-label">customer serve</div>
          <div className="stat-value">{profile?.customersServed}</div>
        </div>
      </section>

      <hr className="section-sep" />

      <section className="video-grid" aria-label="videos">
        {videos.map((v) => (
          <article
            className="video-tile"
            key={v._id}
            aria-label={`video-tile-${v + 1}`}
          >
            <div className="video-thumb">
              <video
                style={{ objectFit: "cover", width: 100, height: 100 }}
                src={v.video}
                muted
              ></video>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Profile;
