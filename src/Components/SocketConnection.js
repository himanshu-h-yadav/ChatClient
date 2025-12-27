import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import { CONNECT_TO_WEBSOCKET } from "../Redux/endpoint";
import { addMessageAction, removeMessageAction } from "../Redux/Action/updateMessageAction";
import { toast } from "react-toastify";
import { updateIncomingCall, updateOnCall } from "../Redux/Action/onCallAction";
import { useNavigate } from "react-router-dom";
import getUserDetailsAction from "../Redux/Action/getUserDetailsAction";
import { useRTCRef } from "../Context/WebRTCRefContext";

let socket = null;

export const globalOnMessageHandler = (event, dispatch, call, userDetails, navigate, refs) => {
	const { localVideoRef, remoteVideoRef, peerConnectionRef } = refs;
	const data = JSON.parse(event.data);
	if (data?.type === "sendMessage" || data?.type === "sendFile") {
		dispatch(addMessageAction(data));
	} else if (data?.type === "deleteMessage") {
		dispatch(removeMessageAction(data));
	} else if (data?.type == "sendOffer") {
		if (userDetails?.data?.id !== data?.sender) {
			if (!call?.isOnCall) {
				dispatch(
					updateIncomingCall({
						incomingCall: true,
						incomingCallData: data,
					})
				);
				navigate(`/chat/${data?.room_id}`);
			} else {
				const endCallData = JSON.stringify({
					type: "sendEndCall",
					message: "End Call",
					room_id: data?.room_id,
				});
				socket.send(endCallData);
			}
		}
	} else if (data?.type === "sendAnswer") {
		if (userDetails?.data?.id !== data?.sender) {
			if (peerConnectionRef?.current) {
				peerConnectionRef?.current?.setRemoteDescription(new RTCSessionDescription(JSON.parse(data?.message)));
			}
		}
	} else if (data?.type === "sendIceCandidates") {
		if (userDetails?.data?.id !== data?.sender) {
			if (peerConnectionRef?.current) {
				peerConnectionRef?.current?.addIceCandidate(new RTCIceCandidate(JSON.parse(data?.message)));
			}
		}
	} else if (data?.type === "sendEndCall") {
		console.log(data, call?.isOnCall);
		if (userDetails?.data?.id !== data?.sender) {
			// if (call?.isOnCall) {
			if (peerConnectionRef?.current) {
				peerConnectionRef.current.close();
				peerConnectionRef.current.ontrack = null;
				peerConnectionRef.current.onicecandidate = null;
				peerConnectionRef.current = null;
			}
			if (localVideoRef.current && localVideoRef.current.srcObject) {
				const localStream = localVideoRef.current.srcObject;
				localStream.getTracks().forEach((track) => track.stop());
				localVideoRef.current.srcObject = null; // Clear the local video element
			}

			if (remoteVideoRef.current && remoteVideoRef.current.srcObject) {
				const remoteStream = remoteVideoRef.current.srcObject;
				remoteStream.getTracks().forEach((track) => track.stop());
				remoteVideoRef.current.srcObject = null; // Clear the remote video element
			}
			dispatch(updateOnCall(false));
			// } else {
			dispatch(
				updateIncomingCall({
					incomingCall: false,
					incomingCallData: {},
				})
			);
			// }
		}
	}
};
const SocketConnection = ({ children }) => {
	const { userDetails, call } = useSelector((state) => state);
	const navigate = useNavigate();
	const refs = useRTCRef();
	const dispatch = useDispatch();
	const socketRef = useRef(null);
	useEffect(() => {
		dispatch(getUserDetailsAction());
	}, []);

	const connectToSocket = () => {
		const ws = new WebSocket(CONNECT_TO_WEBSOCKET);
		socketRef.current = ws;

		ws.onopen = () => {
			toast.success("Connected to socket.");
			socket = ws;
		};

		ws.onmessage = (event) => globalOnMessageHandler(event, dispatch, call, userDetails, navigate, refs);

		ws.onerror = (error) => {
			toast.error(error);
		};

		ws.onclose = () => {
			toast.warning("Socket Disconnected.");
			const interval = setInterval(() => {
				if (socketRef?.current && socketRef?.current?.readyState !== 1) {
					connectToSocket();
				} else {
					clearInterval(interval);
				}
			}, 1000);
		};
	};

	useEffect(() => {
		if (userDetails?.isAuthenticated) {
			connectToSocket();
			return () => {
				socketRef?.current?.close();
			};
		}
	}, [userDetails?.isAuthenticated]);
	return <>{children}</>;
};

export const getSocket = () => {
	return socket;
};

export default SocketConnection;
