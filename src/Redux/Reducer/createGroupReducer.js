import { toast } from "react-toastify";
import * as actionTypes from "../actionTypes";

const initial_state = {
	data: {},
	errorMessage: "",
	isError: false,
};

const createGroupReducer = (state = initial_state, action) => {
	switch (action.type) {
		case actionTypes?.CREATE_GROUP_SUCCESS: {
			toast.success("Group created successfully.");
			return {
				...state,
				isError: false,
				data: action.data,
			};
		}
		case actionTypes?.CREATE_GROUP_FAILED: {
			toast.error("Group creation failed.");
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

export default createGroupReducer;
