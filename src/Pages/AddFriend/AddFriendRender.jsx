import { Avatar, Box, Card, Input, InputAdornment, TextField, Typography } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

const AddFriendRender = ({ searchTerm, changeHandler, users, clickHandler }) => {
	return (
		<Box
			width="25%"
			height="100vh"
			padding="10px"
			bgcolor="#E7E3EF"
			sx={{
				overflowY: "auto",
			}}
		>
			<Typography variant="h6" margin="10px">
				Add Friend
			</Typography>
			<Input
				fullWidth
				startAdornment={
					<InputAdornment position="start">
						<SearchRoundedIcon />
					</InputAdornment>
				}
				autoFocus
				sx={{
					padding: "10px",
					borderRadius: "20px",
					bgcolor: "#fff",
				}}
				disableUnderline
				placeholder="Search User..."
				value={searchTerm}
				onChange={changeHandler}
			/>
			<Box margin="10px" padding="5px">
				{users &&
					users?.map((user, index) => {
						return (
							<Card
								sx={{
									margin: "10px",
									padding: "5px",
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
								}}
								key={user?.id}
							>
								<Box display="flex">
									<Avatar sx={{ mr: "10px" }}>H</Avatar>
									<Box>
										<Typography>{user?.name}</Typography>
										<Typography>{user?.first_name + " " + user?.last_name}</Typography>
									</Box>
								</Box>
								{/* TODO onclcick unfriend users */}
								{user?.status === "approved" ? (
									<TaskAltIcon sx={{ right: "0" }} />
								) : (
									<AddCircleOutlinedIcon sx={{ right: "0" }} onClick={() => clickHandler(user?.id)} />
								)}
							</Card>
						);
					})}
			</Box>
		</Box>
	);
};

export default AddFriendRender;
