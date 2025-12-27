import * as requestMethod from "../requestMethods";
import * as endpoints from "../endpoint";
import * as actions from "../actionTypes";

const getChatMessagesAction = (data) => (dispatch) => {
	requestMethod
		._get(endpoints.GET_CHAT_MESSAGES + `${data}/`)
		.then((response) => {
			if (response.status === 200) {
				dispatch({
					type: actions?.GET_CHAT_MESSAGES_SUCCESS,
					data: response?.data?.payload,
				});
			} else {
				dispatch({
					type: actions?.GET_CHAT_MESSAGES_FAILED,
					error: response?.error,
				});
			}
		})
		.catch((error) => {
			dispatch({
				type: actions?.GET_CHAT_MESSAGES_FAILED,
				error: error?.message,
			});
		});
};
export const addChatMessage = (data) => (dispatch) => {
	dispatch({
		type: actions?.ADD_CHAT_MESSAGES,
		data: data,
	});
};

export const removeChatMessage = (data) => (dispatch) => {
	dispatch({
		type: actions?.REMOVE_CHAT_MESSAGE,
		data: data,
	});
};
export const updateChatMessage = (data) => (dispatch) => {
	dispatch({
		type: actions?.UPDATE_CHAT_MESSAGE,
		data: data,
	});
};

export default getChatMessagesAction;
