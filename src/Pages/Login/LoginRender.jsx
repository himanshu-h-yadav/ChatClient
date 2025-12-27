import React, { useState } from "react";
import { TextField, Button, Typography, Container, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";

const LoginRender = ({
	username,
	dataChangeHandler,
	password,
	handleLogin,
	googleLoginErorrHandler,
	googleLoginSucessHandler,
}) => {
	return (
		<Container component="main" maxWidth="xs">
			<Box
				sx={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					mt: 8,
				}}
			>
				<Typography component="h1" variant="h5">
					Sign in
				</Typography>
				<Box
					component="form"
					sx={{ mt: 1 }}
					onSubmit={(e) => {
						e.preventDefault();
						handleLogin();
					}}
				>
					<TextField
						margin="normal"
						required
						fullWidth
						label="Email Address"
						autoComplete="email"
						name="username"
						autoFocus
						value={username}
						onChange={dataChangeHandler}
					/>
					<TextField
						margin="normal"
						required
						fullWidth
						name="password"
						label="Password"
						type="password"
						autoComplete="current-password"
						value={password}
						onChange={dataChangeHandler}
					/>
					<Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
						Sign In
					</Button>
				</Box>
			</Box>
			<GoogleOAuthProvider clientId="811348596694-bos1koufj08ia8guu78m6qm48blb2253.apps.googleusercontent.com">
				<Box>Google Login</Box>
				<GoogleLogin onSuccess={googleLoginSucessHandler} onError={googleLoginErorrHandler} />
			</GoogleOAuthProvider>
		</Container>
	);
};

export default LoginRender;
