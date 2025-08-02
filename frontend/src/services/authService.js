import axios from "./axios";

export const loginUser = async (email, password) => {
  const res = await axios.post("/auth/login", { email, password });
  return res.data;
};

export const registerUser = async (payload) => {
  const res = await axios.post("/auth/register", payload);
  return res.data;
};
