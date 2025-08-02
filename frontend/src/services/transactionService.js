import axios from "./axios";

export const getTransactions = async () => {
  const res = await axios.get("/transactions");
  // console.log(res.data);
  return res.data;
};

export const getMerchantAnalytics = async () => {
  const res = await axios.get("/transactions/merchant/monthly-sales");
  console.log(res.data);
  return res.data;
};

export const getAllMerchant = async () => {
  const merchant = await axios.get("/transactions/allMerchant");
  // console.log(merchant.data);
  return merchant.data;
};
