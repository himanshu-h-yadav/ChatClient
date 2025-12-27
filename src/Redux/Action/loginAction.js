import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const loginAction = (data) => (dispatch) => {
	requestMethod
		._post(endpoints.LOGIN_ENDPOINT, data)
		.then((response) => {
			if (response.status === 200) {
				dispatch({
					type: actions.LOGIN_SUCEESS,
					data: response.data.response,
				});
			} else {
				dispatch({
					type: actions.LOGIN_FAILED,
					errorMessage: response.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions.LOGIN_FAILED,
				errorMessage: error.message,
			});
		});
};

export default loginAction;
