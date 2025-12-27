import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CssBaseline } from "@mui/material";
import { thunk } from "redux-thunk";
import { applyMiddleware, compose, configureStore } from "@reduxjs/toolkit";
import rootReducer from "./Redux/Reducer/rootReducer";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = configureStore({ reducer: rootReducer }, composeEnhancer(applyMiddleware(thunk)));

const root = ReactDOM.createRoot(document.getElementById("root"));
const originalWarn = console.warn;
console.warn = (message, ...args) => {
	if (message.includes("Selector unknown returned the root state")) {
		return; // Ignore this specific warning  Chrome is moving towards
	}
	originalWarn(message, ...args);
};
root.render(
	<Provider store={store}>
		<App />
		<ToastContainer autoClose={2000} draggable />
		<CssBaseline />
	</Provider>
);
