import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: false,
	errorMessage: "",
	data: {},
};

const updateInAppNotificationReducer = (state = initial_state, action) => {
	switch (action.type) {
		case types.UPDATE_IN_APP_NOTIFICATION_SUCCESS: {
			toast.success("IN app notification upadted.");
			return {
				...state,
				data: action.data.payload,
			};
		}
		case types.UPDATE_IN_APP_NOTIFICATION_FAILED: {
			toast.error("In app notification upadte failed.");
			return {
				...state,
				isError: true,
				errorMessage: action.errorMessage,
			};
		}
		default:
			return state;
	}
};
export default updateInAppNotificationReducer;
