import React from 'react';

const FooterVideo = () => {
  return (
    <footer className="footer-video-section" id="footer-video">
      <div className="footer-video-container">
        <video
          src="/footer-video.webm"
          autoPlay
          loop
          muted
          playsInline
          className="footer-video-player"
          preload="auto"
        />
      </div>
    </footer>
  );
};

export default FooterVideo;
