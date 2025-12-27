import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: true,
	errorMessage: "",
	data: {},
	isAuthenticated: false,
};

const getUserDetailsReducer = (state = initial_state, action) => {
	switch (action.type) {
		case types.GET_USER_DETAILS_SUCCESS: {
			toast.success("Get User Details Success.");
			return {
				...state,
				isError: false,
				data: action.data,
				isAuthenticated: true,
			};
		}
		case types.GET_USER_DETAILS_FAILED: {
			toast.error("Unable to fetch user details.");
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

export default getUserDetailsReducer;
