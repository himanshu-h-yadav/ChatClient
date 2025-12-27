import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const getUserDetailsAction = () => (dispatch) => {
	requestMethod
		._get(endpoints.GET_USER_DETAILS)
		.then((response) => {
			if (response.status === 200) {
				dispatch({
					type: actions.GET_USER_DETAILS_SUCCESS,
					data: response.data.payload,
				});
			} else {
				dispatch({
					type: actions.GET_USER_DETAILS_FAILED,
					error: response.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions.GET_USER_DETAILS_FAILED,
				error: error.message,
			});
		});
};

export default getUserDetailsAction;
