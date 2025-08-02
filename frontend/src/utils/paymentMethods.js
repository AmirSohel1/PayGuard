export const supportedMethods = ["card", "upi"];

export function isValidUPI(upiId) {
  const upiRegex = /^[\w.-]+@[\w.-]+$/;
  return upiRegex.test(upiId);
}
