import {
	AppBar,
	Avatar,
	Badge,
	Box,
	Button,
	IconButton,
	Input,
	InputAdornment,
	Menu,
	MenuItem,
	Stack,
	Toolbar,
	Typography,
} from "@mui/material";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import MessageBox from "../../../Components/MessageBox";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DescriptionIcon from "@mui/icons-material/Description";
import CollectionsIcon from "@mui/icons-material/Collections";

const ChatRender = ({
	message,
	messageChangeHandler,
	submitMessage,
	messages,
	open,
	anchorEl,
	fileInputRef,
	handleClick,
	handleClose,
	handleFileSelect,
	handleFileChange,
	startCall,
}) => {
	return (
		<Box width="100%" height="100vh" display="flex" flexDirection="column">
			<AppBar
				position="static"
				sx={{
					width: "100%",
					p: "10px",
					height: "9vh",
					bgcolor: "white",
					color: "black",
				}}
			>
				<Toolbar>
					<Box display="flex">
						<Badge
							color="success"
							variant="dot"
							overlap="circular"
							anchorOrigin={{
								vertical: "bottom",
								horizontal: "right",
							}}
							sx={{ mr: "10px" }}
						>
							<Avatar>H</Avatar>
						</Badge>
						<Box>
							<Typography>Username</Typography>
							<Typography fontSize="12px">Online</Typography>
						</Box>
					</Box>
					<Box sx={{ flexGrow: 1 }} />
					<IconButton onClick={() => startCall("Video")} size="large" aria-label="video call" color="inherit">
						<VideocamRoundedIcon />
					</IconButton>
					<IconButton size="large" aria-label="call" color="inherit" onClick={() => startCall("Audio")}>
						<CallRoundedIcon />
					</IconButton>
				</Toolbar>
			</AppBar>
			<Box p="10px" bgcolor="#eef2df" mb="70px" height="82vh">
				{messages ? (
					<Stack height="100%" sx={{ overflowY: "auto" }} justifyContent={messages.length < 10 && "flex-end"}>
						{messages?.map((message) => (
							<MessageBox key={message?.id} message={message} />
						))}
					</Stack>
				) : (
					<Box>No messages</Box>
				)}
			</Box>
			<Box
				position="fixed"
				bottom="0"
				right="0"
				bgcolor="#E7E3EF"
				boxShadow="0px 0px 5px rgba(0,0,0,0.25)"
				component="form"
				p="10px"
				minHeight="9vh"
				maxHeight="35vh"
				width="70.5%"
				onSubmit={submitMessage}
			>
				<Box display="flex" alignItems="center" sx={{ borderRadius: "25px", bgcolor: "#fff" }}>
					<Menu
						anchorEl={anchorEl}
						open={open}
						onClose={handleClose}
						MenuListProps={{
							"aria-labelledby": "basic-button",
						}}
						anchorOrigin={{
							vertical: "top",
							horizontal: "left",
						}}
						transformOrigin={{
							vertical: "bottom",
							horizontal: "left",
						}}
					>
						<Input
							type="file"
							inputRef={fileInputRef}
							sx={{ display: "none" }}
							onChange={handleFileChange}
						/>
						<MenuItem onClick={handleFileSelect}>
							<DescriptionIcon />
							<Typography>Documents</Typography>
						</MenuItem>
						<MenuItem onClick={handleFileSelect}>
							<CollectionsIcon />
							<Typography>Photos & Videos</Typography>
						</MenuItem>
						<MenuItem onClick={handleFileSelect}>
							<CameraAltIcon />
							<Typography>Camera</Typography>
						</MenuItem>
					</Menu>
					<IconButton size="large" aria-label="send-attachment" color="inherit" onClick={handleClick}>
						<AttachFileOutlinedIcon />
					</IconButton>
					<Input
						fullWidth
						multiline
						autoFocus
						value={message}
						onChange={messageChangeHandler}
						sx={{
							p: "10px",
							borderRadius: "25px",
							bgcolor: "#fff",
							maxHeight: "35vh",
							overflowY: "auto",
						}}
						disableUnderline
						placeholder="Enter Message..."
					/>
					<IconButton
						size="large"
						aria-label="send-message"
						color="inherit"
						onClick={submitMessage}
						disabled={!message.trim()}
					>
						<SendOutlinedIcon />
					</IconButton>
				</Box>
			</Box>
		</Box>
	);
};

export default ChatRender;
