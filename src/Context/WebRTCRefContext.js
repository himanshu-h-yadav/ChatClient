import React, { createContext, useContext, useRef } from "react";

const RefContext = createContext();

const WebRTCRefContext = ({ children }) => {
	const localVideoRef = useRef(null);
	const remoteVideoRef = useRef(null);
	const peerConnectionRef = useRef(null);
	return (
		<RefContext.Provider value={{ localVideoRef, remoteVideoRef, peerConnectionRef }}>
			{children}
		</RefContext.Provider>
	);
};

export const useRTCRef = () => {
	return useContext(RefContext);
};

export default WebRTCRefContext;
