import * as actions from "../actionTypes";

export const setDraftGroupAction = (data) => (dispatch) => {
	dispatch({
		type: actions?.SET_DRAFT,
		data: data,
	});
};

export const removeDraftGroupAction = () => (dispatch) => {
	dispatch({
		type: actions?.REMOVE_DRAFT,
	});
};
