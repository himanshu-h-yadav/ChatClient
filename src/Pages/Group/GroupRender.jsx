import {
	Avatar,
	Box,
	Card,
	Checkbox,
	Input,
	InputAdornment,
	MenuItem,
	OutlinedInput,
	Select,
	Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const GroupRender = ({ searchTerm, changeHandler, friends, selected, selectionHandler, submitHandler }) => {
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
			<Box display="flex" alignItems="center" justifyContent="space-between">
				<Typography variant="h6" margin="10px">
					Create Group
				</Typography>
				<ArrowForwardRoundedIcon
					onClick={submitHandler}
					sx={{
						color: "primary.main", // Default color
						transition: "0.3s", // Smooth transition for hover
						"&:hover": {
							color: "secondary.main", // Change color on hover
							transform: "scale(1.2)", // Scale icon slightly on hover
						},
					}}
				/>
			</Box>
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
				placeholder="Search Friend to add to group..."
				value={searchTerm}
				onChange={changeHandler}
			/>
			{selected && (
				<Box m="10px" p="10px" display="flex" sx={{ overflowX: "auto" }}>
					{selected?.map((user) => {
						return (
							<Box width="50px">
								<Avatar>H</Avatar>
								<Typography
									noWrap
									sx={{
										fontSize: "10px",
										// overflow: "hidden",
										// textOverflow: "ellipsis",
									}}
								>
									{user?.name}
								</Typography>
							</Box>
						);
					})}
				</Box>
			)}

			<Box margin="10px" padding="5px">
				{friends &&
					friends?.map((friend) => {
						return (
							<Card
								sx={{
									margin: "10px",
									padding: "5px",
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
								}}
								key={friend?.id}
							>
								<Box display="flex">
									<Avatar sx={{ mr: "10px" }}>H</Avatar>
									<Box>
										<Typography>{friend?.name}</Typography>
										<Typography>
											{friend?.first_name && friend?.last_name
												? `${friend.first_name} ${friend.last_name}`
												: friend?.first_name || friend?.last_name}
										</Typography>
									</Box>
								</Box>
								<Checkbox
									checked={selected.some((item) => item?.id === friend?.id)}
									onChange={() => selectionHandler(friend)}
								/>
							</Card>
						);
					})}
			</Box>
		</Box>
	);
};

export default GroupRender;
