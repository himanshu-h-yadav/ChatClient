import React, { useEffect, useState } from "react";
import AddFriendRender from "./AddFriendRender";
import useDebouncer from "../../CustomHooks/useDebouncer";
import { useDispatch, useSelector } from "react-redux";
import searchUserAction from "../../Redux/Action/searchUserAction";
import sendFriendRequestAction from "../../Redux/Action/sendFriendRequestAction";

const Addfriend = () => {
	const dispatch = useDispatch();
	const { searchUsers } = useSelector((state) => state);
	const [searchTerm, setSearchTerm] = useState("");
	const debounceSearchTerm = useDebouncer(searchTerm, 1000);

	useEffect(() => {
		dispatch(searchUserAction(debounceSearchTerm));
	}, [debounceSearchTerm]);

	const changeHandler = (event) => {
		setSearchTerm(event.target.value);
	};

	const clickHandler = (id) => {
		dispatch(sendFriendRequestAction({ friend_id: id }));
	};

	return (
		<AddFriendRender
			searchTerm={searchTerm}
			changeHandler={changeHandler}
			setSearchTerm={setSearchTerm}
			users={searchUsers?.data}
			clickHandler={clickHandler}
		/>
	);
};

export default Addfriend;
