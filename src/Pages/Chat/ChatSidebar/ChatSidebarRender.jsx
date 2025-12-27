import { Outlet } from "react-router-dom";
import { Avatar, Badge, Box, Card, Input, InputAdornment, Typography } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

const ChatSidebarRender = ({
	clickHandler,
	groups,
	searchTerm,
	changeHandler,
	draft,
	selected,
	messageNotification,
}) => {
	return (
		<Box display="flex">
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
					Chat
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
					placeholder="Search Chat..."
					value={searchTerm}
					onChange={changeHandler}
				/>
				<Box margin="10px" padding="5px">
					{draft && !searchTerm && (
						<Card
							id={draft.group_id}
							variant="outlined"
							onClick={() => clickHandler(draft)} // Pass group ID to clickHandler
							sx={{
								display: "flex",
								alignItems: "center",
								mb: 2,
								p: 2,
								cursor: "pointer",
								bgcolor: selected?.group_id === draft?.group_id ? "#e0e0e0" : "#fff",
								"&:hover": {
									boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)", // Hover shadow effect
								},
							}}
						>
							<Avatar
								sx={{
									mr: 2,
									bgcolor: "secondary.main",
								}}
							>
								H
							</Avatar>
							<Box>
								<Typography variant="body1" sx={{ fontWeight: "bold" }}>
									{draft.display_name}
								</Typography>
								<Typography variant="body2" sx={{ color: "red" }}>
									Draft
								</Typography>
							</Box>
						</Card>
					)}

					{groups &&
						groups?.map((group) => {
							return (
								<Card
									id={group.group_id}
									key={group.group_id}
									variant="outlined"
									onClick={() => clickHandler(group)} // Pass group ID to clickHandler
									sx={{
										display: "flex",
										alignItems: "center",
										mb: 2,
										p: 2,
										// bgcolor: "#e0e0e0",
										// bgcolor: "#fff",
										bgcolor: selected?.group_id === group?.group_id ? "#e0e0e0" : "#fff",
										cursor: "pointer",
										"&:hover": {
											boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)", // Hover shadow effect
										},
										position: "relative",
									}}
								>
									<Avatar
										sx={{
											mr: 2,
											bgcolor: "secondary.main",
										}}
									>
										H
									</Avatar>
									<Box>
										<Typography variant="body1" sx={{ fontWeight: "bold" }}>
											{group.display_name}
										</Typography>
										<Typography variant="body2" sx={{ color: "text.secondary" }}>
											{group.last_update}
										</Typography>
									</Box>
									{selected?.group_id !== group?.group_id &&
										messageNotification.hasOwnProperty(group?.group_id) &&
										messageNotification[group?.group_id]["count"] !== 0 && (
											<Badge
												color="success"
												badgeContent={messageNotification[group?.group_id]["count"]}
												sx={{
													position: "absolute",
													bottom: "20px",
													right: "20px",
												}}
											/>
										)}
								</Card>
							);
						})}
				</Box>
			</Box>
			<Box width="75%">
				<Outlet />
			</Box>
		</Box>
	);
};

export default ChatSidebarRender;
