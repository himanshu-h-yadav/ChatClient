import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const sendFileAction = (room_id, data) => (dispatch) => {
	requestMethod
		._post_file(endpoints.SEND_FILE + `${room_id}/`, data)
		.then((response) => {
			if (response?.status === 201) {
				dispatch({
					type: actions?.SEND_FILE_SUCCESS,
					data: response?.data?.response,
				});
			} else {
				dispatch({
					type: actions?.SEND_FILE_FAILED,
					errorMessage: response?.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions?.SEND_FILE_FAILED,
				errorMessage: error?.message,
			});
		});
};

export default sendFileAction;
