import { toast } from "react-toastify";
import * as actionTypes from "../actionTypes";

const initial_state = {
	data: [],
	errorMessage: "",
	isError: false,
};

const searchFriendReducer = (state = initial_state, action) => {
	switch (action.type) {
		case actionTypes?.SEARCH_FRIEND_SUCCESS: {
			toast.success("Seach friend success.");
			return {
				...state,
				isError: false,
				data: action.data,
			};
		}
		case actionTypes?.SEARCH_FRIEND_FAILURE: {
			toast.error("Seach friend failed.");
			return {
				...state,
				isError: true,
				errorMessage: action.error,
			};
		}
		default:
			return state;
	}
};

export default searchFriendReducer;
