import { Box, Button, Card, Typography } from "@mui/material";
import React from "react";

const InAppNotificationRender = ({ inAppNotifications, clickHandler }) => {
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
				In App Notification
			</Typography>
			<Box margin="10px" padding="5px">
				{inAppNotifications?.length !== 0 ? (
					inAppNotifications?.map((notification, index) => {
						return (
							<Card
								sx={{
									margin: "10px",
									padding: "5px",
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									justifyContent: "space-between",
								}}
								key={notification?.id}
							>
								<Typography>New Friend Request from {notification?.username}</Typography>
								<Box>
									<Button
										variant="contained"
										sx={{ margin: "5px" }}
										onClick={(event) => clickHandler(event, notification?.id)}
									>
										Reject
									</Button>
									<Button
										variant="contained"
										sx={{ margin: "5px" }}
										onClick={(event) => clickHandler(event, notification?.id)}
									>
										Accept
									</Button>
								</Box>
							</Card>
						);
					})
				) : (
					<Card
						sx={{
							margin: "10px",
							padding: "5px",
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							justifyContent: "space-between",
						}}
					>
						No new notificaions
					</Card>
				)}
			</Box>
		</Box>
	);
};

export default InAppNotificationRender;
