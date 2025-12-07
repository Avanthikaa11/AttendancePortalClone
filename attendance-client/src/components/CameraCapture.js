// src/components/CameraCapture.jsx
import React, { useEffect, useRef, useState } from 'react';
import './CameraCapture.css';

export default function CameraCapture({ onCancel, onCapture, facingMode = 'user' }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);
  const [error, setError] = useState(null);
  const [taking, setTaking] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function start() {
      setError(null);
      try {
        const constraints = {
          video: { facingMode }, // 'user' for front, 'environment' for back camera on phones
          audio: false
        };
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        if (!mounted) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (err) {
        console.error('Camera error', err);
        setError('Unable to access camera. Allow camera permissions and close other apps using the camera.');
      }
    }
    start();

    return () => {
      mounted = false;
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, [facingMode]);

  const takePhoto = () => {
    if (!videoRef.current) return;
    setTaking(true);

    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // compress to jpeg at quality 0.7
    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);

    // stop camera
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    setTaking(false);
    onCapture(dataUrl);
  };

  const handleCancel = () => {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    onCancel();
  };

  return (
    <div className="camera-modal" role="dialog" aria-modal="true">
      <div className="camera-card">
        <h3>Take a photo</h3>

        {error ? (
          <div className="camera-error">{error}</div>
        ) : (
          <div className="camera-view">
            <video ref={videoRef} playsInline muted className="camera-video" />
            <canvas ref={canvasRef} style={{ display: 'none' }} />
          </div>
        )}

        <div className="camera-controls">
          <button className="btn" onClick={takePhoto} disabled={!!error || taking}>
            {taking ? 'Capturing...' : 'Capture'}
          </button>
          <button className="btn ghost" onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
