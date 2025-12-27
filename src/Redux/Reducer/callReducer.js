import { toast } from "react-toastify";
import * as actionTypes from "../actionTypes";
import { act } from "react";

const initial_state = {
	isOnCall: false,
	incomingCall: false,
	incomingCallData: {},
};

const callReducer = (state = initial_state, action) => {
	switch (action?.type) {
		case actionTypes?.UPDATE_ON_CALL: {
			return {
				...state,
				isOnCall: action?.data,
			};
		}
		case actionTypes?.UPDATE_INCOMING_CALL: {
			return {
				...state,
				incomingCall: action?.data?.incomingCall,
				incomingCallData: action?.data?.incomingCallData,
			};
		}
		default:
			return state;
	}
};

export default callReducer;
