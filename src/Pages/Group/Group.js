import React, { useEffect, useState } from "react";
import GroupRender from "./GroupRender";
import { useDispatch, useSelector } from "react-redux";
import useDebouncer from "../../CustomHooks/useDebouncer";
import searchFriendAction from "../../Redux/Action/searchFriendAction";
import CreateGroupDialogueRender from "./CreateGroupDialogueRender";
import createGroupAction from "../../Redux/Action/createGroupAction";
import { toast } from "react-toastify";

const Group = () => {
	const dispatch = useDispatch();
	const { searchFriend } = useSelector((state) => state);
	const [searchTerm, setSearchTerm] = useState("");
	const debounceSearchTerm = useDebouncer(searchTerm, 1000);
	const [open, setOpen] = useState(false);
	const [groupName, setGroupName] = useState("");

	const [selected, setSelected] = useState([]);

	const selectionHandler = (friend) => {
		if (selected.some((item) => item?.id == friend?.id)) {
			setSelected((prevSelected) => prevSelected?.filter((value) => value?.id != friend?.id));
		} else {
			setSelected([...selected, friend]);
		}
	};

	useEffect(() => {
		dispatch(searchFriendAction(debounceSearchTerm));
	}, [debounceSearchTerm]);

	const changeHandler = (event) => {
		setSearchTerm(event.target.value);
	};
	const nameChangeHandler = (event) => {
		setGroupName(event?.target?.value);
	};

	const submitHandler = () => {
		if (selected?.length < 1) {
			toast.error("Need atleast 1 member in the group");
		} else {
			setOpen(true);
		}
	};
	const handleclose = (event, reason) => {
		if (reason !== "backdropClick") {
			setGroupName("");
			setOpen(false);
		}
	};

	const createGroupHandler = (event) => {
		event.preventDefault();
		const users = selected.map((user) => user?.id);
		const data = {
			group_name: groupName,
			group_members: users,
		};
		dispatch(createGroupAction(data));
		setOpen(false);
		setGroupName("");
		setSelected([]);
	};

	return (
		<>
			<GroupRender
				searchTerm={searchTerm}
				changeHandler={changeHandler}
				friends={searchFriend?.data}
				selected={selected}
				selectionHandler={selectionHandler}
				submitHandler={submitHandler}
			/>
			<CreateGroupDialogueRender
				open={open}
				handleClose={handleclose}
				nameChangeHandler={nameChangeHandler}
				groupName={groupName}
				createGroupHandler={createGroupHandler}
			/>
		</>
	);
};

export default Group;
