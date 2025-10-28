import client from "../utils/axios";

export async function getInforById(id: number) {
  try {
    const response = await client.get(`/api/infor/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching user info:", error);
    throw error;
  }
}