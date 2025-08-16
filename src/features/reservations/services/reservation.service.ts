/* eslint-disable @typescript-eslint/no-explicit-any */
// src/features/reservations/services/reservation.service.ts
import { api } from "@/lib/axios";
import { Reservation } from "../types";

export const createReservation = async (data: Reservation) => {
  const res = await api.post("/reservations", data);
  return res.data;
};

export const getReservations = async () => {
  const res = await api.get("/reservations");
  return res.data;
};
