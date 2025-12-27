import * as requestMethods from "../requestMethods";
import * as actionTypes from "../actionTypes";
import * as endpoints from "../endpoint";

const updateInAppNotificationAction = (data, id) => (dispath) => {
	requestMethods
		._put(endpoints.UPDATE_IN_APP_NOTIFICATION + `${id}/`, data)
		.then((response) => {
			if (response.status === 202) {
				dispath({
					type: actionTypes?.UPDATE_IN_APP_NOTIFICATION_SUCCESS,
					data: response?.data?.payload,
				});
			} else {
				dispath({
					type: actionTypes?.UPDATE_IN_APP_NOTIFICATION_FAILED,
					error: response?.error,
				});
			}
		})
		.catch((error) => {
			dispath({
				type: actionTypes?.UPDATE_IN_APP_NOTIFICATION_FAILED,
				error: error?.message,
			});
		});
};
export default updateInAppNotificationAction;
