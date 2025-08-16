/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createReservation } from "../services/reservation.service";
import { getAvailableTables } from "../services/table.service";
import { Reservation } from "../types";

interface Table {
  id: string;
  name: string;
}

export function ReservationForm() {
  const [form, setForm] = useState<Reservation>({
    customer_name: "",
    phone: "",
    reservation_time: "",
    note: "",
    table_id: "",
  });

  const [tables, setTables] = useState<Table[]>([]);

  useEffect(() => {
    const fetchTables = async () => {
      const data = await getAvailableTables();
      setTables(data);
    };
    fetchTables();
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      await createReservation(form);
      alert("Đặt bàn thành công");
    } catch (err) {
      if (err instanceof Error) {
        alert("Lỗi: " + err.message);
      }
    }
  };

  return (
    <div className="space-y-2 max-w-md mx-auto mt-8">
      <Input
        name="customer_name"
        placeholder="Tên khách"
        onChange={handleChange}
      />
      <Input name="phone" placeholder="SĐT" onChange={handleChange} />
      <Input
        type="datetime-local"
        name="reservation_time"
        onChange={handleChange}
      />
      <Input name="note" placeholder="Ghi chú" onChange={handleChange} />

      <select
        name="table_id"
        onChange={handleChange}
        className="w-full border rounded p-2"
        value={form.table_id}
      >
        <option value="">-- Chọn bàn --</option>
        {tables.map((table) => (
          <option key={table.id} value={table.id}>
            {table.name}
          </option>
        ))}
      </select>

      <Button onClick={handleSubmit}>Đặt bàn</Button>
    </div>
  );
}
