import React, { Component } from "react";

class CommentListItem extends Component {
  render () {
    const {
        snippet: { topLevelComment }
    } = this.props.comment;
  return (
  <div style={{ border: "1px solid black", marginBottom: "10px" }}>
    <img 
       style={{ borderRadius: "50%", width: 30, height: 30 }} 
       src={topLevelComment.snippet.authorProfileImageUrl}
       alt="Author" 
    />
    <p>User:  {topLevelComment.snippet.authorDisplayName}</p>
    <p>Comment: {topLevelComment.snippet.textOriginal}</p>
   </div>
  );
 }
}

export default CommentListItem;