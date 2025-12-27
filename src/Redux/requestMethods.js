import axios from "axios";

export const _get = async (url) => {
	const res = await axios.get(url, {
		withCredentials: true,
	});
	return res;
};

export const _post = async (url, data) => {
	const res = await axios.post(url, data, {
		withCredentials: true,
	});
	return res;
};

export const _put = async (url, data) => {
	const res = await axios.put(url, data, {
		withCredentials: true,
	});
	return res;
};

export const _post_file = async (url, data) => {
	const formData = new FormData();
	formData.append("file", data);
	const res = await axios.post(url, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
		withCredentials: true,
	});
	return res;
};
