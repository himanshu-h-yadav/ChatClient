import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: true,
	errorMessage: "",
	data: [],
};

const getInAppNotificationReducer = (state = initial_state, action) => {
	switch (action.type) {
		case types.GET_IN_APP_NOTIFICATION_SUCCESS: {
			toast.success("Notification fetched successfully.");
			return {
				...state,
				isError: false,
				data: action.data,
			};
		}
		case types.GET_IN_APP_NOTIFICATION_FAILED: {
			toast.error("Failed to fetch notification.");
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

export default getInAppNotificationReducer;
