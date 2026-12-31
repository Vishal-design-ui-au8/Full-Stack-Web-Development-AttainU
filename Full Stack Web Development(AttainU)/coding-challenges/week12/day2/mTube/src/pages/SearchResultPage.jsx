import React, { Component } from "react";
import { connect } from "react-redux";
import { fetchSearchVideos } from "../redux/actions/videoActions";
import Videos from "../components/Videos";

class SearchResultPage extends Component {
  componentDidMount() {
    const searchQuery = this.props.match.params.searchQuery;
    console.log("I am getting mounted");
    this.props.fetchSearchVideos(searchQuery);
  }

  componentDidUpdate(prevProps) {
    const prevSearchQuery = prevProps.match.params.searchQuery
    const newSearchQuery = this.props.match.params.searchQuery
    if (prevSearchQuery === newSearchQuery) {
      console.log('Do not update');
    } else {
      this.props.fetchSearchVideos(newSearchQuery);
    } 
    //   {
    //     match: {
    //       params: { searchQuery} 
   //     }
   //   }
   //   if (searchQuery !== this.props.match.params.searchQuery) {
   //     const searchQuery = this.props.match.params.searchQuery;
   //     this.props.fetchSearchVideos(searchQuery);
   //   }
 }

  render() {
    return this.props.videos ? (
      <Videos videos={this.props.videos.items} mode="search" />
    ) : (
      <h1>Loading</h1>  
    );
  }
}


const mapStateToProps = storeState => {
  return {
    videos: storeState.videoState.videos
  };
};

export default connect(mapStateToProps, { fetchSearchVideos })(SearchResultPage);