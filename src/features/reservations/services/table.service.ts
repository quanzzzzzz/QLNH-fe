import { api } from "@/lib/axios";

export const getAvailableTables = async () => {
  const res = await api.get("/tables?status=available");
  return res.data;
};
