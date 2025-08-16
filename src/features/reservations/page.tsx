import { ReservationForm } from "./components/ReservationForm";

export default function ReservationPage() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Đặt bàn</h1>
      <ReservationForm />
    </div>
  );
}
