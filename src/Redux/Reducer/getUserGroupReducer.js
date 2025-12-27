import { toast } from "react-toastify";
import * as types from "../actionTypes";
import { act } from "react";

const initial_state = {
	isError: true,
	errorMessage: "",
	data: [],
};

const getUserGroupReducer = (state = initial_state, action) => {
	switch (action.type) {
		case types.GET_USER_GROUP_SUCCESS: {
			toast.success("User groups fetched successfully.");
			return {
				...state,
				isError: false,
				data: action.data.payload,
			};
		}
		case types.GET_USER_GROUP_FAILED: {
			toast.error("Failed to fetch user groups.");
			return {
				...state,
				isError: true,
				errorMessage: action.error,
			};
		}
		case types?.ADD_USER_GROUP: {
			toast.success("New group added in sidebar.");
			return {
				...state,
				data: [...state["data"], action?.data],
			};
		}
		default:
			return state;
	}
};

export default getUserGroupReducer;
