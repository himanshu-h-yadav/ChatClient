import { Dialog } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { getSocket } from "../../../Components/SocketConnection";
import { useDispatch, useSelector } from "react-redux";
import { updateIncomingCall, updateOnCall } from "../../../Redux/Action/onCallAction";
import { useRTCRef } from "../../../Context/WebRTCRefContext";

const ChatCallRender = ({ room_id }) => {
	const dispatch = useDispatch();
	const socket = getSocket();
	const { call } = useSelector((state) => state);
	const { localVideoRef, remoteVideoRef, peerConnectionRef } = useRTCRef();
	// const localRef = useRef(null)
	const [micOn, setMicOn] = useState(true);
	const [videoOn, setVideoOn] = useState(true);

	useEffect(() => {
		const startCall = async () => {
			const localPeerConnection = new RTCPeerConnection({
				iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
			});
			peerConnectionRef.current = localPeerConnection;

			const localStream = await navigator.mediaDevices.getUserMedia({
				video: true,
				audio: true,
			});

			if (localVideoRef.current) {
				localVideoRef.current.srcObject = localStream;
			}

			// Add local stream tracks to the connection
			localStream.getTracks().forEach((track) => localPeerConnection.addTrack(track, localStream));

			// Handle remote stream
			localPeerConnection.ontrack = (event) => {
				if (remoteVideoRef.current) {
					remoteVideoRef.current.srcObject = event.streams[0];
				}
			};

			// Generate offer
			const offer = await localPeerConnection.createOffer();
			await localPeerConnection.setLocalDescription(offer);
			const offer_data = JSON.stringify({
				type: "sendOffer",
				message: JSON.stringify(offer),
				room_id: room_id,
			});
			socket.send(offer_data);

			localPeerConnection.onicecandidate = (event) => {
				if (event.candidate) {
					const ice_canidate_data = JSON.stringify({
						type: "sendIceCandidates",
						message: JSON.stringify(event.candidate),
						room_id: room_id,
					});
					socket.send(ice_canidate_data);
				}
			};
			setTimeout(() => {
				if (
					localPeerConnection?.iceConnectionState !== "connected" &&
					localPeerConnection?.iceConnectionState !== "completed"
				) {
					endCall();
					dispatch(updateOnCall(false));
				}
			}, 32000);
		};
		if (!call?.incomingCall) {
			startCall();
		}
	}, []);

	const acceptCall = async () => {
		dispatch(updateOnCall(true));

		const remotePeerConnection = new RTCPeerConnection({
			iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
		});
		peerConnectionRef.current = remotePeerConnection;

		const localStream = await navigator.mediaDevices.getUserMedia({
			video: true,
			audio: true,
		});

		if (localVideoRef.current) {
			localVideoRef.current.srcObject = localStream;
		}

		// Add local stream tracks to the connection
		localStream.getTracks().forEach((track) => remotePeerConnection.addTrack(track, localStream));

		// Handle remote stream
		remotePeerConnection.ontrack = (event) => {
			if (remoteVideoRef.current) {
				remoteVideoRef.current.srcObject = event.streams[0];
			}
		};

		// set the offer in remote description and create answer
		await remotePeerConnection.setRemoteDescription(JSON.parse(call?.incomingCallData?.message));
		dispatch(
			updateIncomingCall({
				incomingCall: false,
				incomingCallData: {},
			})
		);
		const answer = await remotePeerConnection.createAnswer();
		await remotePeerConnection.setLocalDescription(answer);

		const answer_data = JSON.stringify({
			type: "sendAnswer",
			message: JSON.stringify(answer),
			room_id: room_id,
		});

		socket.send(answer_data);

		remotePeerConnection.onicecandidate = (event) => {
			if (event.candidate) {
				const ice_canidate_data = JSON.stringify({
					type: "sendIceCandidates",
					message: JSON.stringify(event.candidate),
					room_id: room_id,
				});
				socket.send(ice_canidate_data);
			}
		};
	};
	const toggleMic = () => {
		const localStream = localVideoRef.current.srcObject;
		const audioTrack = localStream?.getTracks().find((track) => track.kind === "audio");
		if (audioTrack) {
			audioTrack.enabled = !micOn;
			setMicOn(!micOn);
		}
	};

	const toggleVideo = () => {
		const localStream = localVideoRef.current.srcObject;
		const videoTrack = localStream?.getTracks().find((track) => track.kind === "video");
		if (videoTrack) {
			videoTrack.enabled = !videoOn;
			setVideoOn(!videoOn);
		}
	};

	const endCall = () => {
		if (peerConnectionRef?.current) {
			peerConnectionRef.current.close();
			peerConnectionRef.current.ontrack = null;
			peerConnectionRef.current.onicecandidate = null;
			peerConnectionRef.current = null;
		}

		// send the end call message
		const endCallData = JSON.stringify({
			type: "sendEndCall",
			message: "End Call",
			room_id: room_id,
		});
		socket.send(endCallData);

		dispatch(updateOnCall(false));
		dispatch(
			updateIncomingCall({
				incomingCall: false,
				incomingCallData: {},
			})
		);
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
	};

	return (
		<Dialog fullWidth open={call?.isOnCall || call?.incomingCall} maxWidth="lg">
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					gap: "10px",
					alignItems: "center",
				}}
			>
				<h1>WebRTC Video/Audio Call</h1>

				<div style={{ display: "flex", gap: "10px" }}>
					<video
						ref={localVideoRef}
						autoPlay
						playsInline
						muted
						style={{
							width: "300px",
							height: "200px",
							background: "#000",
						}}
					/>
					<video
						ref={remoteVideoRef}
						autoPlay
						playsInline
						style={{
							width: "300px",
							height: "200px",
							background: "#000",
						}}
					/>
				</div>

				<div style={{ display: "flex", gap: "10px" }}>
					{call?.incomingCall && !call?.isOnCall && <button onClick={acceptCall}>Accept Call</button>}
					<>
						<button onClick={toggleMic}>{micOn ? "Mute Mic" : "Unmute Mic"}</button>
						<button onClick={toggleVideo}>{videoOn ? "Turn Off Video" : "Turn On Video"}</button>
						<button onClick={endCall}>End Call</button>
					</>
				</div>
			</div>
		</Dialog>
	);
};

export default ChatCallRender;
