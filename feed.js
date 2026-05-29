import React from "react";

function Feed() {
  return (
    <div>
      <h1>NexusChat Feed</h1>

      <div className="post">
        <img
          src="https://via.placeholder.com/300"
          alt="post"
        />

        <h3>@rohit</h3>

        <p>Hello NexusChat ??</p>

        <button>Like</button>
        <button>Comment</button>
        <button>Share</button>
      </div>
    </div>
  );
}

export default Feed;