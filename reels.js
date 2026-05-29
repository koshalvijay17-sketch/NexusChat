import React from "react";

function Reels() {
  return (
    <div>
      <h1>Reels</h1>

      <video
        width="300"
        controls
        autoPlay
        loop
      >
        <source
          src="sample.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  );
}

export default Reels;