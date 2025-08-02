export function generateTxnId() {
  const prefix = "TXN";
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(100 + Math.random() * 900); // 3-digit
  return `${prefix}${timestamp}${random}`;
}
