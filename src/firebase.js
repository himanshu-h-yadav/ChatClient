// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { toast } from "react-toastify";
import { duration } from "@mui/material";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
	apiKey: "AIzaSyDZ2Af-Ca2eKwyl5nuqplkwLEWBB3FQWWE",
	authDomain: "chatapp-7afeb.firebaseapp.com",
	projectId: "chatapp-7afeb",
	storageBucket: "chatapp-7afeb.firebasestorage.app",
	messagingSenderId: "80219643439",
	appId: "1:80219643439:web:319be44b52783d303ab0da",
	measurementId: "G-YNMLH51QP5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const messaging = getMessaging(app);

onMessage(messaging, (payload) => {
	toast(
		<>
			{payload.notification.title}
			<br />
			{payload.notification.body}
		</>
	);
});

export async function requestNotificationPermission() {
	try {
		const permission = await Notification.requestPermission();
		console.log("Notification permission response:", permission);
		if (permission === "granted") {
			console.log("Notification permission granted.");
			try {
				console.log("Attempting to get FCM token...");
				const token = await getToken(messaging, {
					vapidKey: "BD3orh_3Wq68YFx9jZmo6Ev5OBZzH5OKADXBrbHgQ8uEFcTUuNeZU2aZxlyDO-K3yYwNQW4AqvRQpbZseLMKSqM",
				});
				console.log("FCM Token:", token);
			} catch (error) {
				console.error("Error getting FCM token:", error);
			}
		} else {
			console.log("Notification permission denied.");
		}
	} catch (error) {
		console.error("Error requesting notification permission:", error);
	}
}

export default messaging;
