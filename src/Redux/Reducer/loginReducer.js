import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: false,
	errorMessage: "",
	data: {},
};

const loginReducer = (state = initial_state, action) => {
	switch (action.type) {
		case types.LOGIN_SUCEESS: {
			toast.success("Login success.");
			return {
				...state,
				data: action.data.payload,
			};
		}
		case types.LOGIN_FAILED: {
			toast.error("Login Failed.");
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
export default loginReducer;
