import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const getInAppNotificationAction = () => (dispatch) => {
	requestMethod
		._get(endpoints.IN_APP_NOTIFICATIONS)
		.then((response) => {
			if (response.status === 200) {
				dispatch({
					type: actions.GET_IN_APP_NOTIFICATION_SUCCESS,
					data: response.data.payload,
				});
			} else {
				dispatch({
					type: actions.GET_IN_APP_NOTIFICATION_FAILED,
					error: response.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions.GET_IN_APP_NOTIFICATION_FAILED,
				error: error.message,
			});
		});
};

export default getInAppNotificationAction;
