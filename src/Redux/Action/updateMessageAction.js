import * as types from "../actionTypes";

export const addMessageAction = (data) => (dispatch) => {
	dispatch({
		type: types?.ADD_MESSAGE,
		group_id: data["room_id"],
		data: data,
	});
};

export const removeMessageAction = (data) => (dispatch) => {
	dispatch({
		type: types?.REMOVE_MESSAGE,
		group_id: data["room_id"],
	});
};
