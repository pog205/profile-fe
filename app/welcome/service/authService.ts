import client from "../utils/axios";

export async function signin(loginRequest: { userName: string; password: string }) {
  try {
    const response = await client.post('/api/auth/signin', loginRequest);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function signup(registerRequest: { email: string; userName: string; password: string }) {
  try {
    const response = await client.post('/api/auth/signup', registerRequest);
    return response.data;
  } catch (error) {
    throw error;
  }
}