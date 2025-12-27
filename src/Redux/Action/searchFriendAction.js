import * as requestMethods from "../requestMethods";
import * as actionTypes from "../actionTypes";
import * as endpoints from "../endpoint";

const searchFriendAction = (data) => (dispath) => {
	requestMethods
		._get(endpoints.SEARCH_FRIEND + `name=${data}`)
		.then((response) => {
			if (response.status === 200) {
				dispath({
					type: actionTypes?.SEARCH_FRIEND_SUCCESS,
					data: response?.data?.payload,
				});
			} else {
				dispath({
					type: actionTypes?.SEARCH_FRIEND_FAILURE,
					error: response?.error,
				});
			}
		})
		.catch((error) => {
			dispath({
				type: actionTypes?.SEARCH_FRIEND_FAILURE,
				error: error?.message,
			});
		});
};
export default searchFriendAction;
