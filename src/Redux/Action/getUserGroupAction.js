import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const getUserGroupAction = () => (dispatch) => {
	requestMethod
		._get(endpoints.GET_USER_GROUP)
		.then((response) => {
			if (response.status === 200) {
				dispatch({
					type: actions.GET_USER_GROUP_SUCCESS,
					data: response.data,
				});
			} else {
				dispatch({
					type: actions.GET_USER_GROUP_FAILED,
					error: response.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions.GET_USER_GROUP_FAILED,
				error: error.message,
			});
		});
};

export const addUserGroupAction = (data) => (dispatch) => {
	dispatch({
		type: actions?.ADD_USER_GROUP,
		data: data,
	});
};

export default getUserGroupAction;
