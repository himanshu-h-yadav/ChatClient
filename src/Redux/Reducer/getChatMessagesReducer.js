import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {
	isError: false,
	errorMessage: "",
	data: [],
};

const getChatMessagesReducer = (state = initial_state, action) => {
	switch (action?.type) {
		case types?.GET_CHAT_MESSAGES_SUCCESS: {
			toast.success("Fetched chat messages successfully.");
			return {
				...state,
				data: action?.data,
			};
		}
		case types?.GET_CHAT_MESSAGES_FAILED: {
			toast.error("Failed to fetch messages.");
			return {
				...state,
				isError: true,
				errorMessage: action?.error,
			};
		}
		case types?.ADD_CHAT_MESSAGES: {
			toast.success("New message Added.");
			return {
				...state,
				data: [...state["data"], action?.data],
			};
		}
		case types?.REMOVE_CHAT_MESSAGE: {
			toast.error("Message deleted successfully.");
			return {
				...state,
				data: state?.data?.filter((item) => item?.id !== action?.data?.id),
			};
		}
		case types?.UPDATE_CHAT_MESSAGE: {
			toast.success("Message updated successfully.");
			return {
				...state,
				data: state?.data?.map((item) => (item?.id === action?.data?.id ? action?.data : item)),
			};
		}
		default:
			return state;
	}
};

export default getChatMessagesReducer;
