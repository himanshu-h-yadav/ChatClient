import * as actions from "../actionTypes";

export const updateOnCall = (data) => (dispatch) => {
	dispatch({
		type: actions?.UPDATE_ON_CALL,
		data: data,
	});
};

export const updateIncomingCall = (data) => (dispatch) => {
	dispatch({
		type: actions?.UPDATE_INCOMING_CALL,
		data: data,
	});
};
