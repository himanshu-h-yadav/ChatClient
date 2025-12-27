const BASE_URL = "http://127.0.0.1:8000";
// const BASE_URL = "https://2rt7h6pt-8000.inc1.devtunnels.ms";

export const SEARCH_USERS = BASE_URL + "/account/search-users/?";
export const GET_USER_GROUP = BASE_URL + "/chat/get-user-groups/?has_chat=True";
export const SEARCH_CONVERSATION = BASE_URL + "/chat/get-user-groups/?";
export const LOGIN_ENDPOINT = BASE_URL + "/account/user-login/";
export const GOOGLE_LOGIN = BASE_URL + "/account/oauth-login/";
export const GET_CHAT_MESSAGES = BASE_URL + "/chat/get-group-messgaes/";
export const GET_USER_DETAILS = BASE_URL + "/account/get-user-details/";
export const SEND_FRIEND_REQUEST = BASE_URL + "/chat/add-friend/";
export const IN_APP_NOTIFICATIONS = BASE_URL + "/chat/get-friend-requests/";
export const UPDATE_IN_APP_NOTIFICATION = BASE_URL + "/chat/update-friend-request/";
export const SEARCH_FRIEND = BASE_URL + "/account/search-users/?is_friend=true&";
export const CREATE_GROUP = BASE_URL + "/chat/create-group/";
export const CONNECT_TO_WEBSOCKET = BASE_URL + "/ws/chat/";
export const SEND_FILE = BASE_URL + "/chat/send-files-to-room/";
