import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Input } from "@mui/material";

const CreateGroupDialogueRender = ({ open, handleClose, groupName, nameChangeHandler, createGroupHandler }) => {
	return (
		<Dialog
			open={open}
			onClose={handleClose}
			disableEscapeKeyDown
			PaperProps={{
				component: "form",
				onSubmit: createGroupHandler,
			}}
		>
			<DialogTitle>Create Group</DialogTitle>
			<DialogContent>
				<Input
					autoFocus
					required
					fullWidth
					placeholder="Enter group name"
					value={groupName}
					onChange={nameChangeHandler}
				/>
			</DialogContent>
			<DialogActions>
				<Button onClick={handleClose}>Cancel</Button>
				<Button type="submit">Create</Button>
			</DialogActions>
		</Dialog>
	);
};

export default CreateGroupDialogueRender;
