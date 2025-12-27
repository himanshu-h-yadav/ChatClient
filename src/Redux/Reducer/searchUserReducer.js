import { toast } from "react-toastify";
import * as actionTypes from "../actionTypes";

const initial_state = {
	data: [],
	errorMessage: "",
	isError: false,
};

const searchUserReducer = (state = initial_state, action) => {
	switch (action.type) {
		case actionTypes?.SEARCH_USERS_SUCCESS: {
			toast.success("Search user success.");
			return {
				...state,
				isError: false,
				data: action.data,
			};
		}
		case actionTypes?.SEARCH_USERS_FAILURE: {
			toast.error("Seach user failed.");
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

export default searchUserReducer;
