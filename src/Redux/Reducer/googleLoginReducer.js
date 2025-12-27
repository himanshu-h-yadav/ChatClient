import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: false,
	errorMessage: "",
	data: {},
};

const googleLoginReducer = (state = initial_state, action) => {
	switch (action.type) {
		case types.GOOGLE_LOGIN_SUCCESS: {
			toast.success("Google login success.");
			return {
				...state,
				data: action.data.payload,
			};
		}
		case types.GOOGLE_LOGIN_FAILED: {
			toast.error("Google login Failed.");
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
export default googleLoginReducer;
