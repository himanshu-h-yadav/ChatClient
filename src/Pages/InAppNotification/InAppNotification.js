import React, { useEffect } from "react";
import InAppNotificationRender from "./InAppNotificationRender";
import { useDispatch, useSelector } from "react-redux";
import getInAppNotificationAction from "../../Redux/Action/getInAppNotificationAction";
import updateInAppNotificationAction from "../../Redux/Action/updateInAppNotificationAction";

const InAppNotification = () => {
	const dispatch = useDispatch();
	const { getInAppNotification, updateNotification } = useSelector((state) => state);
	useEffect(() => {
		dispatch(getInAppNotificationAction());
	}, [updateNotification]);

	const clickHandler = (event, id) => {
		var data = {
			request_status: "rejected",
		};
		if (event.target.innerText == "ACCEPT") {
			data["request_status"] = "approved";
		}
		dispatch(updateInAppNotificationAction(data, id));
	};
	return <InAppNotificationRender inAppNotifications={getInAppNotification?.data} clickHandler={clickHandler} />;
};

export default InAppNotification;
