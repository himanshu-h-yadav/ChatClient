import {
	Box,
	Divider,
	IconButton,
	Menu,
	MenuItem,
	Typography,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Input,
} from "@mui/material";
import { useSelector } from "react-redux";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import React, { useState } from "react";
import { getSocket } from "./SocketConnection";
import { toast } from "react-toastify";

const MessageBox = ({ message }) => {
	const socket = getSocket();
	const [newMessage, setNewMessage] = useState("");
	const { userDetails } = useSelector((state) => state);
	const [anchorEl, setAnchorEl] = useState(null);
	const [openDialog, setOpenDialog] = useState(false);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	const handleDelete = () => {
		const data = {
			type: "deleteMessage",
			message: message["message"],
			room_id: message["room_id"],
			id: message["id"],
			is_file: message?.is_file,
		};

		if (socket?.readyState === 1) {
			socket.send(JSON.stringify(data));
		} else {
			toast.error("Unable to delete this message.");
		}
	};
	const handleEdit = () => {
		setNewMessage(message?.message);
		setOpenDialog(true);
	};
	const handleCloseDialog = () => {
		setOpenDialog(false);
		setAnchorEl(null);
	};
	const editMessageSubmit = (event) => {
		event.preventDefault();
		const data = {
			type: "editMessage",
			message: newMessage?.trim(),
			room_id: message["room_id"],
			id: message["id"],
		};
		if (socket?.readyState === 1) {
			socket.send(JSON.stringify(data));
		} else {
			toast.warning("Unable to edit this message.");
		}
		setOpenDialog(false);
		setAnchorEl(null);
	};
	let file_type = "";
	let file_url = "";
	let content = "";

	const imageExtensions = [
		"jpg", // JPEG image (common for photos)
		"jpeg", // JPEG alternative extension
		"png", // PNG image (supports transparency)
		"gif", // GIF (supports animations)
		"bmp", // Bitmap image (old format, large files)
		"webp", // WebP (modern, efficient format)
		"tiff", // TIFF (used in professional settings)
		"svg", // SVG (vector graphics)
		"ico", // Icon file (used for favicons)
		"heif", // High Efficiency Image File Format
		"heic", // HEIC (used by Apple devices)
	];

	const videoExtensions = [
		"mp4", // MPEG-4 (widely supported, modern format)
		"webm", // WebM (optimized for the web)
		"ogg", // OGG (open format)
		"avi", // AVI (older format, less compression)
		"mov", // MOV (used by Apple QuickTime)
		"mkv", // Matroska Video (supports multiple tracks)
		"flv", // Flash Video (used in older web videos)
		"wmv", // Windows Media Video (Windows-specific)
		"3gp", // 3GPP (used in mobile devices)
	];

	const audioExtensions = ["mp3", "wav", "ogg", "aac", "flac", "m4a", "wma", "alac", "aiff"];

	if (message?.is_file === true) {
		[file_url, file_type] = message?.message?.split(", ");
		const file_extension = file_url.split("/").at(-1).split(".").at(-1);
		if (file_type === "Image" || imageExtensions?.includes(file_extension)) {
			content = <img src={file_url} alt="Image" />;
		} else if (file_type === "Audio" || audioExtensions?.includes(file_extension)) {
			content = (
				<audio controls>
					<source src={file_url} type="audio/mp3" />
				</audio>
			);
		} else if (file_type === "Video" || videoExtensions?.includes(file_extension)) {
			content = (
				<video controls>
					<source src={file_url} type="video/mp4" />
				</video>
			);
		} else {
			content = (
				<a href={file_url} target="_blank">
					<Typography color={message?.sender === userDetails?.data?.id ? "#fff" : "#000"}>
						Download File
					</Typography>
				</a>
			);
		}
	}

	return (
		<Box
			maxWidth="75%"
			width="fit-content"
			p="10px"
			m="5px"
			borderRadius="20px"
			sx={{
				bgcolor: message?.sender !== userDetails?.data?.id ? "#E4FFFA" : "#0129A8",
				alignSelf: message?.sender !== userDetails?.data?.id ? "flex-start" : "flex-end",
				color: message?.sender !== userDetails?.data?.id ? "black" : "white",
			}}
		>
			{/* add sender name */}
			<Box display="flex" alignItems="center" justifyContent="space-between">
				<Typography
					component="h6"
					fontWeight="bold"
					color={message?.sender !== userDetails?.data?.id ? "#103180" : ""}
				>
					Sender
				</Typography>
				{message?.sender === userDetails?.data?.id && (
					<IconButton
						onClick={handleClick}
						sx={{
							color: message?.sender !== userDetails?.data?.id ? "#000000" : "#ffffff",
						}}
					>
						<MoreVertIcon sx={{ fontSize: "20px" }} />
					</IconButton>
				)}

				<Menu
					MenuListProps={{
						"aria-labelledby": "demo-customized-button",
					}}
					anchorEl={anchorEl}
					open={open}
					onClose={handleClose}
				>
					{!message?.is_file && (
						<MenuItem onClick={handleEdit} disableRipple>
							Edit
						</MenuItem>
					)}

					<MenuItem onClick={handleDelete} disableRipple>
						Delete
					</MenuItem>
				</Menu>
			</Box>
			<Box display="flex" gap="10px">
				{message?.is_file === true ? (
					content
				) : (
					<Typography alignSelf="start" sx={{ wordBreak: "break-word" }}>
						{message?.message}{" "}
					</Typography>
				)}
				<Typography alignSelf="end" fontSize="12px">
					{message?.message_time}
				</Typography>
			</Box>
			<Dialog
				open={openDialog}
				onClose={handleCloseDialog}
				disableEscapeKeyDown
				fullWidth
				PaperProps={{
					component: "form",
					onSubmit: editMessageSubmit,
				}}
			>
				<DialogTitle>Edit Message</DialogTitle>
				<DialogContent>
					<Input
						autoFocus
						required
						multiline
						fullWidth
						placeholder="Enter group name"
						value={newMessage}
						onChange={(event) => setNewMessage(event.target.value)}
					/>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCloseDialog}>Cancel</Button>
					<Button type="submit" disabled={!newMessage?.trim()}>
						Update
					</Button>
				</DialogActions>
			</Dialog>
		</Box>
	);
};

export default MessageBox;
