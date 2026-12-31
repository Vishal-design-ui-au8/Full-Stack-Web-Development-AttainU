import React from "react";
import {
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardSubtitle,
  CardText
} from "reactstrap";

const limitDescriptionContent = (description, letterCount) => {
  return description.length <= letterCount
    ? description
    : `${description.slice(0, letterCount)}...`;
};

const VideoListItem = ({ video }) => {
  return (
    <Card style={{ flexBasis: "150px" }}>
      <CardImg
        top
        width="100%"
        src={video.snippet.thumbnails.default.url}
        alt="Video thumbnail"
      />
      <CardBody>
        <CardTitle>{video.snippet.title}</CardTitle>
        <CardSubtitle>Channel: {video.snippet.channelTitle}</CardSubtitle>
        <CardText>
          ${limitDescriptionContent(video.snippet.description, 100)};
        </CardText>
      </CardBody>
    </Card>
  );
};
export default VideoListItem;
