import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: false,
	errorMessage: "",
	data: {},
};

const sendFriendRequestReducer = (state = initial_state, action) => {
	switch (action?.type) {
		case types?.SEND_FRIEND_REQUEST_SUCCESS: {
			toast.success("Friend request sent successfully.");
			return {
				...state,
				data: action?.data,
			};
		}
		case types?.SEND_FRIEND_REQUEST_FAILED: {
			toast.error("Friend request failed.");
			return {
				...state,
				isError: true,
				errorMessage: action?.errorMessage,
			};
		}
		default:
			return state;
	}
};
export default sendFriendRequestReducer;
