import { useEffect, useState } from "react";
import SidebarRender from "./SidebarRender";
import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const buttons = [
		{
			component: <SmsOutlinedIcon />,
			navigateTo: "/chat",
		},
		{
			component: <GroupAddOutlinedIcon />,
			navigateTo: "/group",
		},
		{
			component: <PersonAddOutlinedIcon />,
			navigateTo: "/add_friend",
		},
		{
			component: <CallOutlinedIcon />,
			navigateTo: "/call",
		},
		{
			component: <SettingsRoundedIcon />,
			navigateTo: "/settings",
		},
		{
			component: <NotificationsActiveRoundedIcon />,
			navigateTo: "/in_app_notifications",
		},
	];

	useEffect(() => {
		const index = buttons.findIndex((item) => location?.pathname.startsWith(item?.navigateTo));
		setSelected(index !== -1 && index);
	}, [location?.pathname]);
	const [selected, setSelected] = useState(0);
	const clickHandler = (index) => {
		setSelected(index);
		navigate(buttons[index]?.navigateTo);
	};
	return (
		<SidebarRender selected={selected} setSelected={setSelected} clickHandler={clickHandler} buttons={buttons} />
	);
};
export default Sidebar;
