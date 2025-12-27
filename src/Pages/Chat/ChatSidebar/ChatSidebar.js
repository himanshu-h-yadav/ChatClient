import React, { useEffect, useState } from "react";
import ChatSidebarRender from "./ChatSidebarRender";
import { useDispatch, useSelector } from "react-redux";
import getUserGroupAction from "../../../Redux/Action/getUserGroupAction";
import { useNavigate } from "react-router-dom";
import searchConversationAction from "../../../Redux/Action/searchConversationAction";
import useDebouncer from "../../../CustomHooks/useDebouncer";
import { setDraftGroupAction } from "../../../Redux/Action/draftGroupAction";

const ChatSidebar = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { getUserGroup, searchConversation, messageNotification, draftGroup } = useSelector((state) => state);
	const [selected, setSelected] = useState("");

	const [searchTerm, setSearchTerm] = useState("");
	const debounceSearchTerm = useDebouncer(searchTerm, 1000);

	useEffect(() => {
		if (debounceSearchTerm) {
			dispatch(searchConversationAction(debounceSearchTerm));
		} else {
			dispatch(getUserGroupAction());
		}
	}, [debounceSearchTerm]);

	const clickHandler = (group) => {
		setSelected(group);
		if (debounceSearchTerm) {
			if (!getUserGroup?.data?.some((item) => item?.group_id === group?.group_id)) {
				dispatch(setDraftGroupAction(group));
			}
		}
		navigate(`/chat/${group?.group_id}`);
	};

	const changeHandler = (event) => {
		setSearchTerm(event.target.value);
	};

	return (
		<ChatSidebarRender
			searchTerm={searchTerm}
			clickHandler={clickHandler}
			groups={debounceSearchTerm ? searchConversation?.data : getUserGroup?.data}
			changeHandler={changeHandler}
			draft={draftGroup}
			selected={selected}
			messageNotification={messageNotification}
		/>
	);
};

export default ChatSidebar;
