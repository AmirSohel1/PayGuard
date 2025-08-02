import axios from "./axios";

export const getCards = async () => {
  const res = await axios.get("/cards");
  // console.log(res.data);
  return res.data;
};

export const addCard = async (cardData) => {
  const res = await axios.post("/cards/add", cardData);
  return res.data;
};

export const deleteCard = async (cardId) => {
  const res = await axios.delete(`/card/${cardId}`);
  return res.data;
};
