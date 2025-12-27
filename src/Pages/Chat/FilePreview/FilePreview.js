import React from "react";
import FilePreviewRender from "./FilePreviewRender";
import { CloudUpload, PictureAsPdf, Image as ImageIcon } from "@mui/icons-material";
import DescriptionIcon from "@mui/icons-material/Description";
import { useDispatch } from "react-redux";
import sendFileAction from "../../../Redux/Action/sendFileAction";

const FilePreview = ({ selectedFiles, setSelectedFiles, room_id }) => {
	const dispatch = useDispatch();
	const renderFilePreview = (file) => {
		const fileType = file.type.split("/")[0];
		switch (fileType) {
			case "image":
				return <img src={URL.createObjectURL(file)} alt={file.name} width={50} height={50} />;
			case "application":
				if (file.name.endsWith(".pdf")) {
					return <PictureAsPdf color="action" />;
				} else {
					return <DescriptionIcon color="action" />;
				}
			default:
				return <DescriptionIcon color="action" />;
		}
	};
	const handleCancelFile = () => {
		setSelectedFiles([]);
	};

	const handleSendFile = () => {
		dispatch(sendFileAction(room_id, selectedFiles[0]));
		setSelectedFiles([]);
	};

	return (
		<FilePreviewRender
			renderFilePreview={renderFilePreview}
			selectedFiles={selectedFiles}
			setSelectedFiles={setSelectedFiles}
			handleCancelFile={handleCancelFile}
			handleSendFile={handleSendFile}
		/>
	);
};

export default FilePreview;
