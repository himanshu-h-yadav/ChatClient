import { toast } from "react-toastify";
import * as actionTypes from "../actionTypes";

const initial_state = "";

const draftGroupReducer = (state = initial_state, action) => {
	switch (action.type) {
		case actionTypes?.SET_DRAFT: {
			toast.success("Chat added as draft.");
			return action?.data;
		}
		case actionTypes?.REMOVE_DRAFT: {
			toast.warning("Chat removed from draft.");
			return "";
		}
		default:
			return state;
	}
};

export default draftGroupReducer;
