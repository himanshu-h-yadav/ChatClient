import { combineReducers } from "@reduxjs/toolkit";
import searchUserReducer from "./searchUserReducer";
import getUserGroupReducer from "./getUserGroupReducer";
import loginReducer from "./loginReducer";
import getChatMessagesReducer from "./getChatMessagesReducer";
import getUserDetailsReducer from "./getUserDetailsReducer";
import sendFriendRequestReducer from "./sendFriendRequestReducer";
import getInAppNotificationReducer from "./getInAppNotificationReducer";
import updateInAppNotificationReducer from "./updateInAppNotificationReducer";
import searchFriendReducer from "./searchFriendReducer";
import createGroupReducer from "./createGroupReducer";
import searchConversationReducer from "./searchConversationReducer";
import updateMessageReducer from "./updateMessageReducer";
import draftGroupReducer from "./draftGroupReducer";
import sendFileReducer from "./sendFileReducer";
import callReducer from "./callReducer";
import googleLoginReducer from "./googleLoginReducer";

const rootReducer = combineReducers({
	searchUsers: searchUserReducer,
	getUserGroup: getUserGroupReducer,
	loginData: loginReducer,
	chatMessages: getChatMessagesReducer,
	userDetails: getUserDetailsReducer,
	sendFriendRequest: sendFriendRequestReducer,
	getInAppNotification: getInAppNotificationReducer,
	updateNotification: updateInAppNotificationReducer,
	searchFriend: searchFriendReducer,
	createGroup: createGroupReducer,
	searchConversation: searchConversationReducer,
	messageNotification: updateMessageReducer,
	chatMessages: getChatMessagesReducer,
	draftGroup: draftGroupReducer,
	sendFile: sendFileReducer,
	call: callReducer,
	googleLogin: googleLoginReducer,
});

export default rootReducer;
