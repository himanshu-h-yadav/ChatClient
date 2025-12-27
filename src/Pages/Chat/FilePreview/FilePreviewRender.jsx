import React, { useState, useRef } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography } from "@mui/material";
import { CloudUpload, Cancel } from "@mui/icons-material";

const FilePreviewRender = ({
	selectedFiles,
	setSelectedFiles,
	handleCancelFile,
	handleSendFile,
	renderFilePreview,
}) => {
	return (
		<Dialog maxWidth="md" open={true} onClose={handleCancelFile}>
			<DialogTitle component="h6">
				<Typography>File Preview</Typography>
			</DialogTitle>
			<DialogContent>
				{selectedFiles?.length > 0 && (
					<Box>
						{selectedFiles?.map((file, index) => (
							<Box
								key={index}
								style={{
									display: "flex",
									alignItems: "center",
									marginBottom: 10,
								}}
							>
								<Box style={{ marginRight: 10 }}>{renderFilePreview(file)}</Box>
								<Typography variant="body1">{file.name}</Typography>
								{/* <IconButton
									color="primary"
									onClick={() =>
										handleSelectFileForUpload(file)
									}
									style={{ marginLeft: "auto" }}
								>
									<CloudUpload />
								</IconButton> */}
								<IconButton
									color="secondary"
									onClick={() => setSelectedFiles(selectedFiles?.filter((f) => f !== file))}
									style={{ marginLeft: 10 }}
								>
									<Cancel />
								</IconButton>
							</Box>
						))}
					</Box>
				)}
			</DialogContent>
			<DialogActions>
				<Button onClick={handleCancelFile} color="error">
					Cancel
				</Button>
				<Button onClick={handleSendFile} color="primary" disabled={!(selectedFiles?.length > 0)}>
					Send
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default FilePreviewRender;
