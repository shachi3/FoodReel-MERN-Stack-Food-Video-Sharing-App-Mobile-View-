import React, { useState, useRef, useEffect } from "react";
import "../../assets/theme.css";
import "./CreateFood.css";
import axios from "axios";

const CreateFood = () => {
  const [previewSrc, setPreviewSrc] = useState(null);
  const [previewName, setPreviewName] = useState("");
  const [previewSize, setPreviewSize] = useState(0);
  const [videoFile, setVideoFile] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const prevUrlRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) {
        URL.revokeObjectURL(prevUrlRef.current);
      }
    };
  }, []);

  const formatBytes = (bytes) => {
    if (!bytes) return "";
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
  };

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
      prevUrlRef.current = null;
      setPreviewSrc(null);
      setPreviewName("");
      setPreviewSize(0);
      setVideoFile(null);
      return;
    }

    // revoke previous url
    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
    }

    const url = URL.createObjectURL(file);
    prevUrlRef.current = url;
    setPreviewSrc(url);
    setPreviewName(file.name);
    setPreviewSize(file.size);
    setVideoFile(file);
  };

  const handleRemove = () => {
    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
      prevUrlRef.current = null;
    }
    setPreviewSrc(null);
    setPreviewName("");
    setPreviewSize(0);
    setVideoFile(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const resetForm = () => {
    handleRemove();
    setName("");
    setDescription("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!videoFile) {
      // minimal UI feedback
      alert("Please choose a video before creating the item.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("video", videoFile);
      formData.append("name", name);
      formData.append("description", description);

      const response = await axios.post(
        "http://localhost:3000/api/food",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log("Food item created:", response.data);
      // simple success UX: reset form
      resetForm();
      setName("");
      setDescription("");
      // optional: show success toast/alert
      alert("Food item created.");
    } catch (err) {
      console.error(err);
      alert("Failed to create item. See console for details.");
    }
  };

  return (
    <main className="create-food-page" aria-label="Create Food">
      <section
        className="form-card"
        role="region"
        aria-labelledby="create-food-heading"
      >
        <h1 id="create-food-heading" className="form-title">
          Add Food Item
        </h1>

        <form className="food-form" onSubmit={handleSubmit}>
          <label className="field" htmlFor="video">
            <span className="field-label">Video</span>

            <div className="video-input-wrap">
              <input
                id="video"
                name="video"
                type="file"
                accept="video/*"
                className="native-file"
                aria-label="Upload video"
                ref={fileRef}
                onChange={handleVideoChange}
              />

              <div className="video-controls">
                <label htmlFor="video" className="video-cta" aria-hidden="true">
                  <svg
                    className="upload-icon"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3v10"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 11l4-4 4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="video-cta-text">
                    {previewSrc ? "Change video" : "Choose video"}
                  </span>
                </label>

                <div className="video-hint">
                  <span className="hint-line">MP4 / WEBM · up to 50MB</span>
                </div>
              </div>

              <div className="video-preview" aria-hidden="true">
                {previewSrc ? (
                  <>
                    <div className="preview-media">
                      <video
                        src={previewSrc}
                        className="preview-video"
                        controls
                        preload="metadata"
                      />
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={handleRemove}
                        aria-label="Remove selected video"
                      >
                        ×
                      </button>
                      <div className="preview-play-overlay" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          width="28"
                          height="28"
                          fill="none"
                        >
                          <path
                            d="M8 5v14l11-7L8 5z"
                            fill="rgba(255,255,255,0.86)"
                          ></path>
                        </svg>
                      </div>
                    </div>

                    <div className="preview-meta">
                      <div className="preview-name" title={previewName}>
                        {previewName}
                      </div>
                      <div className="preview-size">
                        {formatBytes(previewSize)}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="preview-placeholder">No video selected</div>
                )}
              </div>
            </div>
          </label>

          <label className="field" htmlFor="name">
            <span className="field-label">Name</span>
            <input
              id="name"
              name="name"
              type="text"
              className="input"
              placeholder="e.g. Classic Chicken Biryani"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field" htmlFor="description">
            <span className="field-label">Description</span>
            <textarea
              id="description"
              name="description"
              className="textarea"
              rows={4}
              placeholder="Short description (max 2 lines visible)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </label>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Item
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default CreateFood;
