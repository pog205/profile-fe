import client from "../utils/axios";

export const sendOtp = async (email: string) => {
  try {
    const response = await client.post(`/api/otp/send-to-email?email=${email}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyOtp = async (email: string, otp: string) => {
  try {
    const response = await client.post(`/api/otp/check-otp?email=${email}&otp=${otp}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
