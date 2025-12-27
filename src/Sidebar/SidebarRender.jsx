import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";
import { Avatar, Stack, Typography } from "@mui/material";
import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

const SidebarRender = ({ selected, clickHandler, buttons }) => {
	return (
		<Box display="flex">
			<Box width="6%" height="100vh" sx={{ boxShadow: "0px 0px 2px rgba(0,0,0,0.25)" }} position="fixed">
				<Stack sx={{ alignItems: "center" }} spacing="30px">
					<Box
						sx={{
							height: "80px",
							width: "80px",
							borderRadius: "5px",
							padding: "5px",
							marginTop: "5px",
						}}
						display="flex"
						alignItems="center"
						justifyContent="center"
					>
						<Avatar>H</Avatar>
					</Box>
					{buttons?.map((button, index) => {
						return (
							<Box
								sx={{
									height: "40px",
									width: "40px",
									bgcolor: selected === index && "blue",
									borderRadius: "20px",
									padding: "5px",
									"&:hover": {
										bgcolor: selected != index && "GrayText",
									},
								}}
								display="flex"
								alignItems="center"
								justifyContent="center"
								id={index}
								key={index}
								onClick={() => clickHandler(index)}
							>
								{button?.component}
							</Box>
						);
					})}
				</Stack>
			</Box>
			<Box width="94%" ml="6%">
				<Outlet />
			</Box>
		</Box>
	);
};
export default SidebarRender;
