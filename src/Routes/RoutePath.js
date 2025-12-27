import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import Chat from "../Pages/Chat/Chat/Chat";
import AddFriend from "../Pages/AddFriend/Addfriend";
import Group from "../Pages/Group/Group";
import Settings from "../Pages/Settings/Settings";
import Call from "../Pages/Call/Call";
import Login from "../Pages/Login/Login";
import ProtectedRoutes from "./ProtectedRoutes";
import InAppNotification from "../Pages/InAppNotification/InAppNotification";
import ChatSidebar from "../Pages/Chat/ChatSidebar/ChatSidebar";
import SocketConnection from "../Components/SocketConnection";
import WebRTCRefContext from "../Context/WebRTCRefContext";

const RoutePath = () => {
	return (
		<Router>
			<WebRTCRefContext>
				<SocketConnection>
					<Routes>
						<Route
							path="/"
							element={
								<ProtectedRoutes isPrivate={true}>
									<Sidebar />
								</ProtectedRoutes>
							}
						>
							<Route path="/chat" element={<ChatSidebar />}>
								<Route path=":room_id" element={<Chat />} />
							</Route>

							<Route path="add_friend" element={<AddFriend />} />
							<Route path="group" element={<Group />} />
							<Route path="settings" element={<Settings />} />
							<Route path="call" element={<Call />} />
							<Route path="in_app_notifications" element={<InAppNotification />} />
						</Route>
						<Route
							path="/login"
							element={
								<ProtectedRoutes isPrivate={false}>
									<Login />
								</ProtectedRoutes>
							}
						/>
					</Routes>
				</SocketConnection>
			</WebRTCRefContext>
		</Router>
	);
};
export default RoutePath;
