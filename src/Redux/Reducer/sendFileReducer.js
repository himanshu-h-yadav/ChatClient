import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: false,
	errorMessage: "",
	data: {},
};

const sendFileReducer = (state = initial_state, action) => {
	switch (action?.type) {
		case types?.SEND_FILE_SUCCESS: {
			toast.success("File sent successfully.");
			return {
				...state,
				data: action?.data,
			};
		}
		case types?.SEND_FILE_FAILED: {
			toast.error("File send failed.");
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
export default sendFileReducer;
