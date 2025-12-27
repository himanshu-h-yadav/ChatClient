import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const sendFriendRequestAction = (data) => (dispatch) => {
	requestMethod
		._post(endpoints.SEND_FRIEND_REQUEST, data)
		.then((response) => {
			if (response?.status === 201) {
				dispatch({
					type: actions?.SEND_FRIEND_REQUEST_SUCCESS,
					data: response?.data?.response?.payload,
				});
			} else {
				dispatch({
					type: actions?.SEND_FRIEND_REQUEST_FAILED,
					errorMessage: response?.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions?.SEND_FRIEND_REQUEST_FAILED,
				errorMessage: error?.message,
			});
		});
};

export default sendFriendRequestAction;
