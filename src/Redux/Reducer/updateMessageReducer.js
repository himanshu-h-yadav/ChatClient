import { toast } from "react-toastify";
import * as types from "../actionTypes";

const initial_state = {};

const updateMessageReducer = (state = initial_state, action) => {
	switch (action.type) {
		case types?.ADD_MESSAGE: {
			toast.success("New message added.");
			if (state.hasOwnProperty(action?.group_id)) {
				return {
					...state,
					[action?.group_id]: {
						...state[action?.group_id],
						count: state[action?.group_id]["count"] + 1,
						last_message: action?.data,
					},
				};
			} else {
				return {
					...state,
					[action?.group_id]: {
						count: 1,
						last_message: action?.data,
					},
				};
			}
		}
		case types?.REMOVE_MESSAGE: {
			toast.warning("Message deleted successfully.");
			if (state.hasOwnProperty(action?.group_id)) {
				return {
					...state,
					[action?.group_id]: {
						...state[action?.group_id],
						count: 0,
					},
				};
			} else {
				return state;
			}
		}
		default: {
			return state;
		}
	}
};

export default updateMessageReducer;
