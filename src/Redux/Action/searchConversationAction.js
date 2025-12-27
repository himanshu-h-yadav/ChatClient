import * as requestMethods from "../requestMethods";
import * as actionTypes from "../actionTypes";
import * as endpoints from "../endpoint";

const searchConversationAction = (data) => (dispath) => {
	requestMethods
		._get(endpoints.SEARCH_CONVERSATION + `display_name=${data}`)
		.then((response) => {
			if (response.status === 200) {
				dispath({
					type: actionTypes?.SEARCH_CONVERSATION_SUCCESS,
					data: response?.data?.payload,
				});
			} else {
				dispath({
					type: actionTypes?.SEARCH_CONVERSATION_FAILURE,
					error: response?.error,
				});
			}
		})
		.catch((error) => {
			dispath({
				type: actionTypes?.SEARCH_CONVERSATION_FAILURE,
				error: error?.message,
			});
		});
};
export default searchConversationAction;
