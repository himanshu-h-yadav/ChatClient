import React, { useEffect, useState } from "react";
import LoginRender from "./LoginRender";
import { useDispatch, useSelector } from "react-redux";
import loginAction from "../../Redux/Action/loginAction";
import getUserDetailsAction from "../../Redux/Action/getUserDetailsAction";
import googleLoginAction from "../../Redux/Action/googleLoginAction";

const Login = () => {
	const dispatch = useDispatch();
	const [isSubmitted, setIsSubmitted] = useState(false);
	const { loginData } = useSelector((state) => state);
	const [formData, setFormData] = useState({
		username: "",
		password: "",
	});

	useEffect(() => {
		if (isSubmitted && !loginData.isError) {
			dispatch(getUserDetailsAction());
		}
	}, [loginData]);

	const dataChangeHandler = (event) => {
		const { name, value } = event.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleLogin = () => {
		dispatch(loginAction(formData));
		setIsSubmitted(true);
		setFormData({
			username: "",
			password: "",
		});
	};

	const googleLoginErorrHandler = (error) => {
		console.log("Something went wrong", error);
	};
	const googleLoginSucessHandler = (response) => {
		dispatch(googleLoginAction(response));
	};

	return (
		<LoginRender
			username={formData.username}
			password={formData.password}
			dataChangeHandler={dataChangeHandler}
			handleLogin={handleLogin}
			googleLoginErorrHandler={googleLoginErorrHandler}
			googleLoginSucessHandler={googleLoginSucessHandler}
		/>
	);
};
export default Login;
