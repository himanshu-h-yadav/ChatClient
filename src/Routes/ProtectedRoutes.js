import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { requestNotificationPermission } from "../firebase";

const ProtectedRoutes = ({ children, isPrivate = true }) => {
	const { userDetails } = useSelector((state) => state);
	const navigate = useNavigate();
	useEffect(() => {
		if (userDetails?.isAuthenticated && !isPrivate) {
			requestNotificationPermission();
			navigate("/");
		} else if (!userDetails?.isAuthenticated && isPrivate) {
			navigate("/login");
		}
	}, [userDetails]);
	return <>{children}</>;
};

export default ProtectedRoutes;
