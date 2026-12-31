import React from "react";
import VideoListItem from "../components/VideoListItem";
import { CardDeck } from "reactstrap";

const Videos = ({ videos }) => {
  return (
    <CardDeck>
      {videos.map(video => (
        <VideoListItem key={video.id} video={video} />
      ))}
    </CardDeck>
  );
};

export default Videos;
