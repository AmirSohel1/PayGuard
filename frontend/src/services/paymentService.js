import axios from "./axios";

export const initiatePayment = async (data) => {
  const res = await axios.post("/payment/initiate", data);
  return res.data;
};

export const verifyOTP = async ({ txnId, otp }) => {
  const res = await axios.post("/payment/verify-otp", { txnId, otp });
  return res.data;
};
