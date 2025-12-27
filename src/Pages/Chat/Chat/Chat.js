import React, { useEffect, useRef, useState } from "react";
import ChatRender from "./ChatRender";
import { useNavigate, useParams } from "react-router-dom";
import { getSocket, globalOnMessageHandler } from "../../../Components/SocketConnection";
import { useDispatch, useSelector } from "react-redux";
import { addMessageAction, removeMessageAction } from "../../../Redux/Action/updateMessageAction";
import getChatMessagesAction, {
	addChatMessage,
	removeChatMessage,
	updateChatMessage,
} from "../../../Redux/Action/getChatMessagesAction";
import { addUserGroupAction } from "../../../Redux/Action/getUserGroupAction";
import { removeDraftGroupAction } from "../../../Redux/Action/draftGroupAction";
import { Box } from "@mui/material";
import FilePreview from "../FilePreview/FilePreview";
import ChatCallRender from "./ChatCallRender";
import { updateOnCall } from "../../../Redux/Action/onCallAction";
import { useRTCRef } from "../../../Context/WebRTCRefContext";

const Chat = () => {
	const refs = useRTCRef();
	const navigate = useNavigate();
	const { chatMessages, draftGroup, call, userDetails } = useSelector((state) => state);
	const { room_id } = useParams();
	const socket = getSocket();
	const [message, setMessage] = useState("");
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const fileInputRef = useRef(null);
	const [selectedFiles, setSelectedFiles] = useState([]);
	const dispatch = useDispatch();

	useEffect(() => {
		if (socket?.readyState === 1) {
			socket.onmessage = (event) => {
				const data = JSON.parse(event.data);
				if (data?.type === "sendMessage" || data?.type === "sendFile") {
					if (room_id === data?.room_id) {
						dispatch(addChatMessage(data));
					} else {
						dispatch(addMessageAction(data));
					}
				} else if (data?.type === "deleteMessage" && room_id === data?.room_id) {
					dispatch(removeChatMessage(data));
				} else if (data?.type === "editMessage" && room_id === data?.room_id) {
					dispatch(updateChatMessage(data));
				} else {
					globalOnMessageHandler(event, dispatch, call, userDetails, navigate, refs);
				}
			};
		}
		dispatch(getChatMessagesAction(room_id));
		return () => {
			dispatch(removeMessageAction({ room_id: room_id }));
		};
	}, [room_id]);

	const messageChangeHandler = (event) => {
		setMessage(event?.target?.value);
	};
	const submitMessage = (event) => {
		event.preventDefault();
		const trimmedMessage = message.trim();
		if (room_id === draftGroup?.group_id) {
			dispatch(removeDraftGroupAction());
			dispatch(addUserGroupAction(draftGroup));
		}
		const data = JSON.stringify({
			message: trimmedMessage,
			room_id: room_id,
		});
		socket.send(data);
		setMessage("");
	};

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleFileSelect = () => {
		fileInputRef.current.click();
	};

	const handleFileChange = (event) => {
		setAnchorEl(null);
		setSelectedFiles(Array.from(event.target.files));
	};

	const startCall = (callType) => {
		dispatch(updateOnCall(true));
	};

	return (
		<Box>
			<ChatRender
				message={message}
				messageChangeHandler={messageChangeHandler}
				submitMessage={submitMessage}
				messages={chatMessages?.data}
				open={open}
				anchorEl={anchorEl}
				fileInputRef={fileInputRef}
				handleClick={handleClick}
				handleClose={handleClose}
				handleFileSelect={handleFileSelect}
				handleFileChange={handleFileChange}
				startCall={startCall}
			/>
			{selectedFiles?.length > 0 && (
				<FilePreview selectedFiles={selectedFiles} setSelectedFiles={setSelectedFiles} room_id={room_id} />
			)}
			{/* apply validation for group on frontend also */}
			{(call?.isOnCall || call?.incomingCall) && <ChatCallRender room_id={room_id} />}
		</Box>
	);
};

export default Chat;
