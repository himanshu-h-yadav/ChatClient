import { toast } from "react-toastify";
import * as actionTypes from "../actionTypes";

const initial_state = {
	data: [],
	errorMessage: "",
	isError: false,
};

const searchConversationReducer = (state = initial_state, action) => {
	switch (action.type) {
		case actionTypes?.SEARCH_CONVERSATION_SUCCESS: {
			toast.success("Successfully searched conversation.");
			return {
				...state,
				isError: false,
				data: action.data,
			};
		}
		case actionTypes?.SEARCH_CONVERSATION_FAILURE: {
			toast.error("Seach conversation Failed.");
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

export default searchConversationReducer;
