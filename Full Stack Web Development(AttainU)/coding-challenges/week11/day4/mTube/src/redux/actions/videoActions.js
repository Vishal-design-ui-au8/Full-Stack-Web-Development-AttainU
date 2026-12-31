import { SET_VIDEOS, TOGGLE_VIDEO_FETCHING_STATE } from "../actionTypes";
import axios from "axios";
import config from "../config";

export const fetchTrendingVideos = () => async dispatch => {
  try {
    dispatch({ type: TOGGLE_VIDEO_FETCHING_STATE });
    const { data } = await axios(
      `${config.BASE_URL}/videos?part=snippet&key=${
        config.API_KEY
      }&chart=mostPopular&maxResults=10`
    );
    console.log(data);
    dispatch({ type: SET_VIDEOS, payload: data });
  } catch (err) {
    console.error(err);
  } finally {
    dispatch({ type: TOGGLE_VIDEO_FETCHING_STATE });
  }
};
