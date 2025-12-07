// src/pages/SelfieAttendance.jsx
import React, { useRef, useState, useEffect } from "react";
import api from "../api"; // your axios instance with baseURL
import "./SelfieAttendance.css";

export default function SelfieAttendance() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streaming, setStreaming] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const employee = JSON.parse(localStorage.getItem("employee") || "null");
  const token = localStorage.getItem("employeeToken");

  useEffect(() => {
    if (!employee || !token) {
      // not logged in — redirect
      window.location.href = "/employee/login";
    }
    // cleanup on unmount
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(t => t.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    setStatus("");
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      videoRef.current.srcObject = s;
      await videoRef.current.play();
      setStreaming(true);
    } catch (err) {
      setStatus("Camera error: " + (err.message || err));
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(t => t.stop());
      videoRef.current.srcObject = null;
    }
    setStreaming(false);
  };

  const captureAndSubmit = async () => {
    if (!streaming) return setStatus("Start camera first");
    setLoading(true);
    setStatus("Capturing...");
    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      // set canvas size similar to video (use small size to reduce payload)
      const w = 640;
      const h = Math.round((video.videoHeight / video.videoWidth) * w) || 480;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, w, h);

      // compress a bit by using jpeg and quality 0.7
      const dataUrl = canvas.toDataURL("image/jpeg", 0.7);

      // DEBUG: show small size info
      console.log('image size (chars):', dataUrl.length);

      const payload = { employeeId: employee.employeeId, image: dataUrl };

      // send request with token header
      const res = await api.post("/employee/attendance", payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setStatus(res.data.message || "Attendance marked");
    } catch (err) {
      console.error('attendance post error', err);
      setStatus(err.response?.data?.message || err.message || "Error making attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="selfie-root lp-container">
      <h2>Selfie Attendance</h2>

      <div className="selfie-card">
        <div className="selfie-left">
          <video ref={videoRef} className="selfie-video" playsInline muted />
          <canvas ref={canvasRef} style={{ display: "none" }} />
          <div className="selfie-controls">
            {!streaming ? (
              <button className="btn primary" onClick={startCamera}>Start Camera</button>
            ) : (
              <>
                <button className="btn primary" onClick={captureAndSubmit} disabled={loading}>
                  {loading ? "Marking..." : "Mark Attendance"}
                </button>
                <button className="btn ghost" onClick={stopCamera} style={{ marginLeft: 8 }}>Stop Camera</button>
              </>
            )}
          </div>
        </div>

        <div className="selfie-right">
          <h3>Status</h3>
          <p>{status || "Idle"}</p>

          <h4>Employee</h4>
          <p>{employee ? `${employee.name || ""} (${employee.employeeId})` : "Not logged in"}</p>

          <small className="hint">If marking fails, check console and network request for details.</small>
        </div>
      </div>
    </div>
  );
}
