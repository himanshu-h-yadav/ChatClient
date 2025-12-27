// Give the service worker access to Firebase Messaging.
// Note that you can only use Firebase Messaging here. Other Firebase libraries
// are not available in the service worker.
// Replace 10.13.2 with latest version of the Firebase JS SDK.
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

// Initialize the Firebase app in the service worker by passing in
// your app's Firebase config object.
// https://firebase.google.com/docs/web/setup#config-object
firebase.initializeApp({
	apiKey: "AIzaSyDZ2Af-Ca2eKwyl5nuqplkwLEWBB3FQWWE",
	authDomain: "chatapp-7afeb.firebaseapp.com",
	projectId: "chatapp-7afeb",
	storageBucket: "chatapp-7afeb.firebasestorage.app",
	messagingSenderId: "80219643439",
	appId: "1:80219643439:web:319be44b52783d303ab0da",
	measurementId: "G-YNMLH51QP5",
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
	// Customize notification here
	const notificationTitle = payload?.notification?.title;
	const notificationOptions = {
		body: payload?.notification?.body,
		image: payload?.notification?.image,
	};

	self.registration.showNotification(notificationTitle, notificationOptions);
});
