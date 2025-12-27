import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const createGroupAction = (data) => (dispatch) => {
	requestMethod
		._post(endpoints.CREATE_GROUP, data)
		.then((response) => {
			if (response?.status === 200) {
				dispatch({
					type: actions?.CREATE_GROUP_SUCCESS,
					data: response?.data?.response?.payload,
				});
			} else {
				dispatch({
					type: actions?.CREATE_GROUP_FAILED,
					errorMessage: response?.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions?.CREATE_GROUP_FAILED,
				errorMessage: error?.message,
			});
		});
};

export default createGroupAction;
