import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const googleLoginAction = (data) => (dispatch) => {
    console.log("first")
	requestMethod
		._post(endpoints.GOOGLE_LOGIN, data)
		.then((response) => {
			if (response.status === 200) {
				dispatch({
					type: actions.GOOGLE_LOGIN_SUCCESS,
					data: response.data.response,
				});
			} else {
				dispatch({
					type: actions.GOOGLE_LOGIN_FAILED,
					errorMessage: response.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions.GOOGLE_LOGIN_FAILED,
				errorMessage: error.message,
			});
		});
};

export default googleLoginAction;
